import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  computeChartScale,
  formatAnimatedStep,
  formatCountdown,
  formatViNumber,
  getSlidePacing,
  mergeSlidesWithOverrides,
  parseAnimatedValue,
  parseDeckOverridesJson,
  validateDeckIntegrity,
} from './presentation';
import { slidesData } from '../data/slidesData';

test('slidesData has exactly 50 slides, 90 minutes, 5 chapters, and all 12 layouts', () => {
  const report = validateDeckIntegrity(slidesData);
  assert.equal(report.totalSlides, 50, 'Deck must contain exactly 50 slides');
  assert.equal(report.totalMinutes, 90, 'Total duration must equal 90 minutes');
  assert.deepEqual(report.chaptersPresent, [1, 2, 3, 4, 5]);
  assert.deepEqual(report.missingLayouts, []);
  assert.equal(report.darkSlideCount, 7, 'Only Cover, 5 Chapter Dividers, and Closing should be dark');
  assert.ok(report.lightRatio >= 0.85, `Expected >= 85% light slides, got ${report.lightRatio}`);
  assert.equal(report.isValid, true, `Validation errors: ${report.errors.join('; ')}`);
});

test('slidesData follows strict PDF section sequence in Chapters 1 and 4', () => {
  // Chapter 1: 1.1 -> 1.2 -> 1.3
  const idx11 = slidesData.findIndex((s) => s.kicker.includes('1.1'));
  const idx12 = slidesData.findIndex((s) => s.kicker.includes('1.2'));
  const idx13 = slidesData.findIndex((s) => s.kicker.includes('1.3'));
  assert.ok(idx11 >= 0 && idx12 > idx11 && idx13 > idx12, `Expected 1.1(${idx11}) < 1.2(${idx12}) < 1.3(${idx13})`);

  // Chapter 4: 4.1 -> 4.2 -> 4.3 -> 4.4 -> 4.5
  const idx41 = slidesData.findIndex((s) => s.kicker.includes('4.1'));
  const idx42 = slidesData.findIndex((s) => s.kicker.includes('4.2'));
  const idx43 = slidesData.findIndex((s) => s.kicker.includes('4.3'));
  const idx44 = slidesData.findIndex((s) => s.kicker.includes('4.4'));
  const idx45 = slidesData.findIndex((s) => s.kicker.includes('4.5'));
  assert.ok(
    idx41 >= 0 && idx42 > idx41 && idx43 > idx42 && idx44 > idx43 && idx45 > idx44,
    `Expected 4.1(${idx41}) < 4.2(${idx42}) < 4.3(${idx43}) < 4.4(${idx44}) < 4.5(${idx45})`
  );

  // Slide IDs must be strictly sequential 1..50
  slidesData.forEach((s, i) => {
    assert.equal(s.id, i + 1, `Slide at index ${i} should have id ${i + 1}, got ${s.id}`);
  });
});

test('slidesData has 3 interactive audience quizzes paced across 90 minutes', () => {
  const quizzes = slidesData
    .map((s, idx) => ({ slide: s, idx }))
    .filter((item) => item.slide.layout === 'audience-quiz');

  assert.equal(quizzes.length, 3);
  const startMinutes = quizzes.map((q) => getSlidePacing(slidesData, q.idx).startMinute);
  assert.ok(startMinutes[0] >= 25 && startMinutes[0] <= 36, `Quiz 1 at ${startMinutes[0]}m`);
  assert.ok(startMinutes[1] >= 55 && startMinutes[1] <= 72, `Quiz 2 at ${startMinutes[1]}m`);
  assert.ok(startMinutes[2] >= 75 && startMinutes[2] <= 86, `Quiz 3 at ${startMinutes[2]}m`);
});

