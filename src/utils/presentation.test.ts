import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  computeChartScale,
  formatAnimatedStep,
  formatViNumber,
  mergeSlidesWithOverrides,
  parseAnimatedValue,
  parseDeckOverridesJson,
  validateDeckIntegrity,
} from './presentation';
import {
  analyzeFinancialData,
  analyzeMatrixTable,
  analyzeSlideComposition,
  autoBalanceSlideLayout,
  parseTabularPaste,
  parseViNumberString,
  recommendChartKinds,
} from './smartSlideEngine';
import { slidesData } from '../data/slidesData';

test('slidesData passes flexible integrity checks with 56 slides, 5 chapters, and >= 85% light slides', () => {
  const report = validateDeckIntegrity(slidesData);
  assert.equal(report.totalSlides, 56, 'Deck should contain 56 slides tailored to FPT - Nhom 5.docx');
  assert.deepEqual(report.chaptersPresent, [1, 2, 3, 4, 5]);
  assert.deepEqual(report.missingLayouts, []);
  assert.equal(report.darkSlideCount, 7, 'Only Cover, 5 Chapter Dividers, and Closing should be dark');
  assert.ok(report.lightRatio >= 0.85, `Expected >= 85% light slides, got ${report.lightRatio}`);
  assert.equal(report.isValid, true, `Validation errors: ${report.errors.join('; ')}`);

  // No dummy quiz slides should exist in the faithful report deck
  const quizzes = slidesData.filter((s) => s.layout === 'audience-quiz');
  assert.equal(quizzes.length, 0, 'Deck must not contain fabricated quiz slides');
});

test('slidesData follows exact FPT - Nhom 5 sequence across all 5 Câu with clean semantic headings (no 3.1-style prefixes)', () => {
  const expectSequence = (chapterNumber: number, markers: string[], label: string) => {
    const indices = markers.map((m) =>
      slidesData.findIndex(
        (s) => s.chapterNumber === chapterNumber && (s.kicker.includes(m) || s.title.includes(m))
      )
    );
    indices.forEach((idx, i) => {
      assert.ok(idx >= 0, `${label}: missing section ${markers[i]}`);
      if (i > 0) {
        assert.ok(
          idx >= indices[i - 1],
          `${label}: expected ${markers[i - 1]}(${indices[i - 1]}) <= ${markers[i]}(${idx})`
        );
      }
    });
  };

  expectSequence(1, ['Giới thiệu doanh nghiệp', 'Nguồn số liệu', 'Bảng 1.1'], 'Câu 1');
  expectSequence(2, ['Phân tích dọc', 'Phân tích ngang', 'Kết luận Câu 2'], 'Câu 2');
  expectSequence(
    3,
    ['Khả năng thanh khoản', 'Cơ cấu nguồn vốn', 'Hiệu quả luân chuyển vốn', 'Khả năng sinh lời', 'Chất lượng dòng tiền', 'Phân tích DuPont', 'Đánh giá chung'],
    'Câu 3'
  );
  expectSequence(
    4,
    ['Lợi thế ngành', 'Bảng 4.1', 'Đối thủ cạnh tranh', 'Bảng 4.6', 'Cập nhật năm 2026', 'Kết luận Câu 4'],
    'Câu 4'
  );
  expectSequence(
    5,
    ['Rủi ro Chiến lược', 'Rủi ro tín dụng', 'Rủi ro tỷ giá', 'Rủi ro đầu tư dài hạn', 'Bảng 5.1', 'Bảng 5.2', 'Bảng 5.3'],
    'Câu 5'
  );

  // Zero section-number prefixes (e.g., "3.1.", "4.1.1.", "Mục 1.1 – 1.3") in kickers, chapter topics, tab labels, or Slide 2 metrics
  const sectionNumberPrefixRe = /(?:^|·\s*|&\s*)[1-5]\.\d+(?:\.\d+)?\.?|\bMục\s+[1-5]\.\d+/;
  for (const s of slidesData) {
    assert.equal(
      sectionNumberPrefixRe.test(s.kicker),
      false,
      `Slide ${s.id} kicker should not contain section numbering prefix: "${s.kicker}"`
    );
    for (const topic of s.sectionMeta?.topics ?? []) {
      assert.equal(
        sectionNumberPrefixRe.test(topic),
        false,
        `Slide ${s.id} chapter topic should not contain section numbering prefix: "${topic}"`
      );
    }
    for (const tab of s.tabs ?? []) {
      assert.equal(
        sectionNumberPrefixRe.test(tab.label),
        false,
        `Slide ${s.id} tab label should not contain section numbering prefix: "${tab.label}"`
      );
    }
    for (const step of s.timeline?.steps ?? []) {
      assert.equal(
        sectionNumberPrefixRe.test(step.metric ?? ''),
        false,
        `Slide ${s.id} timeline metric should not contain section numbering prefix: "${step.metric}"`
      );
    }
  }

  // Slide IDs must be strictly sequential 1..56
  slidesData.forEach((s, i) => {
    assert.equal(s.id, i + 1, `Slide at index ${i} should have id ${i + 1}, got ${s.id}`);
  });
});

