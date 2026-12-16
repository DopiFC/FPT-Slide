import type { SlideData } from '../types/presentation';

export const slidesPart1: SlideData[] = [
  // SLIDE 1: COVER (DARK)
  {
    id: 1,
    chapterNumber: 0,
    chapterTitle: 'Mở đầu',
    layout: 'cover',
    theme: 'dark',
    durationMinutes: 2,
    kicker: 'Trường Đại học Văn Lang · Bài tập nhóm · Học phần 261_81FINA7053_01',
    title: 'Phân tích Báo cáo Tài chính Công ty Cổ phần FPT',
    subtitle: 'Giai đoạn 2021–2025 & Cập nhật Triển vọng 10 tháng năm 2026 (HOSE: FPT)',
    coverMeta: {
      university: 'Trường Đại học Văn Lang',
      course: 'Kế toán và Tài chính cho Nhà quản lý',
      courseCode: '261_81FINA7053_01',
      instructor: 'TS. Lê Phan Thanh Hòa',
      group: 'Nhóm 5 (8 thành viên)',
      date: 'TP. Hồ Chí Minh, ngày 14/12/2026',
      ticker: 'HOSE: FPT',
    },
    speakerNotes: [
      'Chào mừng thầy TS. Lê Phan Thanh Hòa và cả lớp đến với buổi thuyết trình 90 phút của Nhóm 5.',
      'Đề tài phân tích toàn diện sức khỏe tài chính Tập đoàn FPT giai đoạn 2021–2025, kết hợp cập nhật biến động kế toán quan trọng năm 2026.',
      'Nhấn mạnh cấu trúc 5 chương đi từ bức tranh tổng quan, tỷ trọng xu hướng, năng lực tài chính, lợi thế cạnh tranh đến quản trị rủi ro.',
    ],
  },

  // SLIDE 2: 90-MINUTE AGENDA & TEAM
  {
    id: 2,
    chapterNumber: 0,
    chapterTitle: 'Mở đầu',
    layout: 'process-timeline',
    theme: 'light',
    durationMinutes: 1.5,
    kicker: 'Cấu trúc buổi thuyết trình 90 phút · 50 Slides',
    title: 'Lộ trình 5 Chương phân tích & Nhóm thực hiện',
    subtitle: 'Mỗi chương kết hợp số liệu BCTC hợp nhất 2021–2025, biểu đồ trực quan và câu hỏi tương tác tại mốc phút 30, 60 và 80.',
    timeline: {
      steps: [
        {
          marker: 'Ch. 1',
          title: 'Tổng hợp BCTC',
          subtitle: 'Quy mô tài sản, doanh thu, lợi nhuận & dòng tiền 5 năm',
          metric: '14,5 phút',
          accent: 'blue',
        },
        {
          marker: 'Ch. 2',
          title: 'Tỷ trọng & Xu hướng',
          subtitle: 'Phân tích dọc, ngang, chỉ số định gốc & tự tài trợ',
          metric: '18,0 phút',
          accent: 'orange',
        },
        {
          marker: 'Ch. 3',
          title: 'Năng lực Tài chính',
          subtitle: 'Thanh khoản, đòn bẩy, vòng quay, ROE & DuPont',
          metric: '18,5 phút',
          accent: 'green',
        },
        {
          marker: 'Ch. 4',
          title: 'Cạnh tranh & 2026',
          subtitle: '3 khối kinh doanh, Porter 5 Forces, cập nhật 10T/2026',
          metric: '19,0 phút',
          accent: 'blue',
        },
        {
          marker: 'Ch. 5',
          title: 'Rủi ro & Quản trị',
          subtitle: '5 nhóm rủi ro, kiểm tra độ nhạy & giải pháp hành động',
          metric: '16,5 phút',
          accent: 'orange',
        },
      ],
      teamList: [
        { name: 'Đặng Anh Thư (Nhóm trưởng)', mssv: '2683401010082' },
        { name: 'Nguyễn Cát Triều Giang', mssv: '2683401010050' },
        { name: 'Mai Thanh Hoàng', mssv: '2683401010057' },
        { name: 'Nguyễn Ngọc Khánh Linh', mssv: '2683401010064' },
        { name: 'Nguyễn Hồ Gia Bảo', mssv: '2683401010047' },
        { name: 'Phạm Thị Thắm', mssv: '2683401010085' },
        { name: 'Huỳnh Quang Thành', mssv: '2683401010078' },
        { name: 'Huỳnh Công Thành', mssv: '2683401010080' },
      ],
    },
    speakerNotes: [
      'Giới thiệu nhanh 8 thành viên Nhóm 5 dưới sự điều phối của nhóm trưởng Đặng Anh Thư.',
      'Thông báo với lớp về 3 phiên Mini-Quiz tương tác tại các mốc phút 30, 60 và 80 để kiểm chứng tư duy quản trị tài chính.',
    ],
  },

  // SLIDE 3: CHAPTER 1 DIVIDER (DARK)
  {
    id: 3,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'section-divider',
    theme: 'dark',
    durationMinutes: 1,
    kicker: 'Chương 01 · Câu 1 trong Báo cáo',
    title: 'Tổng hợp Thông tin Báo cáo Tài chính FPT',
    subtitle: 'Giới thiệu doanh nghiệp, quy ước số liệu và bức tranh tăng trưởng quy mô giai đoạn 2021–2025.',
    sectionMeta: {
      chapterIndex: '01',
      estimatedMinutes: 14.5,
      topics: [
        'Hồ sơ doanh nghiệp & 3 khối kinh doanh trụ cột',
        'Nguồn số liệu hợp nhất & quy ước tính toán chuẩn',
        'Diễn biến Tài sản, Nguồn vốn, KQKD và Lưu chuyển tiền tệ',
        '4 vấn đề trọng tâm cần phân tích sâu ở các chương sau',
      ],
    },
    speakerNotes: [
      'Bước vào Chương 1: dựng khung nền tảng dữ liệu từ BCTC hợp nhất kiểm toán 2021–2025 của FPT.',
      'Mục tiêu chương này là nắm được quy mô tuyệt đối và tốc độ tăng trưởng kép CAGR trước khi phân tích sâu tỷ trọng.',
    ],
  },

  // SLIDE 4: COMPANY PROFILE (SPLIT IMAGE - CAMPUS)
  {
    id: 4,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'split-image',
    theme: 'light',
    durationMinutes: 2,
    kicker: '1.1 Giới thiệu doanh nghiệp · HOSE: FPT',
    title: 'Tập đoàn FPT: 38 năm Tiên phong Công nghệ Việt Nam',
    subtitle: 'Từ thành lập năm 1988 đến doanh nghiệp công nghệ hàng đầu với hơn 70,1 nghìn tỷ đồng doanh thu hợp nhất năm 2025.',
    splitMedia: {
      imageKey: 'campus',
      imageCaption: 'Tổ hợp văn phòng công nghệ hiện đại — Nhấp vào ảnh để thay bằng ảnh FPT thực tế',
      imagePosition: 'right',
      bullets: [
        {
          heading: 'Lịch sử & Niêm yết',
          text: 'Thành lập ngày 13/09/1988; niêm yết trên Sở Giao dịch Chứng khoán TP.HCM (HOSE) từ ngày 13/12/2006 với mã FPT.',
        },
        {
          heading: 'Quy mô Hợp nhất 2025',
          text: 'Doanh thu thuần đạt 70.112.825 triệu đồng; riêng dịch vụ CNTT nước ngoài đạt 35.382.000 triệu đồng (~50,5% tổng doanh thu).',
        },
        {
          heading: 'Mô hình 3 Khối trụ cột',
          text: 'Tổ chức tinh gọn gồm Công nghệ (63,4%), Viễn thông (27,8%) và Giáo dục, Đầu tư & Khác (8,8%).',
        },
      ],
      callout: {
        label: 'Doanh thu CNTT nước ngoài 2025',
        value: '35.382 tỷ đồng (~50,5% DT)',
        accent: 'orange',
      },
    },
    speakerNotes: [
      'Nhấn mạnh vị thế đặc biệt của FPT: hơn một nửa doanh thu đến từ xuất khẩu dịch vụ CNTT ra thị trường quốc tế.',
      'Giải thích rằng người thuyết trình có thể nhấp trực tiếp vào khung ảnh để thay ảnh tòa nhà FPT Tower thực tế nếu cần.',
    ],
  },

  // SLIDE 5: 3 BUSINESS PILLARS (INTERACTIVE TABS)
  {
    id: 5,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'interactive-tabs',
    theme: 'muted',
    durationMinutes: 2.5,
    kicker: '1.1 Hệ sinh thái Tập đoàn · Tương tác từng khối',
    title: 'Cấu trúc 3 Khối Kinh doanh cốt lõi của FPT',
    subtitle: 'Chọn từng tab bên dưới để xem vai trò, các công ty thành viên chủ chốt và đóng góp năm 2025.',
    tabs: [
      {
        id: 'tech',
        label: 'Khối Công nghệ (63,4%)',
        metricValue: '44.475 tỷ đ',
        metricLabel: 'Doanh thu 2025 · 45,3% LNTT Tập đoàn',
        summary: 'Động lực tăng trưởng chủ đạo dẫn dắt toàn cầu hóa, chuyển đổi số và trí tuệ nhân tạo.',
        bullets: [
          'FPT Software: Dịch vụ CNTT thị trường nước ngoài đạt 35.382 tỷ đồng, hiện diện tại Nhật Bản, Mỹ, Châu Âu, APAC.',
          'FPT IS: Tích hợp hệ thống, giải pháp chuyển đổi số cho doanh nghiệp lớn và khu vực công trong nước.',
          'FPT Smart Cloud: Nền tảng điện toán đám mây, dữ liệu và hạ tầng Trí tuệ nhân tạo (FPT AI Factory).',
        ],
        accent: 'blue',
        imageKey: 'digitalTransform',
      },
      {
        id: 'telecom',
        label: 'Khối Viễn thông (27,8%)',
        metricValue: '19.507 tỷ đ',
        metricLabel: 'Doanh thu 2025 · 33,5% LNTT Tập đoàn',
        summary: 'Nguồn dòng tiền định kỳ ổn định với biên lợi nhuận trước thuế cao đạt 22,4%.',
        bullets: [
          'FPT Telecom: Internet băng rộng cáp quang (thị phần 17,5%), truyền hình FPT Play, Smart Home và Trung tâm dữ liệu IDC.',
          'FPT Online: Dịch vụ quảng cáo trực tuyến, truyền thông số và hệ sinh thái nội dung.',
          'Lưu ý năm 2026: Chuyển đổi phương pháp hợp nhất FPT Telecom sang công ty liên kết từ 01/01/2026.',
        ],
        accent: 'orange',
        imageKey: 'telecomDataCenter',
      },
      {
        id: 'edu',
        label: 'Giáo dục, Đầu tư & Khác (8,8%)',
        metricValue: '6.132 tỷ đ',
        metricLabel: 'Doanh thu 2025 · Biên LNTT 45,2%',
        summary: 'Hệ thống đào tạo cung ứng nhân lực công nghệ cao kết hợp các khoản đầu tư liên kết (như FPT Retail).',
        bullets: [
          'FPT Education: Hệ thống giáo dục liên cấp từ phổ thông đến đại học và sau đại học trên toàn quốc.',
          'Trọng tâm đào tạo kỹ sư AI, dữ liệu, an ninh mạng và vi mạch bán dẫn gắn liền nhu cầu doanh nghiệp.',
          'Lưu ý kế toán: Biên LNTT 45,2% bao gồm cả lợi nhuận từ hoạt động đầu tư và công ty liên kết, không chỉ riêng giáo dục.',
        ],
        accent: 'green',
        imageKey: 'education',
      },
    ],
    speakerNotes: [
      'Click lần lượt qua 3 tab Công nghệ, Viễn thông và Giáo dục để khán giả thấy rõ sự bổ trợ giữa quy mô (Công nghệ) và biên lợi nhuận (Viễn thông, Giáo dục & Đầu tư).',
      'Lưu ý quan trọng từ báo cáo: FPT Retail là công ty liên kết nên không cộng doanh thu vào doanh thu hợp nhất FPT.',
    ],
  },

  // SLIDE 6: SECTION 1.2 METHODOLOGY & DATA CONVENTIONS + 5-YEAR CASH FLOW SUMMARY
  {
    id: 6,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'comparison-grid',
    theme: 'light',
    durationMinutes: 1.5,
    kicker: '1.2 Nguồn số liệu & Quy ước tính toán · Nền tảng chuẩn hóa BCTC',
    title: 'Nguồn Dữ liệu Hợp nhất & Quy ước Tính toán Thống nhất toàn bài',
    subtitle: 'Toàn bộ số liệu được chuẩn hóa từ BCTC hợp nhất kiểm toán FPT giai đoạn 2021–2025, kết hợp BCTN, ESG và công bố 10T/2026.',
    comparison: {
      columns: [
        {
          heading: 'Nguồn số liệu & Phạm vi thu thập',
          subheading: 'Minh bạch và kiểm chứng được',
          accent: 'blue',
          rows: [
            { label: 'BCTC hợp nhất 2021–2025', value: '3 báo cáo chính', note: 'Bảng cân đối kế toán, Báo cáo KQKD & Lưu chuyển tiền tệ' },
            { label: 'Báo cáo bổ trợ doanh nghiệp', value: 'BCTN & ESG 2025', note: 'Kết hợp công bố KQKD theo khối & cập nhật 10T/2026' },
            { label: 'Đơn vị tính thống nhất', value: 'Triệu đồng', note: 'Số liệu ngoài BCTC (tỷ đồng) được quy đổi sang triệu đồng' },
            { label: 'Tốc độ tăng trưởng kép (CAGR)', value: '2021–2025 (4 kỳ)', note: 'Không tính CAGR cho các dòng tiền đổi dấu âm/dương' },
          ],
        },
        {
          heading: 'Quy ước tính toán chỉ tiêu tài chính',
          subheading: 'Nhất quán xuyên suốt 5 chương',
          accent: 'green',
          rows: [
            { label: 'Số dư bình quân', value: '(Đầu kỳ + Cuối kỳ)/2', note: 'Năm 2021 sử dụng số cuối năm 2020 làm số đầu kỳ' },
            { label: 'Quy ước số ngày trong năm', value: '365 ngày', note: 'Áp dụng tính DIO, DSO, DPO, chu kỳ hoạt động & CCC' },
            { label: 'Phạm vi Lợi nhuận sau thuế', value: 'LNST hợp nhất', note: 'Gồm cổ đông không kiểm soát, trừ khi ghi rõ "cổ đông mẹ"' },
            { label: 'Tổng quan dòng tiền 5 năm', value: 'CFO 42.250 tỷ', note: 'Dương cả 5/5 năm, vượt tổng LNST tích lũy 40.288 tỷ đồng' },
          ],
        },
      ],
      keyTakeaway:
        'Việc thống nhất đơn vị triệu đồng, số dư bình quân và quy ước 365 ngày giúp mọi chỉ tiêu từ Chương 1 đến Chương 5 có thể đối chiếu chéo chính xác.',
    },
    speakerNotes: [
      'Theo đúng trình tự mục 1.2 trong tài liệu PDF: làm rõ nguồn số liệu và quy ước tính toán trước khi bước vào Bảng 1.1.',
      'Nhấn mạnh điểm quan trọng: tổng CFO 5 năm đạt 42.250 tỷ vượt tổng LNST 40.288 tỷ — nền tảng vững cho các chương phân tích sau.',
    ],
  },

  // SLIDE 7: SECTION 1.3 BIG KPI 5-YEAR SNAPSHOT (TABLE 1.1)
  {
    id: 7,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'big-kpi',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '1.3 Tổng hợp các chỉ tiêu tài chính chủ yếu · Bảng 1.1',
    title: '4 Dấu ấn Tăng trưởng ấn tượng giai đoạn 2021–2025',
    subtitle: 'Doanh thu gần gấp đôi và lợi nhuận sau thuế tăng hơn hai lần chỉ sau 4 năm, tốc độ tăng trưởng kép đều hai chữ số.',
    kpis: [
      {
        label: 'Doanh thu thuần 2025',
        value: '70.113 tỷ',
        delta: 'CAGR +18,4%/năm',
        detail: 'Tăng từ 35.657 tỷ đồng (2021) lên 70.113 tỷ đồng (2025) — gấp 1,97 lần.',
        accent: 'blue',
      },
      {
        label: 'Lợi nhuận sau thuế 2025',
        value: '11.232 tỷ',
        delta: 'CAGR +20,4%/năm',
        detail: 'Tăng nhanh hơn doanh thu (từ 5.349 tỷ); LNST cổ đông mẹ đạt 9.376 tỷ (+21,3%/năm).',
        accent: 'orange',
      },
      {
        label: 'Tổng tài sản 2025',
        value: '88.142 tỷ',
        delta: 'CAGR +13,2%/năm',
        detail: 'Mở rộng từ 53.698 tỷ; VCSH tăng 19,5%/năm vượt xa tốc độ tăng nợ phải trả (8,3%/năm).',
        accent: 'green',
      },
      {
        label: 'EPS cơ bản 2025',
        value: '5.216 đ',
        delta: 'CAGR +21,8%/năm',
        detail: 'Tăng liên tục qua 5 năm từ 2.367 đồng/cổ phiếu (2021), khẳng định giá trị cho cổ đông.',
        accent: 'navy',
      },
    ],
    speakerNotes: [
      'Đọc chậm 4 con số đinh của Bảng 1.1 để khán giả ghi nhớ quy mô FPT năm 2025.',
      'Nhấn mạnh điểm sáng: CAGR của LNST (20,4%) và EPS (21,8%) đều cao hơn CAGR doanh thu (18,4%).',
    ],
  },

  // SLIDE 8: SECTION 1.3 ASSETS & CAPITAL STRUCTURE 2021-2025 (TABLE 1.1)
  {
    id: 8,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'data-chart',
    theme: 'light',
    durationMinutes: 2,
    kicker: '1.3 Quy mô Tài sản & Nguồn vốn · Bảng 1.1 (2021–2025)',
    title: 'Tổng tài sản mở rộng lên 88,1 nghìn tỷ với cơ cấu vốn an toàn hơn',
    subtitle: 'Vốn chủ sở hữu tăng bình quân 19,5%/năm — gấp hơn 2,3 lần tốc độ tăng nợ phải trả (8,3%/năm).',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Nghìn tỷ đồng',
        decimals: 2,
        series: [
          {
            name: 'Tổng tài sản',
            color: '#0066B3',
            values: [53.70, 51.65, 60.28, 72.00, 88.14],
            unit: 'nghìn tỷ đ',
          },
          {
            name: 'Nợ phải trả',
            color: '#F37021',
            values: [32.28, 26.29, 30.35, 36.27, 44.39],
            unit: 'nghìn tỷ đ',
          },
          {
            name: 'Vốn chủ sở hữu',
            color: '#0DB14B',
            values: [21.42, 25.36, 29.93, 35.73, 43.75],
            unit: 'nghìn tỷ đ',
          },
        ],
        footnote: 'Nguồn: Bảng 1.1 — Tổng hợp từ BCTC hợp nhất FPT 2021–2025. Tiền & TĐT cuối 2025 đạt 10.522 tỷ (CAGR +18,1%).',
      },
      insights: [
        {
          label: 'Bước lùi chiến thuật 2022',
          value: '-3,8% TS',
          text: 'Năm duy nhất tổng tài sản giảm do FPT chủ động tất toán tiền gửi có kỳ hạn để giảm mạnh dư nợ vay.',
          accent: 'blue',
        },
        {
          label: 'Tích lũy Vốn chủ sở hữu',
          value: '43.748 tỷ đ',
          text: 'Tăng gấp đôi từ 21.418 tỷ (2021), nâng tỷ lệ tự tài trợ lên gần 50% tổng nguồn vốn.',
          accent: 'green',
        },
        {
          label: 'Dư nợ vay cuối 2025',
          value: '21.073 tỷ đ',
          text: 'CAGR vay chỉ 1,2%/năm suốt 5 năm, nhưng tăng đột biến +41,0% trong riêng năm 2025.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'Theo đúng thứ tự bình luận trang 6 của PDF: đi từ quy mô Tổng tài sản và Nguồn vốn trước.',
      'Chỉ ra năm 2022 trên biểu đồ: tổng tài sản co nhẹ từ 53,7 xuống 51,65 nghìn tỷ nhưng giúp giảm nợ từ 32,3 xuống 26,3 nghìn tỷ.',
    ],
  },

  // SLIDE 9: SECTION 1.3 CHART 1.1 REVENUE, NET PROFIT & CASH FLOW
  {
    id: 9,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '1.3 Biểu đồ 1.1 · Kết quả Kinh doanh & Dòng tiền 2021–2025',
    title: 'Doanh thu thuần và Lợi nhuận sau thuế tăng trưởng liên tục 5 năm',
    subtitle: 'Doanh thu gần gấp đôi (CAGR 18,4%), LNST tăng 20,4%/năm — nhưng lợi nhuận gộp chỉ tăng 17,4%/năm.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Nghìn tỷ đồng',
        decimals: 2,
        series: [
          {
            name: 'Doanh thu thuần',
            color: '#0066B3',
            values: [35.66, 44.01, 52.62, 62.85, 70.11],
            unit: 'nghìn tỷ đ',
          },
          {
            name: 'Lợi nhuận gộp',
            color: '#0DB14B',
            values: [13.63, 17.17, 20.32, 23.70, 25.89],
            unit: 'nghìn tỷ đ',
          },
          {
            name: 'Lợi nhuận sau thuế',
            color: '#F37021',
            values: [5.35, 6.49, 7.79, 9.43, 11.23],
            unit: 'nghìn tỷ đ',
          },
        ],
        footnote: 'Nguồn: Biểu đồ 1.1 — BCTC hợp nhất FPT 2021–2025. Dòng tiền kinh doanh dương cả 5 năm (tổng 42.250 tỷ vs LNST 40.288 tỷ).',
      },
      insights: [
        {
          label: 'CAGR Doanh thu thuần',
          value: '+18,4%/năm',
          text: 'Mở rộng thêm +34.456 tỷ đồng sau 4 năm, riêng năm 2024 tăng kỷ lục +10.231 tỷ.',
          accent: 'blue',
        },
        {
          label: 'CAGR Lợi nhuận gộp',
          value: '+17,4%/năm',
          text: 'Thấp hơn tốc độ tăng doanh thu — tín hiệu sớm cho thấy biên lợi nhuận gộp bị thu hẹp.',
          accent: 'green',
        },
        {
          label: 'CAGR LNST hợp nhất',
          value: '+20,4%/năm',
          text: 'Đạt 11.232 tỷ năm 2025 (+19,15% YoY); dòng tiền đầu tư âm 4/5 năm cho mở rộng hạ tầng.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'Di chuột vào từng cột trên biểu đồ để minh họa số liệu chi tiết từng năm và so sánh với dòng tiền kinh doanh.',
      'Đặt câu hỏi gợi mở: Vì sao lợi nhuận gộp tăng chậm hơn doanh thu (17,4% < 18,4%) nhưng LNST lại tăng nhanh hơn (20,4%)? Chương 2 sẽ giải mã.',
    ],
  },

  // SLIDE 10: CHAPTER 1 KEY TAKEAWAY (QUOTE)
  {
    id: 10,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin BCTC',
    layout: 'quote',
    theme: 'muted',
    durationMinutes: 1.5,
    kicker: 'Tổng kết Chương 1 · Dẫn nhập phân tích sâu',
    title: 'Đằng sau bức tranh tăng trưởng ấn tượng là 4 câu hỏi trọng tâm',
    quote: {
      statement:
        'FPT là doanh nghiệp tăng trưởng ổn định, có lãi cao và tạo dòng tiền kinh doanh dương liên tục — song chất lượng tăng trưởng năm 2025 đòi hỏi bóc tách kỹ 4 điểm nghẽn cốt lõi.',
      attribution: 'Nhận định tổng hợp Chương 1 · Báo cáo Nhóm 5',
      pillars: [
        {
          title: '1. Biên lợi nhuận gộp thu hẹp',
          detail: 'Lợi nhuận gộp tăng 17,4%/năm, chậm hơn doanh thu (18,4%/năm). Đâu là nguyên nhân và động lực bù đắp cho LNST?',
          accent: 'orange',
        },
        {
          title: '2. Tiền gửi lớn song hành vay ngắn hạn',
          detail: 'Quy mô tiền & ĐTTC ngắn hạn rất lớn nhưng vẫn duy trì dư nợ vay ngắn hạn 19,17 nghìn tỷ đồng.',
          accent: 'blue',
        },
        {
          title: '3. Thu hồi công nợ & Đầu tư dài hạn',
          detail: 'Phải thu tăng nhanh hơn doanh thu và chi đầu tư hạ tầng AI, trung tâm dữ liệu tăng vọt +55,6% năm 2025.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Chốt lại Chương 1 bằng 3 trụ cột câu hỏi sẽ được trả lời lần lượt trong Chương 2, 3, 4 và 5.',
      'Chuyển nhịp sang Chương 2: Phân tích theo phương pháp tỷ trọng (dọc) và xu hướng (ngang).',
    ],
  },

  // SLIDE 11: CHAPTER 2 DIVIDER (DARK)
  {
    id: 11,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'section-divider',
    theme: 'dark',
    durationMinutes: 1,
    kicker: 'Chương 02 · Câu 2 trong Báo cáo',
    title: 'Phân tích BCTC theo Phương pháp Tỷ trọng và Xu hướng',
    subtitle: 'Bóc tách cơ cấu tài sản, nguồn vốn, chi phí trên 100 đồng doanh thu và sự phân kỳ dòng tiền năm 2025.',
    sectionMeta: {
      chapterIndex: '02',
      estimatedMinutes: 18,
      topics: [
        'Phân tích dọc BCĐKT, KQKD và Lưu chuyển tiền tệ',
        'Phân tích ngang biến động qua 2 giai đoạn 2022 và 2023–2025',
        'Chỉ số xu hướng định gốc (2021 = 100) & Khả năng tự tài trợ',
        'Mini-Quiz tương tác #1 tại mốc phút 30',
      ],
    },
    speakerNotes: [
      'Giới thiệu phương pháp của Chương 2: Phân tích dọc lấy mẫu số là Tổng tài sản (BCĐKT) và Doanh thu thuần (KQKD & LCTT).',
      'Phân tích ngang gồm chênh lệch tuyệt đối, tốc độ liên hoàn và chỉ số định gốc năm 2021 = 100.',
    ],
  },

  // SLIDE 12: VERTICAL ANALYSIS - ASSET STRUCTURE
  {
    id: 12,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'data-chart',
    theme: 'light',
    durationMinutes: 2,
    kicker: '2.1.1 Phân tích dọc Bảng cân đối kế toán · Bảng 2.1',
    title: 'Cơ cấu Tài sản: Tài sản ngắn hạn áp đảo 65,96% năm 2025',
    subtitle: 'Tiền và đầu tư tài chính ngắn hạn cộng lại chiếm tới 45,56% tổng tài sản, tương đương 96,7% nợ ngắn hạn.',
    chart: {
      config: {
        kind: 'stacked-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: '% Tổng tài sản',
        decimals: 2,
        series: [
          {
            name: 'Tiền & ĐTTC ngắn hạn',
            color: '#0066B3',
            values: [48.70, 37.73, 40.44, 43.20, 45.56],
            unit: '%',
          },
          {
            name: 'Phải thu NH & TSNH khác',
            color: '#F37021',
            values: [16.71, 22.17, 20.44, 20.05, 20.41],
            unit: '%',
          },
          {
            name: 'Tài sản cố định',
            color: '#0DB14B',
            values: [19.37, 23.30, 22.63, 20.58, 19.61],
            unit: '%',
          },
          {
            name: 'Tài sản dài hạn khác',
            color: '#64748B',
            values: [15.23, 16.81, 16.48, 16.18, 14.43],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 2.1 — Tiền & TĐT: 10,09%→11,94% · ĐTTC NH: 38,61%→25,26%(2022)→33,62% · TS dở dang DH: 2,40%→3,56%(2024)→1,82% · ĐTTC DH: 5,38%.',
      },
      insights: [
        {
          label: 'ĐTTC ngắn hạn 2025',
          value: '33,62% TS',
          text: 'Năm 2022 giảm −13,35 đ.% về đáy 25,26%, sau đó tăng mạnh trở lại đạt 29.631 tỷ đồng (chủ yếu tiền gửi kỳ hạn).',
          accent: 'blue',
        },
        {
          label: 'Phải thu ngắn hạn 2025',
          value: '16,34% TS',
          text: 'Tăng liên tục từ 12,82% (2021) lên 16,34% (14.402 tỷ đồng), tạo áp lực vốn lưu động và thu hồi công nợ.',
          accent: 'orange',
        },
        {
          label: 'Cơ cấu TSDH & Tồn kho',
          value: '34,04% & 2,49%',
          text: 'TSCĐ chiếm 19,61% (17.289 tỷ); Tồn kho chỉ 2,49% (đỉnh 3,81% năm 2022) đặc trưng doanh nghiệp dịch vụ CNTT.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Chỉ rõ bước dịch chuyển năm 2022: ĐTTC ngắn hạn giảm 13,35 điểm % tổng tài sản trong khi tiền mặt tăng +2,38 đ.% và phải thu ngắn hạn tăng +3,64 đ.%.',
      'Nhấn mạnh lưu ý quản trị trang 8 PDF: dù tiền và ĐTTC ngắn hạn đạt 45,56% tổng TS (bằng 96,7% nợ ngắn hạn), khả năng chuyển thành tiền vẫn phụ thuộc kỳ hạn đáo hạn.',
    ],
  },

  // SLIDE 13: VERTICAL ANALYSIS - CAPITAL STRUCTURE
  {
    id: 13,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '2.1.1 Phân tích dọc Nguồn vốn · Bảng 2.1',
    title: 'Cơ cấu Nguồn vốn: Tỷ trọng Nợ giảm mạnh và ổn định quanh 50%',
    subtitle: 'Từ mức đòn bẩy 60,11% năm 2021, FPT hạ tỷ trọng nợ xuống ~50,37% và duy trì vốn lưu động ròng dương vững chắc.',
    chart: {
      config: {
        kind: 'stacked-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: '% Tổng nguồn vốn',
        decimals: 2,
        series: [
          {
            name: 'Vốn chủ sở hữu',
            color: '#0DB14B',
            values: [39.89, 49.09, 49.65, 49.62, 49.63],
            unit: '%',
          },
          {
            name: 'Nợ dài hạn',
            color: '#0066B3',
            values: [4.69, 3.43, 1.16, 1.99, 3.26],
            unit: '%',
          },
          {
            name: 'Nợ ngắn hạn',
            color: '#F37021',
            values: [55.42, 47.48, 49.19, 48.38, 47.11],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 2.1 — Tỷ trọng trong tổng nguồn vốn (%) giai đoạn 2021–2025.',
      },
      insights: [
        {
          label: 'Bước ngoặt giảm đòn bẩy',
          value: '-9,74 đ.%',
          text: 'Tỷ trọng nợ giảm từ 60,11% (2021) xuống 50,91% (2022) và giữ rất ổn định quanh 50,37%.',
          accent: 'green',
        },
        {
          label: 'Chênh lệch TSNH vs Nợ NH',
          value: '+18,85 đ.%',
          text: 'Cuối 2025, Nợ NH chiếm 47,11% nguồn vốn, thấp hơn nhiều so với TSNH (65,96%) → VLĐ ròng dương.',
          accent: 'blue',
        },
        {
          label: 'Nợ dài hạn tăng nhẹ lại',
          value: '3,26% NV',
          text: 'Tăng từ đáy 1,16% (2023) lên 3,26% (2025) giúp giảm bớt mức tập trung quá cao ở kỳ hạn ngắn.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'So sánh trực quan cột 2021 và 4 năm còn lại: VCSH nhảy vọt từ 39,89% lên gần 50% nhờ lợi nhuận giữ lại lớn.',
      'Nhấn mạnh nguyên tắc cân bằng tài chính: TSNH (65,96%) lớn hơn Nợ NH (47,11%) tới 18,85 điểm phần trăm.',
    ],
  },

  // SLIDE 14: VERTICAL ANALYSIS - PROFIT MARGINS (CHART 2.1)
  {
    id: 14,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'data-chart',
    theme: 'light',
    durationMinutes: 2,
    kicker: '2.1.2 Biểu đồ 2.1 · Báo cáo Kết quả Kinh doanh',
    title: 'Nghịch lý Biên lợi nhuận: Biên gộp giảm 3 năm, Biên LNST lập đỉnh 16,02%',
    subtitle: 'Trên 100 đồng doanh thu năm 2025, giá vốn tiêu tốn thêm 2,09 đồng so với 2022 nhưng lợi nhuận ròng lại tăng +1,27 đồng.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: '% Doanh thu thuần',
        decimals: 2,
        series: [
          {
            name: 'Biên lợi nhuận gộp',
            color: '#0066B3',
            values: [38.23, 39.01, 38.62, 37.71, 36.92],
            unit: '%',
          },
          {
            name: 'Biên LN thuần HĐKD',
            color: '#0DB14B',
            values: [17.47, 17.24, 17.32, 17.54, 18.47],
            unit: '%',
          },
          {
            name: 'Biên LNST (ROS)',
            color: '#F37021',
            values: [15.00, 14.75, 14.80, 15.00, 16.02],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 2.2 & Biểu đồ 2.1 — Chi phí và lợi nhuận trên 100 đồng doanh thu thuần (%).',
      },
      insights: [
        {
          label: 'Biên gộp giảm liên tiếp',
          value: '39,01% → 36,92%',
          text: 'Giá vốn tăng từ 60,99% (2022) lên 63,08% (2025), tạo áp lực lên biên cốt lõi.',
          accent: 'blue',
        },
        {
          label: 'Biên LNST đạt kỷ lục',
          value: '16,02%',
          text: 'Cải thiện rõ rệt +1,02 điểm % so với năm 2024 nhờ tiết giảm CPQL và thu nhập tài chính ròng.',
          accent: 'orange',
        },
        {
          label: 'Hàm ý phân tích',
          value: 'Đọc sâu cấu trúc',
          text: 'Không thể quy toàn bộ cải thiện ROS cho hoạt động bán hàng mà phải tách riêng thu nhập tài chính.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Đây là một trong những phát hiện sắc bén nhất của bài báo cáo: đường biên gộp dốc xuống 3 năm liền nhưng đường biên LNST lại vồng lên mạnh năm 2025.',
      'Slide tiếp theo sẽ bóc tách 3 khoản mục trung gian giải thích cho nghịch lý này.',
    ],
  },

  // SLIDE 15: COST STRUCTURE ON 100 VND REVENUE
  {
    id: 15,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'comparison-grid',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '2.1.2 Bảng 2.2 · Giải mã chi phí trên 100 đồng doanh thu',
    title: 'Bóc tách Chi phí Vận hành & Đệm Thu nhập Tài chính năm 2025',
    subtitle: 'Chi phí bán hàng và chi phí quản lý biến động trái chiều — nếu gộp chung sẽ che khuất áp lực bán hàng cuối kỳ.',
    comparison: {
      columns: [
        {
          heading: 'Áp lực tăng chi phí cốt lõi',
          subheading: 'Tỷ trọng trên 100đ doanh thu (%)',
          accent: 'orange',
          rows: [
            { label: 'Giá vốn hàng bán', value: '63,08%', note: 'Tăng từ 60,99% (2022) → +2,09 đ.%' },
            { label: 'Chi phí bán hàng', value: '10,79%', note: 'Tăng vọt từ 9,73% (2024) → +1,06 đ.%' },
            { label: 'Chi phí lãi vay', value: '1,15%', note: 'Tăng lại từ 0,88% (2024) do dư nợ tăng' },
            { label: 'Biên LN cốt lõi (sau BH & QL)', value: '15,67%', note: 'Giảm từ 16,72% năm 2024 (−1,05 đ.%)' },
          ],
        },
        {
          heading: 'Lực đỡ kéo Biên LNST lên 16,02%',
          subheading: 'Tỷ trọng trên 100đ doanh thu (%)',
          accent: 'green',
          rows: [
            { label: 'Chi phí quản lý doanh nghiệp', value: '10,47%', note: 'Giảm sâu từ 13,28% (2022) → tiết kiệm 2,81 đ.%' },
            { label: 'Doanh thu tài chính', value: '4,25%', note: 'Tăng mạnh từ 3,08% năm 2024' },
            { label: 'Chi phí tài chính', value: '2,38%', note: 'Giảm từ 2,88% (2024) → Chênh lệch ròng +1,87 đ.%' },
            { label: 'Lãi từ liên doanh, liên kết', value: '0,94%', note: 'Phục hồi từ 0,08% (2023) & 0,62% (2024)' },
          ],
        },
      ],
      keyTakeaway:
        'Chênh lệch thu–chi tài chính nhảy vọt từ +0,20 đ.% (2024) lên +1,87 đ.% (2025) cùng kỷ luật chi phí quản lý là chìa khóa kéo biên LN thuần lên 18,47%.',
    },
    speakerNotes: [
      'Nhấn mạnh kỹ năng đọc BCTC quản trị: không bao giờ cộng gộp CPBH và CPQL thành SG&A chung vì sẽ bỏ lỡ tín hiệu CPBH tăng +23,7% năm 2025.',
      'So sánh con số chênh lệch thu–chi tài chính: 0,20 điểm % năm 2024 so với 1,87 điểm % năm 2025.',
    ],
  },

  // SLIDE 16: VERTICAL CASH FLOW & EARNINGS QUALITY
  {
    id: 16,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'data-chart',
    theme: 'light',
    durationMinutes: 2,
    kicker: '2.1.3 Bảng 2.3 & 2.4 · Lưu chuyển tiền tệ trên 100đ doanh thu',
    title: 'Mức chuyển Lợi nhuận thành Tiền giảm về 90,24% năm 2025',
    subtitle: 'Năm 2025, 100 đồng doanh thu tạo 16,02 đồng LNST nhưng chỉ thu về 14,46 đồng dòng tiền kinh doanh (CFO).',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: '%',
        decimals: 2,
        series: [
          {
            name: 'Tiền kinh doanh / LNST (%)',
            color: '#0066B3',
            values: [109.17, 77.85, 122.20, 124.15, 90.24],
            unit: '%',
          },
          {
            name: 'CFO / Doanh thu (%)',
            color: '#0DB14B',
            values: [16.38, 11.48, 18.09, 18.62, 14.46],
            unit: '%',
          },
          {
            name: 'LNST / Doanh thu (%)',
            color: '#F37021',
            values: [15.00, 14.75, 14.80, 15.00, 16.02],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 2.3 & 2.4 — Năm 2025: Biến động phải thu −4,10% (−2.875 tỷ); Thuế TNDN đã nộp −3,19% (−2.238 tỷ); Chi ĐT TSDH −7,27% (−5.098 tỷ).',
      },
      insights: [
        {
          label: 'Cú rơi CFO/LNST 2025',
          value: '124,2% → 90,2%',
          text: 'Mỗi 100đ LNST năm 2024 tạo 124,15đ tiền kinh doanh, nhưng năm 2025 giảm còn 90,24đ.',
          accent: 'blue',
        },
        {
          label: 'Hút tiền bởi Phải thu & Thuế',
          value: '-7,29 đ / 100đ DT',
          text: 'Phải thu hút −2.874,8 tỷ (−4,10%) và Thuế TNDN thực nộp −2.238,1 tỷ (−3,19%), mức cao nhất 5 năm.',
          accent: 'orange',
        },
        {
          label: 'Cân bằng dòng tiền 2022 vs 2025',
          value: '+1,87 đ thuần',
          text: 'Năm 2022 thu hồi công cụ nợ vượt chi +7.674 tỷ bù trả nợ vay; năm 2025 CFO (+14,46) thiếu 2,12đ so với CFI (−16,58) nên bù bằng CFF (+4,00).',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Giải thích rõ cơ chế năm 2022 (trang 10 PDF): dòng tiền đầu tư dương (+13,08%) nhờ thu hồi cho vay & bán lại công cụ nợ vượt chi 7.674.080 triệu đồng, bù đắp cho dòng tiền tài chính chi trả nợ (−22,21%).',
      'Năm 2025 ngược lại: mỗi 100đ doanh thu tạo 14,46đ CFO trong khi đầu tư dùng ròng 16,58đ; phần thiếu 2,12đ được bù bằng +4,00đ thu ròng tài chính, tạo +1,87đ tiền thuần trước tỷ giá.',
    ],
  },

  // SLIDE 17: HORIZONTAL ANALYSIS TIMELINE (2021-2025)
  {
    id: 17,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'process-timeline',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '2.2.1 & 2.2.2 Phân tích ngang · Bảng 2.5 – 2.9',
    title: 'Biến động Ngang 2022–2025: Hai bước chuyển lớn của Bảng Cân đối',
    subtitle: 'Từ giai đoạn thu hẹp đòn bẩy năm 2022 sang chu kỳ tăng tốc quy mô tài sản (+22,42%) năm 2025.',
    timeline: {
      steps: [
        {
          marker: '22 / 21',
          title: 'Thu hẹp nợ & ĐTTC NH',
          subtitle: 'Tổng TS −2.048 tỷ (−3,81%); ĐTTC NH −7.683 tỷ (−37,06%); Nợ −5.986 tỷ. Doanh thu +23,42% (+8.352 tỷ), LN gộp +25,93%.',
          metric: 'DT +23,4%',
          accent: 'blue',
        },
        {
          marker: '23 / 22',
          title: 'Phục hồi tài sản & CFO',
          subtitle: 'Tổng TS +8.632 tỷ (+16,71%); TSCĐ đạt 13.643 tỷ; Tồn kho giảm −18,94% giải phóng tiền; CFO bật tăng +4.463 tỷ đồng.',
          metric: 'CFO +4.463 tỷ',
          accent: 'green',
        },
        {
          marker: '24 / 23',
          title: 'Đỉnh tăng doanh thu & tiền',
          subtitle: 'Doanh thu tăng kỷ lục +10.231 tỷ (+19,44%); CFO đạt đỉnh 11.704 tỷ; TS dở dang dài hạn tăng 1.315→2.560 tỷ đồng.',
          metric: 'DT +10.231 tỷ',
          accent: 'blue',
        },
        {
          marker: '25 / 24',
          title: 'Tài sản +16.142 tỷ, Phân kỳ tiền',
          subtitle: 'ĐTTC NH (+7.846 tỷ) & Phải thu (+3.020 tỷ, +26,54%) chiếm 67,3% tăng TS. DT +11,56%, CPBH +23,65%, DTTC +53,80%, CFO −1.568 tỷ.',
          metric: 'TS +22,4%',
          accent: 'orange',
        },
      ],
      footerNote:
        'Bảng 2.7 (2021→2025): LNST chưa phân phối tăng 7.000→14.302 tỷ (+3.272 tỷ riêng 2025); Lợi ích CĐKKS tăng 3.477→7.265 tỷ; Vay ngắn hạn tăng +4.723 tỷ năm 2025.',
    },
    speakerNotes: [
      'Đi qua từng cột mốc biến động ngang từ Bảng 2.5 đến Bảng 2.11: năm 2024 tăng doanh thu tuyệt đối lớn nhất (+10.230,9 tỷ), năm 2025 doanh thu chậm lại (+11,56%) nhưng LNST vẫn tăng +19,15% nhờ DTTC (+1.041,4 tỷ) và CPTC giảm (−139,5 tỷ).',
      'Chú ý con số 2025: Phải thu ngắn hạn tăng +26,54%, gấp hơn 2,2 lần tốc độ tăng doanh thu (+11,56%); cần phân biệt phải thu khách hàng với phải thu khác.',
    ],
  },

  // SLIDE 18: AUDIENCE QUIZ #1 (~MINUTE 31)
  {
    id: 18,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'audience-quiz',
    theme: 'light',
    durationMinutes: 2,
    kicker: 'Tương tác khán giả #1 · Mốc phút 30',
    title: 'Câu hỏi thảo luận nhanh: Giải mã sự phân kỳ Lợi nhuận – Dòng tiền 2025',
    subtitle: 'Chọn một đáp án bên dưới để kiểm chứng nhận định tài chính và xem kết quả phân tích trực quan.',
    quiz: {
      prompt:
        'Năm 2025, LNST của FPT tăng mạnh +19,15% (thêm 1.805 tỷ), nhưng Dòng tiền kinh doanh (CFO) lại GIẢM 1.568 tỷ đồng. Hai nguyên nhân trực tiếp lớn nhất trên báo cáo LCTT là gì?',
      context: 'Gợi ý: Đối chiếu Bảng 2.10 & Bảng 2.11 (Chênh lệch dòng tiền 2025 so với 2024).',
      options: [
        {
          id: 'a',
          label: 'A. Hàng tồn kho tồn đọng tăng đột biến và chi trả cổ tức tiền mặt cao',
          detail: 'Tập trung vào tồn kho và hoạt động tài chính.',
          isCorrect: false,
          simulatedVotes: 16,
        },
        {
          id: 'b',
          label: 'B. Thuế TNDN thực nộp tăng (+1.028 tỷ) và Biến động phải thu hút thêm tiền (+961 tỷ)',
          detail: 'Phản ánh trực tiếp áp lực thuế thực chi và vốn lưu động bị giữ lại ở công nợ.',
          isCorrect: true,
          simulatedVotes: 64,
        },
        {
          id: 'c',
          label: 'C. Chi đầu tư TSCĐ tăng 55,6% và trả gốc vay ngân hàng lớn',
          detail: 'Thuộc dòng tiền đầu tư (CFI) và dòng tiền tài chính (CFF).',
          isCorrect: false,
          simulatedVotes: 14,
        },
        {
          id: 'd',
          label: 'D. Doanh thu khối Công nghệ sụt giảm nghiêm trọng',
          detail: 'Trái ngược với mức tăng trưởng doanh thu +11,56% năm 2025.',
          isCorrect: false,
          simulatedVotes: 6,
        },
      ],
      explanation:
        'Đáp án đúng là B! Theo Bảng 2.11, so với 2024, riêng Thuế TNDN đã nộp làm tăng chi tiền 1.028.148 triệu đồng (lên 2.238 tỷ) và Biến động phải thu hút thêm 961.159 triệu đồng vào vốn lưu động (âm 2.875 tỷ). Lưu ý: cổ tức và chi đầu tư TSCĐ không nằm trong dòng tiền kinh doanh CFO.',
    },
    speakerNotes: [
      'Dừng 60–90 giây mời 2–3 bạn trong lớp chọn đáp án trước khi bấm kiểm tra trên màn hình.',
      'Nhấn mạnh bẫy hay nhầm của sinh viên tài chính: đáp án C (Capex & trả nợ gốc) nằm ở CFI và CFF, không làm giảm CFO.',
    ],
  },

  // SLIDE 19: BASE-INDEX TREND (2021 = 100)
  {
    id: 19,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 1.5,
    kicker: '2.2.4 Bảng 2.12 · Chỉ số xu hướng định gốc (2021 = 100)',
    title: 'Xu hướng Định gốc: Phải thu & LNST tăng vượt ngưỡng 200 điểm',
    subtitle: 'Trên cùng nền 2021 = 100, LNST đạt 210,0 và Phải thu NH đạt 209,3 — bỏ xa tốc độ tăng dòng tiền kinh doanh (173,6).',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Chỉ số (2021 = 100)',
        decimals: 1,
        series: [
          {
            name: 'Lợi nhuận sau thuế',
            color: '#F37021',
            values: [100.0, 121.3, 145.6, 176.2, 210.0],
            unit: 'điểm',
          },
          {
            name: 'Phải thu ngắn hạn',
            color: '#DC2626',
            values: [100.0, 123.5, 140.6, 165.4, 209.3],
            unit: 'điểm',
          },
          {
            name: 'Doanh thu thuần',
            color: '#0066B3',
            values: [100.0, 123.4, 147.6, 176.3, 196.6],
            unit: 'điểm',
          },
          {
            name: 'Tiền thuần kinh doanh',
            color: '#0DB14B',
            values: [100.0, 86.5, 163.0, 200.4, 173.6],
            unit: 'điểm',
          },
        ],
        footnote: 'Nguồn: Bảng 2.12 — Chỉ số xu hướng định gốc (2021 = 100). VCSH đạt 204,3; Nợ phải trả chỉ 137,5.',
      },
      insights: [
        {
          label: 'LNST vs Doanh thu',
          value: '210,0 vs 196,6',
          text: 'Hiệu quả tạo lợi nhuận trên mỗi đồng doanh thu cải thiện rõ sau 4 năm.',
          accent: 'orange',
        },
        {
          label: 'Phải thu ngắn hạn tăng >2x',
          value: '209,3 điểm',
          text: 'Tăng từ 6.882 tỷ lên 14.402 tỷ — vượt tốc độ doanh thu và kéo lùi chỉ số dòng tiền.',
          accent: 'blue',
        },
        {
          label: 'Khoảng cách LNST – CFO',
          value: '36,4 điểm',
          text: 'Năm 2024 CFO (200,4) vượt LNST (176,2), nhưng đảo chiều mạnh năm 2025 (173,6 vs 210,0).',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Chỉ vào điểm giao cắt năm 2024–2025 giữa đường xanh lá (CFO) và đường cam (LNST): đây là bức tranh trực quan nhất về sự phân kỳ lợi nhuận – tiền.',
      'Nhấn mạnh đường đỏ (Phải thu ngắn hạn) bám sát mốc 209,3 điểm.',
    ],
  },

  // SLIDE 20: SELF-FINANCING CAPACITY AFTER CAPEX & DIVIDENDS
  {
    id: 20,
    chapterNumber: 2,
    chapterTitle: 'Phân tích tỷ trọng & xu hướng',
    layout: 'data-chart',
    theme: 'light',
    durationMinutes: 1.5,
    kicker: '2.2.4 & 2.3 Bảng 2.13 · Khả năng tự tài trợ & Kết luận Chương 2',
    title: 'Tiền còn lại sau Đầu tư & Cổ tức thu hẹp mạnh còn 464 tỷ năm 2025',
    subtitle: 'CFO (10.136 tỷ) vẫn đủ trang trải Capex (5.098 tỷ) và Cổ tức (4.574 tỷ), nhưng biên đệm an toàn giảm 91% so với 2024.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Tỷ đồng',
        decimals: 0,
        series: [
          {
            name: 'Tiền KD sau Capex (FCF)',
            color: '#0066B3',
            values: [2929, 1839, 5539, 8428, 5038],
            unit: 'tỷ đ',
          },
          {
            name: 'Cổ tức, LN đã trả',
            color: '#F37021',
            values: [2254, 2222, 2931, 3292, 4574],
            unit: 'tỷ đ',
          },
          {
            name: 'Tiền còn lại sau 2 khoản chi',
            color: '#0DB14B',
            values: [675, -384, 2608, 5137, 464],
            unit: 'tỷ đ',
          },
        ],
        footnote: 'Nguồn: Bảng 2.13 — Dòng tiền kinh doanh sau đầu tư TSCĐ và phân phối (quy đổi tỷ đồng).',
      },
      insights: [
        {
          label: 'Biên đệm năm 2024 → 2025',
          value: '5.137 → 464 tỷ',
          text: 'Dư địa tiền mặt còn lại sau Capex và cổ tức sụt giảm mạnh do cả hai khoản chi cùng tăng.',
          accent: 'green',
        },
        {
          label: 'Tính cả đầu tư tài chính',
          value: '−1.489 tỷ đ',
          text: 'Khi tính thêm mua bán công cụ nợ & giao dịch đầu tư khác, tổng CFO + CFI chuyển sang âm.',
          accent: 'orange',
        },
        {
          label: 'Kết luận Chương 2',
          value: '3 chỉ báo cần soi',
          text: 'Cần theo sát bảng tuổi nợ, lịch thu tiền và kỳ hạn tiền gửi trong các kỳ tiếp theo.',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Tổng kết Chương 2 bằng Bảng 2.13: năm 2022 từng âm nhẹ (−384 tỷ), năm 2024 rất dồi dào (+5.137 tỷ), nhưng năm 2025 chỉ còn lại 464 tỷ.',
      'Chuyển sang Chương 3 để đo lường chuẩn hóa 6 nhóm chỉ tiêu năng lực tài chính doanh nghiệp.',
    ],
  },
];