test('parseAnimatedValue and formatAnimatedStep handle Vietnamese KPI numbers cleanly', () => {
  const rev = parseAnimatedValue('70.113 tỷ');
  assert.equal(rev.canAnimate, true);
  assert.equal(rev.target, 70113);
  assert.equal(rev.useThousandsDot, true);
  assert.equal(formatAnimatedStep(rev, 1), '70.113 tỷ');
  assert.ok(formatAnimatedStep(rev, 0.5).includes('tỷ'));

  const neg = parseAnimatedValue('−701 tỷ LNTT');
  assert.equal(neg.canAnimate, true);
  assert.equal(neg.prefix, '−');
  assert.equal(neg.target, 701);
  assert.equal(formatAnimatedStep(neg, 1), '−701 tỷ LNTT');

  const cagr = parseAnimatedValue('+18,4%/năm');
  assert.equal(cagr.canAnimate, true);
  assert.equal(cagr.decimals, 1);
  assert.equal(formatAnimatedStep(cagr, 1), '+18,4%/năm');

  const range = parseAnimatedValue('26,7% – 28,7%');
  assert.equal(range.canAnimate, false);
  assert.equal(formatAnimatedStep(range, 0.5), '26,7% – 28,7%');
});

test('mergeSlidesWithOverrides and parseDeckOverridesJson persist and validate slide edits', () => {
  const editedSlide = { ...slidesData[6], title: 'Tiêu đề tùy chỉnh' };
  const merged = mergeSlidesWithOverrides(slidesData, { [editedSlide.id]: editedSlide });
  assert.equal(merged[6].title, 'Tiêu đề tùy chỉnh');
  assert.equal(merged[0].title, slidesData[0].title);

  const json = JSON.stringify({
    7: editedSlide,
    999: { id: 999, title: 'Out of bounds', layout: 'big-kpi' },
  });
  const parsed = parseDeckOverridesJson(json);
  assert.ok(parsed);
  assert.equal(parsed[7]?.title, 'Tiêu đề tùy chỉnh');
  assert.equal(parsed[999], undefined);
  assert.equal(parseDeckOverridesJson('not-json'), null);
});

test('formatCountdown formats seconds cleanly into MM:SS', () => {
  assert.equal(formatCountdown(5400), '90:00');
  assert.equal(formatCountdown(65), '01:05');
  assert.equal(formatCountdown(0), '00:00');
  assert.equal(formatCountdown(-12), '00:00');
});

test('clampSlideIndex keeps index strictly within bounds', () => {
  assert.equal(clampSlideIndex(-5, 50), 0);
  assert.equal(clampSlideIndex(24, 50), 24);
  assert.equal(clampSlideIndex(99, 50), 49);
  assert.equal(clampSlideIndex(0, 0), 0);
});

test('computeChartScale computes clean ticks including negative values', () => {
  const scale = computeChartScale([-1014, -701, 110], true);
  assert.ok(scale.min <= -1014);
  assert.ok(scale.max >= 110);
  assert.ok(scale.ticks.includes(0));
  assert.ok(scale.ticks.length >= 3);
});

test('formatViNumber formats decimals using Vietnamese locale', () => {
  const formatted = formatViNumber(70112.82, 2);
  assert.ok(formatted.includes('70') && formatted.includes('112'));
});

test('enriched slides preserve detailed PDF figures, accounting notes, and citations', () => {
  // Slide 16: 2022 +7.674 tỷ debt recovery note
  const slide16 = slidesData[15];
  assert.ok(
    JSON.stringify(slide16).includes('7.674'),
    'Slide 16 should include 2022 debt instrument recovery figure (+7.674 tỷ)'
  );

  // Slide 24: 5-year interest expense progression (484 -> 810 tỷ)
  const slide24 = slidesData[23];
  assert.ok(
    JSON.stringify(slide24).includes('484') && JSON.stringify(slide24).includes('810'),
    'Slide 24 should include 5-year interest expense figures'
  );

  // Slide 39: Bảng 4.7 bridge + accounting note on financial income & associates
  const slide39 = slidesData[38];
  assert.ok(
    JSON.stringify(slide39).includes('4.7'),
    'Slide 39 should reference Bảng 4.7'
  );

  // Slide 45: Bảng 5.1 sensitivity exact impacts
  const slide45 = slidesData[44];
  assert.ok(
    JSON.stringify(slide45).includes('509,8') && JSON.stringify(slide45).includes('1.013,6'),
    'Slide 45 should include exact Bảng 5.1 sensitivity figures'
  );

  // Slide 50: consolidated citations from PDF pages 38-39
  const slide50 = slidesData[49];
  const refsText = (slide50.closing?.references ?? []).join(' ');
  assert.ok((slide50.closing?.references.length ?? 0) >= 4, 'Slide 50 should contain consolidated citations');
  assert.ok(refsText.includes('Lê Phan Thanh Hòa') && refsText.includes('VCSC'), 'Slide 50 should cite course textbook and VCSC');
});