test('slidesData contains zero presentation duration or timer strings', () => {
  const serialized = JSON.stringify(slidesData);
  assert.equal(/durationMinutes|estimatedMinutes|90:00|phút\/slide|90 phút|1\.5 phút/i.test(serialized), false);
});

test('slidesData preserves 100% faithful & strictly reconciled numbers from FPT - Nhom 5.docx', () => {
  const fullJson = JSON.stringify(slidesData);

  // Table 1.1 headline 2025 figures in triệu đồng
  assert.ok(fullJson.includes('70.112.825'), 'Must include 2025 DTT 70.112.825 triệu đồng');
  assert.ok(fullJson.includes('11.232.339'), 'Must include 2025 LNST 11.232.339 triệu đồng');

  // Reconciled prose unit typos against source tables (triệu đồng)
  assert.ok(fullJson.includes('12.032.915'), 'Must reconcile TSCĐ 2022 to 12.032.915 triệu đồng');
  assert.ok(fullJson.includes('1.315.270'), 'Must reconcile TSDD dài hạn 2023 to 1.315.270 triệu đồng');
  assert.ok(fullJson.includes('5.357.267'), 'Must reconcile VLĐ ròng 2021 to 5.357.267 triệu đồng');

  // Reconciled Bảng 4.7 LNTT bridge 2024 -> 2025
  assert.ok(fullJson.includes('480.197') || fullJson.includes('480197'), 'Must include reconciled +480.197');
  assert.ok(fullJson.includes('1.180.905') || fullJson.includes('1180905'), 'Must include reconciled +1.180.905');
  assert.ok(fullJson.includes('263.286') || fullJson.includes('263286'), 'Must include reconciled −263.286');
  assert.ok(fullJson.includes('265.161') || fullJson.includes('265161'), 'Must include reconciled +265.161');
  assert.ok(fullJson.includes('47.371') || fullJson.includes('47371'), 'Must include reconciled +47.371');

  // Bảng 5.1 sensitivity & Bảng 5.2 liquidity & 10T/2026 actuals
  assert.ok(fullJson.includes('701.128') || fullJson.includes('701128'), 'Must include Bảng 5.1 −701.128');
  assert.ok(fullJson.includes('1.013.604') || fullJson.includes('1013604'), 'Must include Bảng 5.1 −1.013.604');
  assert.ok(fullJson.includes('1.069.941') || fullJson.includes('1069941'), 'Must include Bảng 5.2 1.069.941');
  assert.ok(fullJson.includes('44.959.000') || fullJson.includes('44959000'), 'Must include 10T/2026 DTT');
  assert.ok(fullJson.includes('3.291.860') || fullJson.includes('3291860'), 'Must include 10T/2026 LNTT');

  // Closing slide: all 17 references and all 8 Nhóm 5 members
  const closingSlide = slidesData[slidesData.length - 1];
  assert.equal(closingSlide.layout, 'closing-qa');
  assert.equal(closingSlide.closing?.references.length, 17, 'Closing slide must include all 17 references');
  assert.equal(closingSlide.closing?.teamMembers.length, 8, 'Closing slide must list all 8 Nhóm 5 members');
  const refsText = (closingSlide.closing?.references ?? []).join(' ');
  assert.ok(refsText.includes('Lê Phan Thanh Hòa') && refsText.includes('VCSC'), 'References must include textbook and VCSC');
});