test('buildPptxDeck generates a valid OOXML .pptx archive for all 50 slides', async () => {
  const { buildPptxDeck, formatSpeakerNotes, sanitizeHex } = await import('./exportPptx');

  assert.equal(sanitizeHex('#0066b3'), '0066B3');
  assert.equal(sanitizeHex('invalid'), '0066B3');
  assert.ok(formatSpeakerNotes(slidesData[0]).includes('Slide 1'));

  let progressCalls = 0;
  const pptx = buildPptxDeck(slidesData, {
    onProgress: () => {
      progressCalls += 1;
    },
  });

  assert.equal(progressCalls, 50, 'Should process all 50 slides');

  const raw = (await pptx.write({ outputType: 'uint8array' })) as Uint8Array;
  assert.ok(raw.byteLength > 30_000, `Expected substantial .pptx binary, got ${raw.byteLength} bytes`);
  // OOXML .pptx files are ZIP archives starting with magic bytes "PK" (0x50, 0x4B)
  assert.equal(raw[0], 0x50, 'PPTX archive must start with ZIP byte P');
  assert.equal(raw[1], 0x4b, 'PPTX archive must start with ZIP byte K');
});

test('image-rich coverage spans >= 80% of all 50 slides with 8 valid FPT image assets', async () => {
  const { ALL_IMAGE_KEYS, DEFAULT_IMAGE_ASSETS, getSlideVisualImages } = await import(
    '../data/assets'
  );
  assert.equal(ALL_IMAGE_KEYS.length, 8, 'Expected 8 curated FPT image assets');
  for (const key of ALL_IMAGE_KEYS) {
    assert.ok(DEFAULT_IMAGE_ASSETS[key].src.startsWith('./images/'));
  }

  const withImages = slidesData.filter((s) => getSlideVisualImages(s).length > 0);
  const ratio = withImages.length / slidesData.length;
  assert.ok(
    ratio >= 0.85,
    `Expected >= 85% slides with visual imagery, got ${(ratio * 100).toFixed(1)}% (${withImages.length}/${slidesData.length})`
  );
});

test('editorHelpers supports lossless 10-layout switching, slide CRUD, grid snap, and JSON round-trip', async () => {
  const {
    convertSlideToLayout,
    createFreeformBlock,
    createNewSlideAfter,
    deleteSlideAt,
    duplicateSlideAt,
    LAYOUT_PRESETS,
    parseProjectState,
    reorderSlides,
    serializeProjectState,
    snapToGrid,
  } = await import('./editorHelpers');
  const { buildPptxDeck } = await import('./exportPptx');

  assert.equal(LAYOUT_PRESETS.length, 10, 'Should expose exactly 10 layout presets');
  assert.equal(snapToGrid(19, 12), 24);
  assert.equal(snapToGrid(5, 12), 0);

  // Lossless switch across all 10 presets on a real PDF slide
  const sample = slidesData[2];
  for (const preset of LAYOUT_PRESETS) {
    const converted = convertSlideToLayout(sample, preset.layout, preset.imagePosition);
    assert.equal(converted.layout, preset.layout);
    assert.equal(converted.title, sample.title);
    assert.deepEqual(converted.speakerNotes, sample.speakerNotes);
  }

  // Reorder, duplicate, create, delete
  const reordered = reorderSlides(slidesData, 0, 2);
  assert.equal(reordered[2].id, slidesData[0].id);

  const duped = duplicateSlideAt(slidesData, 1);
  assert.equal(duped.length, 51);
  assert.ok(duped[2].title.includes('(Bản sao)'));

  const added = createNewSlideAfter(duped, 0);
  assert.equal(added.length, 52);

  const deleted = deleteSlideAt(added, 1);
  assert.equal(deleted.length, 51);

  // Freeform blocks + JSON serialization round-trip
  const blockText = createFreeformBlock('text');
  const blockImg = createFreeformBlock('image');
  const blockChart = createFreeformBlock('chart');
  assert.equal(blockChart.chartConfig?.kind, 'donut');

  const slideWithBlocks = {
    ...convertSlideToLayout(slidesData[4], 'bento-gallery'),
    freeBlocks: [blockText, blockImg, blockChart],
  };
  const photoSlide = convertSlideToLayout(slidesData[6], 'photo-showcase');
  const donutSlide = {
    ...slidesData[6],
    chart: slidesData[6].chart
      ? {
          ...slidesData[6].chart,
          config: { ...slidesData[6].chart.config, kind: 'donut' as const },
        }
      : undefined,
  };

  const json = serializeProjectState({
    slides: [slideWithBlocks, photoSlide, donutSlide],
    customLogoUrl: 'data:image/png;base64,iVBORw0KGgo=',
    customImages: { campus: 'https://example.com/fpt.jpg' },
  });
  const parsed = parseProjectState(json, slidesData);
  assert.ok(parsed);
  assert.equal(parsed.slides.length, 3);
  assert.equal(parsed.slides[0].freeBlocks?.length, 3);
  assert.equal(parsed.customImages.campus, 'https://example.com/fpt.jpg');

  // Verify PPTX builds cleanly for bento-gallery, photo-showcase, and donut charts
  const pptx = buildPptxDeck([slideWithBlocks, photoSlide, donutSlide]);
  const bin = (await pptx.write({ outputType: 'uint8array' })) as Uint8Array;
  assert.equal(bin[0], 0x50);
  assert.equal(bin[1], 0x4b);
});

test('Firebase RBAC enforces 3-tier roles, email normalization, and rejects unverified emails', async () => {
  const {
    buildViewOnlyShareUrl,
    canManageEditors,
    canUserEdit,
    FIXED_ADMIN_EMAIL,
    isPresenceFresh,
    isValidEmailAddress,
    mergeCloudSlidesWithOrder,
    normalizeEmail,
    resolveUserRole,
    stripUndefinedDeep,
  } = await import('../firebase/rbac');

  assert.equal(FIXED_ADMIN_EMAIL, 'nhgb2605@gmail.com');
  assert.equal(normalizeEmail('  NHGB2605@Gmail.COM  '), 'nhgb2605@gmail.com');
  assert.equal(isValidEmailAddress('  Member.Nhom5@vanlanguni.vn '), true);
  assert.equal(isValidEmailAddress('invalid-email'), false);

  // Guest / unauthenticated -> viewer
  const guestRole = resolveUserRole(null, false);
  assert.equal(guestRole, 'viewer');
  assert.equal(canUserEdit(guestRole), false);
  assert.equal(canManageEditors(guestRole), false);

  // Unverified spoofed Admin email MUST be rejected to viewer!
  const spoofedAdmin = resolveUserRole(
    { email: 'nhgb2605@gmail.com', emailVerified: false },
    true
  );
  assert.equal(spoofedAdmin, 'viewer');

  // Verified fixed Admin -> admin (even if not in allowed_editors)
  const adminRole = resolveUserRole(
    { email: '  NHGB2605@GMAIL.COM ', emailVerified: true },
    false
  );
  assert.equal(adminRole, 'admin');
  assert.equal(canUserEdit(adminRole), true);
  assert.equal(canManageEditors(adminRole), true);

  // Verified Collaborator in allowed_editors -> editor (cannot manage editors)
  const editorRole = resolveUserRole(
    { email: 'collaborator@gmail.com', emailVerified: true },
    true
  );
  assert.equal(editorRole, 'editor');
  assert.equal(canUserEdit(editorRole), true);
  assert.equal(canManageEditors(editorRole), false);

  // Verified user NOT in allowed_editors -> viewer
  const otherSignedInRole = resolveUserRole(
    { email: 'outsider@gmail.com', emailVerified: true },
    false
  );
  assert.equal(otherSignedInRole, 'viewer');
  assert.equal(canUserEdit(otherSignedInRole), false);

  // Deep undefined stripping for Firestore native Map writes
  const cleaned = stripUndefinedDeep({
    id: 1,
    title: 'FPT',
    optional: undefined,
    nested: { keep: 'ok', drop: undefined, arr: [1, undefined, { a: 2, b: undefined }] },
  });
  assert.equal('optional' in cleaned, false);
  assert.equal('drop' in cleaned.nested, false);
  assert.equal(cleaned.nested.arr.length, 2);

  // Cloud slide merge respects slideOrder and falls back cleanly
  const customSlide2 = { ...slidesData[1], title: 'Cloud Updated Slide 2' };
  const merged = mergeCloudSlidesWithOrder(
    { '2': customSlide2 },
    ['2', '1'],
    slidesData.slice(0, 2)
  );
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 2);
  assert.equal(merged[0].title, 'Cloud Updated Slide 2');
  assert.equal(merged[1].id, 1);

  // View-only share URL strips transient params
  assert.equal(
    buildViewOnlyShareUrl('https://fpt-deck.app/?slide=5&demoRole=admin#top'),
    'https://fpt-deck.app/?slide=5'
  );

  // Presence freshness check
  const now = 1_700_000_000_000;
  assert.equal(isPresenceFresh(now - 30_000, now, 120_000), true);
  assert.equal(isPresenceFresh(now - 200_000, now, 120_000), false);
});