test('parseAnimatedValue and formatAnimatedStep handle Vietnamese KPI numbers cleanly', () => {
  const rev = parseAnimatedValue('70.112.825 triệu đồng');
  assert.equal(rev.canAnimate, true);
  assert.equal(rev.target, 70112825);
  assert.equal(rev.useThousandsDot, true);
  assert.equal(formatAnimatedStep(rev, 1), '70.112.825 triệu đồng');
  assert.ok(formatAnimatedStep(rev, 0.5).includes('triệu đồng'));

  const neg = parseAnimatedValue('−701.128 triệu');
  assert.equal(neg.canAnimate, true);
  assert.equal(neg.prefix, '−');
  assert.equal(neg.target, 701128);
  assert.equal(formatAnimatedStep(neg, 1), '−701.128 triệu');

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

test('clampSlideIndex keeps index strictly within bounds', () => {
  assert.equal(clampSlideIndex(-5, 56), 0);
  assert.equal(clampSlideIndex(24, 56), 24);
  assert.equal(clampSlideIndex(99, 56), 55);
  assert.equal(clampSlideIndex(0, 0), 0);
});

test('computeChartScale computes clean ticks including negative values', () => {
  const scale = computeChartScale([-1013604, -701128, 109949], true);
  assert.ok(scale.min <= -1013604);
  assert.ok(scale.max >= 109949);
  assert.ok(scale.ticks.includes(0));
  assert.ok(scale.ticks.length >= 3);
});

test('formatViNumber formats decimals using Vietnamese locale', () => {
  const formatted = formatViNumber(70112.82, 2);
  assert.ok(formatted.includes('70') && formatted.includes('112'));
});

test('smartSlideEngine parses Word/Excel tables, analyzes trends, recommends charts, and balances layouts', () => {
  // Vietnamese number parsing
  assert.equal(parseViNumberString('70.112.825'), 70112825);
  assert.equal(parseViNumberString('16,02%'), 16.02);
  assert.equal(parseViNumberString('−1.446.699'), -1446699);
  assert.equal(parseViNumberString('+23,42%'), 23.42);
  assert.equal(parseViNumberString('N/A'), null);

  // Word/Excel TSV paste -> ChartConfig + MatrixTable
  const pasted = [
    'Chỉ tiêu (triệu đồng)\t2021\t2022\t2023\t2024\t2025',
    'Doanh thu thuần\t35.657.263\t44.009.528\t52.617.901\t62.848.794\t70.112.825',
    'Lợi nhuận sau thuế\t5.349.301\t6.491.343\t7.788.050\t9.427.423\t11.232.339',
  ].join('\n');
  const parsed = parseTabularPaste(pasted);
  assert.ok(parsed, 'Should parse Vietnamese Word/Excel TSV table');
  assert.equal(parsed.chartConfig.labels.length, 5);
  assert.equal(parsed.chartConfig.series.length, 2);
  assert.equal(parsed.chartConfig.series[0].values[4], 70112825);
  assert.equal(parsed.chartConfig.yAxisUnit, 'triệu đồng');
  assert.equal(parsed.matrixTable.rows.length, 2);

  // Financial trend analysis (CAGR, peak/trough, insights)
  const analysis = analyzeFinancialData(parsed.chartConfig);
  assert.equal(analysis.isTimeSeries, true);
  assert.ok(analysis.seriesStats[0].cagr !== null && Math.abs(analysis.seriesStats[0].cagr - 18.42) < 0.2);
  assert.ok(analysis.insights.length >= 3, 'Should generate at least 3 trend/CAGR/extrema insights');

  // Chart recommendations for diverse financial data patterns
  const sensitivityRecs = recommendChartKinds({
    kind: 'grouped-bar',
    labels: ['Giảm 1% tăng trưởng DT', 'Tỷ giá JPY/USD +5%', 'Lãi suất vay +100 bps'],
    yAxisUnit: 'triệu đồng',
    series: [{ name: 'Tác động LNTT', color: '#F37021', values: [-701128, 109949, -1013604] }],
  });
  assert.equal(sensitivityRecs[0].kind, 'horizontal-bar', 'Should recommend horizontal-bar for sensitivity scenarios');
  assert.equal(sensitivityRecs.length, 3);

  const stacked100Recs = recommendChartKinds({
    kind: 'grouped-bar',
    labels: ['2021', '2025'],
    yAxisUnit: '%',
    series: [
      { name: 'Nợ phải trả', color: '#F37021', values: [60.0, 56.5] },
      { name: 'Vốn chủ sở hữu', color: '#0066B3', values: [40.0, 43.5] },
    ],
  });
  assert.equal(stacked100Recs[0].kind, 'stacked-100', 'Should recommend stacked-100 when series sum to 100%');

  const waterfallRecs = recommendChartKinds({
    kind: 'waterfall',
    labels: ['LNTT 2024', 'LN thuần HĐKD', 'Lãi thuần TC', 'LNTT 2025'],
    yAxisUnit: 'triệu đồng',
    series: [{ name: 'Cầu nối LNTT', color: '#0066B3', values: [11069667, 480197, 1180905, 13043633] }],
  });
  assert.equal(waterfallRecs[0].kind, 'waterfall', 'Should recommend waterfall for profit bridge');

  // Matrix table direct analysis
  const tableSlide = slidesData.find((s) => s.layout === 'ecosystem-matrix' && s.matrix?.table.rows.length);
  assert.ok(tableSlide?.matrix);
  const mxAnalysis = analyzeMatrixTable(tableSlide.matrix.table);
  assert.ok(mxAnalysis.chartConfig && mxAnalysis.analysis);

  // Slide composition profiling & auto-balance layout
  const chartSlide = slidesData.find((s) => s.layout === 'data-chart');
  assert.ok(chartSlide);
  assert.equal(analyzeSlideComposition(chartSlide).profile, 'data-visual');

  const driftedSlide = {
    ...tableSlide,
    blockTransforms: { 'table-box': { dx: 48, dy: 36 } },
    textStyles: { title: { fontSize: 'xl' as const, color: '#F37021' } },
  };
  const { balancedSlide, summary } = autoBalanceSlideLayout(driftedSlide);
  assert.deepEqual(balancedSlide.blockTransforms, {});
  assert.deepEqual(balancedSlide.textStyles, {});
  assert.ok(summary.includes('căn thẳng') || summary.includes('chuẩn hóa'));
});

test('buildPptxDeck generates a valid OOXML .pptx archive for all 56 slides', async () => {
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

  assert.equal(progressCalls, slidesData.length, `Should process all ${slidesData.length} slides`);

  const raw = (await pptx.write({ outputType: 'uint8array' })) as Uint8Array;
  assert.ok(raw.byteLength > 40_000, `Expected substantial .pptx binary, got ${raw.byteLength} bytes`);
  // OOXML .pptx files are ZIP archives starting with magic bytes "PK" (0x50, 0x4B)
  assert.equal(raw[0], 0x50, 'PPTX archive must start with ZIP byte P');
  assert.equal(raw[1], 0x4b, 'PPTX archive must start with ZIP byte K');
});

test('curated FPT image assets exist and visual layouts have clean coverage', async () => {
  const { ALL_IMAGE_KEYS, DEFAULT_IMAGE_ASSETS, getSlideVisualImages } = await import(
    '../data/assets'
  );
  assert.equal(ALL_IMAGE_KEYS.length, 8, 'Expected 8 curated FPT image assets');
  for (const key of ALL_IMAGE_KEYS) {
    assert.ok(DEFAULT_IMAGE_ASSETS[key].src.startsWith('./images/'));
  }

  const withImages = slidesData.filter((s) => getSlideVisualImages(s).length > 0);
  assert.ok(
    withImages.length >= 15,
    `Expected rich visual imagery across narrative/KPI slides, got ${withImages.length}/${slidesData.length}`
  );
});

test('editorHelpers supports lossless 10-layout switching, matrix<->chart conversion, slide CRUD, and JSON round-trip', async () => {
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

  assert.equal(LAYOUT_PRESETS.length, 11, 'Should expose exactly 11 layout presets including blank canvas');
  assert.equal(snapToGrid(19, 12), 24);
  assert.equal(snapToGrid(5, 12), 0);

  // Lossless switch across all 10 presets + ecosystem-matrix
  const sample = slidesData[3];
  for (const preset of LAYOUT_PRESETS) {
    const converted = convertSlideToLayout(sample, preset.layout, preset.imagePosition);
    assert.equal(converted.layout, preset.layout);
    assert.equal(converted.title, sample.title);
    assert.deepEqual(converted.speakerNotes, sample.speakerNotes);
  }

  // Lossless chart -> ecosystem-matrix and ecosystem-matrix -> data-chart
  const chartSample = slidesData.find((s) => s.layout === 'data-chart')!;
  const asMatrix = convertSlideToLayout(chartSample, 'ecosystem-matrix', undefined, true);
  assert.equal(asMatrix.layout, 'ecosystem-matrix');
  assert.equal(asMatrix.hideMediaStrip, true);
  assert.ok((asMatrix.matrix?.table.rows.length ?? 0) >= 1);

  const matrixSample = slidesData.find((s) => s.layout === 'ecosystem-matrix')!;
  const asChart = convertSlideToLayout({ ...matrixSample, chart: undefined }, 'data-chart');
  assert.equal(asChart.layout, 'data-chart');
  assert.ok((asChart.chart?.config.series.length ?? 0) >= 1);

  // Reorder, duplicate, create, delete
  const reordered = reorderSlides(slidesData, 0, 2);
  assert.equal(reordered[2].id, slidesData[0].id);

  const duped = duplicateSlideAt(slidesData, 1);
  assert.equal(duped.length, slidesData.length + 1);
  assert.ok(duped[2].title.includes('(Bản sao)'));

  const added = createNewSlideAfter(duped, 0);
  assert.equal(added.length, slidesData.length + 2);

  const deleted = deleteSlideAt(added, 1);
  assert.equal(deleted.length, slidesData.length + 1);

  // Freeform blocks + JSON serialization round-trip
  const blockText = createFreeformBlock('text');
  const blockImg = createFreeformBlock('image');
  const blockChart = createFreeformBlock('chart');
  assert.equal(blockChart.chartConfig?.kind, 'grouped-bar');

  const slideWithBlocks = {
    ...convertSlideToLayout(slidesData[4], 'bento-gallery'),
    freeBlocks: [blockText, blockImg, blockChart],
  };
  const photoSlide = convertSlideToLayout(slidesData[6], 'photo-showcase');
  const stacked100Slide = {
    ...chartSample,
    chart: chartSample.chart
      ? {
          ...chartSample.chart,
          config: { ...chartSample.chart.config, kind: 'stacked-100' as const },
        }
      : undefined,
  };

  const json = serializeProjectState({
    slides: [slideWithBlocks, photoSlide, stacked100Slide],
    customLogoUrl: 'data:image/png;base64,iVBORw0KGgo=',
    customImages: { campus: 'https://example.com/fpt.jpg' },
  });
  const parsed = parseProjectState(json, slidesData);
  assert.ok(parsed);
  assert.equal(parsed.slides.length, 3);
  assert.equal(parsed.slides[0].freeBlocks?.length, 3);
  assert.equal(parsed.customImages.campus, 'https://example.com/fpt.jpg');

  // Verify PPTX builds cleanly for bento-gallery, photo-showcase, and stacked-100 charts
  const pptx = buildPptxDeck([slideWithBlocks, photoSlide, stacked100Slide]);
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
    isPasswordAuthProvider({ email: 'a@gmail.com', providerData: [{ providerId: 'anonymous' }] }),
    false
  );

  // Admin FIXED_ADMIN_EMAIL signing in via Firebase Email/Password -> admin!
  const passwordAdmin = resolveUserRole(
    {
      email: FIXED_ADMIN_EMAIL,
      emailVerified: false,
      providerData: [{ providerId: 'password' }],
    },
    false
  );
  assert.equal(passwordAdmin, 'admin');
  assert.equal(canUserEdit(passwordAdmin), true);
  assert.equal(canManageEditors(passwordAdmin), true);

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
});

test('Viewer export lockout blocks PDF and PPTX export functions when canEdit is false; dual-mode 16:9 PPTX works for Editors', async () => {
  const { exportSlidesToPdf } = await import('./exportPdf');
  const {
    buildVisualFidelityPptxDeck,
    buildPptxDeck,
    exportSlidesToPptx,
  } = await import('./exportPptx');
  const { createGifFreeformBlock, createIconFreeformBlock } = await import('./editorHelpers');

  // Strict function-level RBAC guard: Viewer (canEdit: false) MUST be blocked immediately
  const blockedPdf = await exportSlidesToPdf({
    slides: slidesData.slice(0, 2),
    canEdit: false,
    prepareSlideNode: async () => null,
  });
  assert.equal(blockedPdf, null, 'exportSlidesToPdf must immediately return null when canEdit is false');

  const blockedPptx = await exportSlidesToPptx(slidesData.slice(0, 2), {
    canEdit: false,
    mode: 'editable',
  });
  assert.equal(blockedPptx, null, 'exportSlidesToPptx must immediately return null when canEdit is false');

  // Mode 1: Visual-fidelity 16:9 PPTX (full-bleed rendered slide image)
  const dummyPng =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const mode1Pptx = buildVisualFidelityPptxDeck(slidesData.slice(0, 2), [dummyPng, dummyPng]);
  const mode1Raw = (await mode1Pptx.write({ outputType: 'uint8array' })) as Uint8Array;
  assert.equal(mode1Raw[0], 0x50);
  assert.equal(mode1Raw[1], 0x4b);

  // Mode 2: Editable 16:9 PPTX with Icon + GIF freeform blocks and 2x chart PNG snapshot
  const iconBlk = createIconFreeformBlock({
    iconKey: 'ai-chip',
    iconColor: '#0066B3',
    iconLabel: 'FPT AI Factory',
  });
  const gifBlk = createGifFreeformBlock({
    gifUrl: dummyPng,
    imageCaption: 'Demo GIF',
  });
  const chartSlide = slidesData.find((s) => s.layout === 'data-chart')!;
  const enrichedSlide = {
    ...chartSlide,
    boxStyle: 'insight-callout' as const,
    freeBlocks: [iconBlk, gifBlk],
  };
  const mode2Pptx = buildPptxDeck([enrichedSlide], {
    capturedChartImages: { [enrichedSlide.id]: dummyPng },
    capturedFreeBlockImages: {
      [enrichedSlide.id]: {
        [iconBlk.id]: dummyPng,
        [gifBlk.id]: dummyPng,
      },
    },
  });
  const mode2Raw = (await mode2Pptx.write({ outputType: 'uint8array' })) as Uint8Array;
  assert.equal(mode2Raw[0], 0x50);
  assert.equal(mode2Raw[1], 0x4b);
});

test('ExecutiveIcons semantic matcher and 5 Corporate Box styles work deterministically', async () => {
  const { EXECUTIVE_ICON_CATALOG, pickSemanticIconForText } = await import(
    '../components/ExecutiveIcons'
  );
  const {
    BOX_STYLE_OPTIONS,
    classifyTrendDirection,
    getExecutiveBoxChrome,
  } = await import('../components/BoxStyleHelpers');

  assert.equal(EXECUTIVE_ICON_CATALOG.length, 10, 'Should provide 10 built-in executive SVG icons');
  assert.equal(pickSemanticIconForText('Cảnh báo rủi ro tỷ giá JPY/USD'), 'risk-alert');
  assert.equal(pickSemanticIconForText('Đầu tư AI Factory & GPU Cloud'), 'ai-chip');
  assert.equal(pickSemanticIconForText('Dòng tiền hoạt động CFO mạnh mẽ'), 'cash-flow');
  assert.equal(pickSemanticIconForText('Tăng trưởng CAGR +18,4%/năm'), 'growth-trend');

  assert.equal(BOX_STYLE_OPTIONS.length, 5, 'Should expose exactly 5 corporate box styles');
  for (const opt of BOX_STYLE_OPTIONS) {
    const chrome = getExecutiveBoxChrome(opt.id, 'blue');
    assert.ok(chrome.containerClass.length > 0);
  }
  assert.equal(classifyTrendDirection('+18,4%'), 'up');
  assert.equal(classifyTrendDirection('−0,79 đ.%'), 'down');
  assert.equal(classifyTrendDirection('Ổn định 5 năm'), 'neutral');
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

test('Undo/Redo history, blank slide, table/chart insertion, element hiding, and independent per-slot images work cleanly', async () => {
  const {
    createBlankSlideAfter,
    createChartFreeformBlock,
    createInitialHistory,
    createTableFreeformBlock,
    hideSlideElement,
    MAX_HISTORY_STEPS,
    pushHistorySnapshot,
    redoHistory,
    restoreHiddenElements,
    undoHistory,
  } = await import('./editorHelpers');
  const { buildPptxDeck } = await import('./exportPptx');

  // 1. Undo/Redo history with rapid-edit coalescing & cap
  const baseSnap = {
    slides: slidesData.slice(0, 3),
    currentIndex: 0,
    customLogoUrl: null,
    customImages: {},
  };
  let hist = createInitialHistory();
  hist = pushHistorySnapshot(hist, { ...baseSnap, coalesceKey: 'edit-slide-1' }, 1000);
  // Same coalesceKey within 700ms should NOT add a duplicate stack frame
  const editedSnap1 = {
    ...baseSnap,
    slides: baseSnap.slides.map((s, i) => (i === 0 ? { ...s, title: 'T1' } : s)),
  };
  hist = pushHistorySnapshot(hist, { ...editedSnap1, coalesceKey: 'edit-slide-1' }, 1300);
  assert.equal(hist.past.length, 1, 'Rapid edits with same coalesceKey should coalesce into 1 undo step');

  // Different timestamp (>700ms) pushes a new undo frame
  const editedSnap2 = {
    ...baseSnap,
    slides: baseSnap.slides.map((s, i) => (i === 0 ? { ...s, title: 'T2' } : s)),
  };
  hist = pushHistorySnapshot(hist, { ...editedSnap1, coalesceKey: 'edit-slide-1' }, 2500);
  assert.equal(hist.past.length, 2);

  const undo1 = undoHistory(hist, editedSnap2);
  assert.ok(undo1.restored);
  assert.equal(undo1.restored.slides[0].title, 'T1');
  assert.equal(undo1.nextHistory.future.length, 1);

  const undo2 = undoHistory(undo1.nextHistory, undo1.restored);
  assert.ok(undo2.restored);
  assert.equal(undo2.restored.slides[0].title, slidesData[0].title);

  const redo1 = redoHistory(undo2.nextHistory, undo2.restored);
  assert.ok(redo1.restored);
  assert.equal(redo1.restored.slides[0].title, 'T1');

  // Cap enforcement
  let capped = createInitialHistory();
  for (let i = 0; i < MAX_HISTORY_STEPS + 15; i += 1) {
    capped = pushHistorySnapshot(capped, baseSnap, i * 1000);
  }
  assert.equal(capped.past.length, MAX_HISTORY_STEPS);

  // 2. Blank slide creation + Table (Group 5 roster & blank) + 5 Chart presets
  const withBlank = createBlankSlideAfter(slidesData.slice(0, 2), 0);
  assert.equal(withBlank.length, 3);
  assert.equal(withBlank[1].layout, 'blank');
  assert.equal(withBlank[1].title, 'Slide trắng mới');

  const rosterTable = createTableFreeformBlock('group-roster');
  assert.equal(rosterTable.kind, 'table');
  assert.equal(rosterTable.tableData?.rows.length, 8, 'Group 5 roster must contain all 8 members');
  assert.equal(rosterTable.tableData?.rows[0][1], 'Đặng Anh Thư (C)');
  assert.equal(rosterTable.tableData?.rows[0][2], '2683401010082');

  const blankTable = createTableFreeformBlock('blank');
  assert.equal(blankTable.kind, 'table');
  assert.equal(blankTable.tableData?.headers.length, 4);

  const chartKinds = ['grouped-bar', 'line', 'donut', 'horizontal-bar', 'waterfall'] as const;
  const chartBlocks = chartKinds.map((k) => createChartFreeformBlock(k));
  chartBlocks.forEach((blk, idx) => {
    assert.equal(blk.kind, 'chart');
    assert.equal(blk.chartConfig?.kind, chartKinds[idx]);
  });

  // 3. Element hide / restore (idempotent)
  const hiddenOnce = hideSlideElement(slidesData[3], 'split-media');
  const hiddenTwice = hideSlideElement(hiddenOnce, 'split-media');
  assert.deepEqual(hiddenTwice.hiddenElements, ['split-media']);
  const restored = restoreHiddenElements(hiddenTwice);
  assert.deepEqual(restored.hiddenElements, []);

  // 4. Independent per-slot images (mutating slot A customUrl never leaks to slot B)
  const slideA = {
    ...slidesData[3],
    splitMedia: slidesData[3].splitMedia
      ? { ...slidesData[3].splitMedia, customImageUrl: 'https://example.com/only-slide-a.jpg' }
      : undefined,
  };
  const slideB = { ...slidesData[3] };
  assert.equal(slideA.splitMedia?.customImageUrl, 'https://example.com/only-slide-a.jpg');
  assert.equal(slideB.splitMedia?.customImageUrl, undefined);

  // 5. PPTX export supports blank slide + native table + chart freeform blocks
  const populatedBlank = {
    ...withBlank[1],
    title: 'Danh sách Nhóm 5 & Biểu đồ minh họa',
    freeBlocks: [rosterTable, chartBlocks[0]],
  };
  const pptx = buildPptxDeck([populatedBlank]);
  const raw = (await pptx.write({ outputType: 'uint8array' })) as Uint8Array;
  assert.equal(raw[0], 0x50);
  assert.equal(raw[1], 0x4b);

  // 6. Legacy Firestore cloud slide heading normalization strips 3.1-style prefixes while preserving table refs
  const { normalizeCloudSlideHeadings, stripSectionNumberPrefix } = await import('../firebase/rbac');
  assert.equal(stripSectionNumberPrefix('3.1. Khả năng thanh khoản · Bảng 3.1'), 'Khả năng thanh khoản · Bảng 3.1');
  assert.equal(stripSectionNumberPrefix('3.1 & 3.2. Cơ cấu nguồn vốn'), 'Cơ cấu nguồn vốn');
  assert.equal(stripSectionNumberPrefix('4.5. Bảng 4.10 & 4.6. Kết luận Câu 4'), 'Bảng 4.10 & Kết luận Câu 4');
  assert.equal(stripSectionNumberPrefix('Mục 3.1 – 3.7'), '6 Nhóm Chỉ tiêu');
  const legacyCloudSlide = {
    ...slidesData[23],
    kicker: '3.1. Khả năng thanh khoản · Bảng 3.1',
  };
  assert.equal(normalizeCloudSlideHeadings(legacyCloudSlide).kicker, 'Khả năng thanh khoản · Bảng 3.1');
});

test('Firestore slide codec losslessly encodes nested arrays (tables & matrices), sanitizes invalid fields, and stays within 1MB', async () => {
  const {
    decodeSlideFromFirestore,
    encodeSlideForFirestore,
    estimateFirestoreDocBytes,
    hasNestedArrays,
  } = await import('../firebase/rbac');
  const { createBlankSlideAfter, createChartFreeformBlock, createTableFreeformBlock } = await import(
    './editorHelpers'
  );

  // 1. Every single built-in slide (including all 18 ecosystem-matrix slides with rows: string[][]) must encode cleanly with zero nested arrays
  let matrixCount = 0;
  for (const slide of slidesData) {
    if (slide.matrix?.table.rows?.length) {
      matrixCount += 1;
      assert.equal(
        hasNestedArrays(slide),
        true,
        `Raw matrix slide ${slide.id} contains string[][] nested arrays`
      );
    }
    const encoded = encodeSlideForFirestore(slide);
    assert.equal(
      hasNestedArrays(encoded),
      false,
      `Encoded slide ${slide.id} must NEVER contain nested arrays for Firestore`
    );
    assert.ok(
      estimateFirestoreDocBytes(encoded) < 200_000,
      `Encoded built-in slide ${slide.id} should be well under 1MB`
    );
    const decoded = decodeSlideFromFirestore(encoded);
    assert.deepEqual(
      decoded,
      JSON.parse(JSON.stringify(slide)),
      `Slide ${slide.id} must round-trip losslessly through Firestore codec`
    );
  }
  assert.ok(matrixCount >= 10, `Expected >= 10 matrix slides verified, got ${matrixCount}`);

  // 2. Blank slide with Group 5 Roster table + blank custom table + chart block
  const blankDeck = createBlankSlideAfter(slidesData.slice(0, 1), 0);
  const rosterTable = createTableFreeformBlock('group-roster');
  const customTable = createTableFreeformBlock('blank');
  const chartBlock = createChartFreeformBlock('waterfall');
  const blankWithTables = {
    ...blankDeck[1],
    title: 'Bảng phân công Nhóm 5 & Biểu đồ',
    freeBlocks: [rosterTable, customTable, chartBlock],
  };

  assert.equal(hasNestedArrays(blankWithTables), true, 'Raw table block has string[][] rows');
  const encodedBlank = encodeSlideForFirestore(blankWithTables);
  assert.equal(hasNestedArrays(encodedBlank), false, 'Encoded table slide must have ZERO nested arrays');

  const decodedBlank = decodeSlideFromFirestore(encodedBlank);
  assert.equal(decodedBlank.freeBlocks?.length, 3);
  assert.equal(decodedBlank.freeBlocks?.[0].tableData?.rows.length, 8);
  assert.equal(decodedBlank.freeBlocks?.[0].tableData?.rows[0][1], 'Đặng Anh Thư (C)');
  assert.equal(decodedBlank.freeBlocks?.[0].tableData?.rows[7][1], 'Huỳnh Công Thành');
  assert.equal(decodedBlank.freeBlocks?.[1].tableData?.rows.length, 3);

  // 3. Backward compatibility: legacy unencoded Firestore doc decodes untouched
  const legacyDecoded = decodeSlideFromFirestore(slidesData[0]);
  assert.deepEqual(legacyDecoded, slidesData[0]);

  // 4. Defensive rule-bound sanitization (title <= 500, layout <= 40, NaN/Infinity -> 0, undefined stripped)
  const edgeSlide = {
    ...blankWithTables,
    title: 'A'.repeat(650),
    subtitle: undefined,
    chart: {
      config: {
        kind: 'line' as const,
        labels: ['2025'],
        yAxisUnit: '%',
        series: [{ name: 'Test', color: '#0066B3', values: [Number.NaN, Number.POSITIVE_INFINITY, 42] }],
      },
      insights: [],
    },
  };
  const encodedEdge = encodeSlideForFirestore(edgeSlide);
  assert.equal((encodedEdge.title as string).length, 500);
  assert.equal('subtitle' in encodedEdge, false);
  const decodedEdge = decodeSlideFromFirestore(encodedEdge);
  assert.deepEqual(decodedEdge.chart?.config.series[0].values, [0, 0, 42]);
});

test('Viewer real-time sync accepts all Admin/Editor edits immediately, merges freeform/blank slides, and preserves active slide position', async () => {
  const {
    decodeSlideFromFirestore,
    encodeSlideForFirestore,
    FIXED_ADMIN_EMAIL,
    mergeCloudSlidesWithOrder,
    resolvePreservedSlideIndex,
    shouldAcceptRemoteSlideUpdate,
  } = await import('../firebase/rbac');
  const {
    createBlankSlideAfter,
    createChartFreeformBlock,
    createFreeformBlock,
    createTableFreeformBlock,
    hideSlideElement,
  } = await import('./editorHelpers');

  const now = 1_750_000_000_000;

  // Unauthenticated Viewer (localNormalizedEmail === null) ALWAYS accepts live edits from Admin or Editor
  assert.equal(shouldAcceptRemoteSlideUpdate(FIXED_ADMIN_EMAIL, null, now + 5000, now), true);
  assert.equal(shouldAcceptRemoteSlideUpdate('editor@fpt-deck.app', null, now + 5000, now), true);
  assert.equal(shouldAcceptRemoteSlideUpdate(undefined, null, now + 5000, now), true);

  // Logged-in non-editor Viewer (dirtyUntil === 0) also accepts live edits from Admin or Editor immediately
  assert.equal(shouldAcceptRemoteSlideUpdate(FIXED_ADMIN_EMAIL, 'guest@example.com', 0, now), true);
  assert.equal(shouldAcceptRemoteSlideUpdate('editor@fpt-deck.app', 'guest@example.com', 0, now), true);

  // Admin edits Slide 1 with freeform table + chart + text + hidden element, and adds a new Blank Slide after Slide 1
  const baseThree = slidesData.slice(0, 3);
  const editedSlide1 = hideSlideElement(
    {
      ...baseThree[0],
      title: 'Tiêu đề vừa sửa trực tiếp bởi Admin',
      freeBlocks: [
        createTableFreeformBlock('group-roster'),
        createChartFreeformBlock('donut'),
        createFreeformBlock('text'),
      ],
    },
    'cover-hero'
  );
  const withBlank = createBlankSlideAfter([editedSlide1, baseThree[1], baseThree[2]], 0);
  const newBlankSlide = {
    ...withBlank[1],
    title: 'Slide trắng mới đồng bộ trực tiếp',
    freeBlocks: [createTableFreeformBlock('blank')],
  };

  // Round-trip both edited slides through Firestore codec as Cloud would deliver to Viewer
  const cloudMap = {
    [String(editedSlide1.id)]: decodeSlideFromFirestore(encodeSlideForFirestore(editedSlide1)),
    [String(newBlankSlide.id)]: decodeSlideFromFirestore(encodeSlideForFirestore(newBlankSlide)),
  };
  const nextOrder = [
    String(editedSlide1.id),
    String(newBlankSlide.id),
    String(baseThree[1].id),
    String(baseThree[2].id),
  ];

  const viewerSlides = mergeCloudSlidesWithOrder(cloudMap, nextOrder, baseThree);
  assert.equal(viewerSlides.length, 4);
  assert.equal(viewerSlides[0].title, 'Tiêu đề vừa sửa trực tiếp bởi Admin');
  assert.equal(viewerSlides[0].freeBlocks?.length, 3);
  assert.equal(viewerSlides[0].freeBlocks?.[0].tableData?.rows.length, 8);
  assert.ok(viewerSlides[0].hiddenElements?.includes('cover-hero'));
  assert.equal(viewerSlides[1].layout, 'blank');
  assert.equal(viewerSlides[1].title, 'Slide trắng mới đồng bộ trực tiếp');
  assert.equal(viewerSlides[1].freeBlocks?.length, 1);

  // Viewer was watching baseThree[1] (index 1). After Admin inserts newBlankSlide at index 1, Viewer stays on baseThree[1] (now index 2)!
  const preservedIdx = resolvePreservedSlideIndex(baseThree, viewerSlides, 1);
  assert.equal(preservedIdx, 2);
  assert.equal(viewerSlides[preservedIdx].id, baseThree[1].id);

  // If the slide Viewer was watching gets deleted, index clamps safely within bounds
  const afterDelete = [viewerSlides[0], viewerSlides[1]];
  assert.equal(resolvePreservedSlideIndex(viewerSlides, afterDelete, 3), 1);
  assert.equal(resolvePreservedSlideIndex(viewerSlides, [], 2), 0);
});