test('Provisioned username/password helpers normalize identifiers, validate passwords, and block admin escalation', async () => {
  const {
    canManageEditors,
    canUserEdit,
    FIXED_ADMIN_EMAIL,
    generateStrongPassword,
    isPasswordAuthProvider,
    PROVISIONED_USER_DOMAIN,
    resolveLoginIdentifierToEmail,
    resolveUserRole,
    validateProvisionedPassword,
  } = await import('../firebase/rbac');

  // Short username -> <user>@fpt-deck.app
  const shortUser = resolveLoginIdentifierToEmail('  Nhom5_Hoang ');
  assert.deepEqual(shortUser, {
    email: `nhom5_hoang@${PROVISIONED_USER_DOMAIN}`,
    username: 'nhom5_hoang',
  });

  // Full email -> normalized lowercase
  const fullEmail = resolveLoginIdentifierToEmail('  Member.FPT@vanlanguni.vn ');
  assert.deepEqual(fullEmail, {
    email: 'member.fpt@vanlanguni.vn',
    username: 'member.fpt@vanlanguni.vn',
  });

  // Provisioned domain email maps username back to short name
  const domainEmail = resolveLoginIdentifierToEmail(`anh.thu@${PROVISIONED_USER_DOMAIN}`);
  assert.deepEqual(domainEmail, {
    email: `anh.thu@${PROVISIONED_USER_DOMAIN}`,
    username: 'anh.thu',
  });

  // Invalid identifiers rejected
  assert.equal(resolveLoginIdentifierToEmail(''), null);
  assert.equal(resolveLoginIdentifierToEmail('ab'), null);
  assert.equal(resolveLoginIdentifierToEmail('bad user!'), null);
  assert.equal(resolveLoginIdentifierToEmail('not-an@email'), null);

  // Password validation
  assert.equal(validateProvisionedPassword('12345').ok, false);
  assert.equal(validateProvisionedPassword('Fpt@2026').ok, true);
  assert.equal(validateProvisionedPassword('a'.repeat(129)).ok, false);

  // Strong password generator
  const generated = generateStrongPassword(12);
  assert.equal(generated.length, 12);
  assert.equal(validateProvisionedPassword(generated).ok, true);
  assert.equal(generateStrongPassword(4).length, 8);

  // Provider detection
  assert.equal(
    isPasswordAuthProvider({ email: 'a@fpt-deck.app', providerData: [{ providerId: 'password' }] }),
    true
  );
  assert.equal(
    isPasswordAuthProvider({ email: 'a@gmail.com', providerData: [{ providerId: 'google.com' }] }),
    false
  );

  // Provisioned password user in allowed_editors -> editor (cannot manage editors)
  const provisionedEditor = resolveUserRole(
    {
      email: `nhom5_hoang@${PROVISIONED_USER_DOMAIN}`,
      emailVerified: false,
      providerData: [{ providerId: 'password' }],
    },
    true
  );
  assert.equal(provisionedEditor, 'editor');
  assert.equal(canUserEdit(provisionedEditor), true);
  assert.equal(canManageEditors(provisionedEditor), false);

  // Password user NOT in allowed_editors -> viewer
  const ungrantedPasswordUser = resolveUserRole(
    {
      email: `stranger@${PROVISIONED_USER_DOMAIN}`,
      emailVerified: false,
      providerData: [{ providerId: 'password' }],
    },
    false
  );
  assert.equal(ungrantedPasswordUser, 'viewer');
  assert.equal(canUserEdit(ungrantedPasswordUser), false);

  // Password auth attempting to use FIXED_ADMIN_EMAIL MUST NEVER escalate to admin or editor
  const spoofedPasswordAdmin = resolveUserRole(
    {
      email: FIXED_ADMIN_EMAIL,
      emailVerified: false,
      providerData: [{ providerId: 'password' }],
    },
    true
  );
  assert.equal(spoofedPasswordAdmin, 'viewer');
  assert.equal(canManageEditors(spoofedPasswordAdmin), false);
});

test('Live collaboration helpers assign stable colors, describe editing fields, and accept remote peer edits immediately', async () => {
  const {
    describeEditingField,
    pickCollaboratorColor,
    shouldAcceptRemoteSlideUpdate,
  } = await import('../firebase/rbac');

  // Admin always receives FPT Blue; collaborators receive deterministic palette hex
  assert.equal(pickCollaboratorColor('nhgb2605@gmail.com', 'admin'), '#0066B3');
  const peerColorA = pickCollaboratorColor('nhom5_lan@fpt-deck.app', 'editor');
  const peerColorB = pickCollaboratorColor('nhom5_lan@fpt-deck.app', 'editor');
  assert.equal(peerColorA, peerColorB);
  assert.match(peerColorA, /^#[0-9A-Fa-f]{6}$/);

  // Human-readable Vietnamese labels for active editing fields
  assert.equal(describeEditingField('title'), 'Đang sửa Tiêu đề slide');
  assert.equal(describeEditingField('kpi-0-value'), 'Đang sửa Chỉ số KPI');
  assert.equal(describeEditingField('drag:chart-card'), 'Đang kéo vị trí khối');
  assert.equal(describeEditingField('resize:media-box'), 'Đang đổi kích thước khối');
  assert.equal(describeEditingField('drawer:chart'), 'Đang chỉnh Biểu đồ & Số liệu');
  assert.equal(describeEditingField(''), '');

  // Critical sync guarantee: edits from ANOTHER collaborator MUST NEVER be blocked by local dirty window
  const now = 1_750_000_000_000;
  const futureDirtyUntil = now + 5_000;
  assert.equal(
    shouldAcceptRemoteSlideUpdate('nhom5_lan@fpt-deck.app', 'nhgb2605@gmail.com', futureDirtyUntil, now),
    true,
    'Admin must immediately receive edits written by a collaborator even during a local dirty window'
  );
  assert.equal(
    shouldAcceptRemoteSlideUpdate('nhgb2605@gmail.com', 'nhom5_lan@fpt-deck.app', futureDirtyUntil, now),
    true,
    'Collaborator must immediately receive edits written by Admin'
  );
  // Own echo during local dirty window is safely ignored to avoid cursor jump
  assert.equal(
    shouldAcceptRemoteSlideUpdate('nhom5_lan@fpt-deck.app', 'nhom5_lan@fpt-deck.app', futureDirtyUntil, now),
    false
  );
  // Own update after dirty window expires is accepted
  assert.equal(
    shouldAcceptRemoteSlideUpdate('nhom5_lan@fpt-deck.app', 'nhom5_lan@fpt-deck.app', now - 10, now),
    true
  );
  // Guest viewer (localNormalizedEmail === null) always accepts updates immediately
  assert.equal(
    shouldAcceptRemoteSlideUpdate('nhom5_lan@fpt-deck.app', null, futureDirtyUntil, now),
    true
  );
});
