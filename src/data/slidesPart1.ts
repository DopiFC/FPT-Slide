import type { SlideData } from '../types/presentation';

export const slidesPart1: SlideData[] = [
  // SLIDE 1: COVER (DARK)
  {
    id: 1,
    chapterNumber: 0,
    chapterTitle: 'Mở đầu',
    layout: 'cover',
    theme: 'dark',
    kicker: 'TRƯỜNG ĐẠI HỌC VĂN LANG · BÀI TẬP NHÓM · HỌC PHẦN 261_81FINA7053_01',
    title: 'Phân tích Báo cáo Tài chính Công ty Cổ phần FPT',
    subtitle: 'Giai đoạn 2021–2025 & Cập nhật Kết quả 10 tháng năm 2026 (HOSE: FPT)',
    coverMeta: {
      university: 'Trường Đại học Văn Lang',
      course: 'Kế toán và tài chính cho nhà quản lý',
      courseCode: '261_81FINA7053_01',
      instructor: 'TS. Lê Phan Thanh Hòa',
      group: 'Nhóm 5 (8 thành viên)',
      date: 'TP. Hồ Chí Minh, 14/12/2026',
      ticker: 'HOSE: FPT',
    },
    speakerNotes: [
      'Kính chào TS. Lê Phan Thanh Hòa và các anh chị học viên đến với bài trình bày Phân tích Báo cáo Tài chính Công ty Cổ phần FPT (HOSE: FPT) của Nhóm 5.',
      'Báo cáo sử dụng BCTC hợp nhất giai đoạn 2021–2025 làm nền tảng, chuẩn hóa thống nhất theo đơn vị triệu đồng và cập nhật thay đổi kế toán quan trọng năm 2026.',
      'Bố cục gồm 5 câu phân tích cốt lõi, đi từ tổng hợp số liệu, tỷ trọng và xu hướng, năng lực tài chính, vị thế cạnh tranh đến quản trị rủi ro và kết luận.',
    ],
  },

  // SLIDE 2: TEAM ROSTER & STRUCTURE (LIGHT)
  {
    id: 2,
    chapterNumber: 0,
    chapterTitle: 'Mở đầu',
    layout: 'process-timeline',
    theme: 'light',
    kicker: 'Danh sách Nhóm 5 & Mục lục Báo cáo',
    title: 'Cấu trúc 5 Câu Phân tích Tài chính & Thành viên Thực hiện',
    subtitle: 'Trình tự phân tích toàn diện sức khỏe tài chính, lợi thế cạnh tranh và quản trị rủi ro của Tập đoàn FPT giai đoạn 2021–2025.',
    timeline: {
      steps: [
        {
          marker: 'Câu 1',
          title: 'Tổng hợp thông tin BCTC',
          subtitle: 'Giới thiệu doanh nghiệp, quy ước số liệu & Bảng 1.1 các chỉ tiêu chủ yếu 2021–2025',
          metric: 'Nền tảng & Quy mô',
          accent: 'blue',
        },
        {
          marker: 'Câu 2',
          title: 'Tỷ trọng & Xu hướng',
          subtitle: 'Phân tích dọc, phân tích ngang, chỉ số định gốc (2021=100) & tự tài trợ',
          metric: 'Cơ cấu & Xu hướng',
          accent: 'orange',
        },
        {
          marker: 'Câu 3',
          title: 'Năng lực Tài chính',
          subtitle: 'Thanh khoản, cơ cấu vốn, vòng quay, sinh lời, chất lượng dòng tiền & DuPont',
          metric: '6 Nhóm Chỉ tiêu',
          accent: 'green',
        },
        {
          marker: 'Câu 4',
          title: 'Ngành, Cạnh tranh & 2026',
          subtitle: 'Lợi thế 3 khối, đối thủ, Porter 5 Forces, cầu nối LNTT & cập nhật 10T/2026',
          metric: 'Ngành & Cập nhật 2026',
          accent: 'blue',
        },
        {
          marker: 'Câu 5',
          title: 'Rủi ro, Giải pháp & Kết luận',
          subtitle: '5 nhóm rủi ro, kiểm tra độ nhạy 2025, mục tiêu đo lường & 3 tuyến phòng thủ',
          metric: 'Rủi ro & Hành động',
          accent: 'orange',
        },
      ],
      teamList: [
        { name: 'Đặng Anh Thư (C)', mssv: '2683401010082', role: 'Lên kế hoạch, triển khai nhiệm vụ nhóm' },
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
      'Giới thiệu 8 thành viên Nhóm 5 dưới sự điều phối của nhóm trưởng Đặng Anh Thư (MSSV: 2683401010082).',
      'Toàn bộ bài trình bày tuân thủ đúng cấu trúc 5 Câu, Kết luận và 17 Tài liệu tham khảo trong báo cáo gốc.',
    ],
  },

  // SLIDE 3: CHAPTER 1 DIVIDER (DARK)
  {
    id: 3,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin Báo cáo Tài chính',
    layout: 'section-divider',
    theme: 'dark',
    kicker: 'Câu 1 · Nền tảng Dữ liệu & Quy mô Tập đoàn',
    title: 'Tổng hợp Thông tin Báo cáo Tài chính FPT',
    subtitle: 'Khái quát mô hình kinh doanh 3 khối, nguồn số liệu chuẩn hóa và bức tranh tài chính hợp nhất giai đoạn 2021–2025.',
    sectionMeta: {
      chapterIndex: '01',
      sectionBadge: '3 phần nội dung · Bảng 1.1 & Biểu đồ 1.1',
      topics: [
        'Giới thiệu Công ty Cổ phần FPT và mô hình hệ sinh thái 3 khối kinh doanh',
        'Nguồn dữ liệu BCTC hợp nhất 2021–2025 và quy ước tính toán thống nhất',
        'Tổng hợp quy mô tài sản, kết quả kinh doanh và dòng tiền chủ yếu (Bảng 1.1)',
        'Nhận diện 4 điểm nhấn tài chính trọng tâm cần đào sâu ở các chương tiếp theo',
      ],
    },
    speakerNotes: [
      'Câu 1 đặt nền tảng dữ liệu cho toàn bài phân tích từ BCTC hợp nhất 2021–2025 của FPT.',
      'Nhấn mạnh sự thống nhất đơn vị tính triệu đồng và tốc độ tăng trưởng kép CAGR 4 năm.',
    ],
  },

  // SLIDE 4: 1.1 GIỚI THIỆU DOANH NGHIỆP (LIGHT)
  {
    id: 4,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin Báo cáo Tài chính',
    layout: 'split-image',
    theme: 'light',
    kicker: 'Giới thiệu doanh nghiệp · HOSE: FPT',
    title: 'Công ty Cổ phần FPT: Quy mô Hợp nhất & Dấu ấn Toàn cầu',
    subtitle: 'Thành lập ngày 13/09/1988, niêm yết trên HOSE ngày 13/12/2006 với mã FPT; doanh thu hợp nhất năm 2025 đạt 70.112.825 triệu đồng.',
    splitMedia: {
      imageKey: 'campus',
      imageCaption: 'Tổ hợp văn phòng công nghệ Tập đoàn FPT — Động lực tăng trưởng toàn cầu',
      imagePosition: 'right',
      bullets: [
        {
          heading: 'Lịch sử hình thành & niêm yết',
          text: 'Công ty Cổ phần FPT thành lập ngày 13/9/1988 và niêm yết cổ phiếu trên Sở Giao dịch Chứng khoán TP. Hồ Chí Minh (HOSE) từ ngày 13/12/2006 với mã FPT.',
        },
        {
          heading: 'Cơ cấu doanh thu năm 2025',
          text: 'Doanh thu hợp nhất đạt 70.112.825 triệu đồng: Khối Công nghệ chiếm 63,4%, Khối Viễn thông 27,8%, Khối Giáo dục, Đầu tư và Khác 8,8% (FPT, 2026).',
        },
        {
          heading: 'Động lực dịch vụ CNTT nước ngoài',
          text: 'Riêng doanh thu dịch vụ CNTT cho thị trường nước ngoài đạt 35.382.000 triệu đồng năm 2025, tương đương khoảng một nửa (50,5%) doanh thu hợp nhất.',
        },
      ],
      callout: {
        label: 'Doanh thu hợp nhất 2025 (HOSE: FPT)',
        value: '70.112.825 triệu đồng',
        accent: 'orange',
      },
    },
    speakerNotes: [
      'FPT là tập đoàn công nghệ niêm yết lâu năm tại HOSE với hơn nửa doanh thu đến từ xuất khẩu dịch vụ CNTT nước ngoài.',
      'Ba khối kinh doanh bổ trợ nhau giữa tăng trưởng toàn cầu (Công nghệ), dòng tiền định kỳ (Viễn thông) và cung ứng nhân lực (Giáo dục).',
    ],
  },

  // SLIDE 5: 1.1 CẤU TRÚC 3 KHỐI KINH DOANH (MUTED)
  {
    id: 5,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin Báo cáo Tài chính',
    layout: 'interactive-tabs',
    theme: 'muted',
    kicker: 'Mô hình tổ chức hoạt động của Tập đoàn FPT',
    title: 'Ba Khối Kinh doanh Trụ cột Tạo nên Hệ sinh thái FPT',
    subtitle: 'Bấm chuyển từng khối để xem đơn vị thành viên trực thuộc, lĩnh vực hoạt động và đóng góp doanh thu năm 2025.',
    tabs: [
      {
        id: 'tech',
        label: 'Khối Công nghệ (63,4%)',
        metricLabel: 'Tỷ trọng Doanh thu 2025',
        metricValue: '63,4% · 44.475.000 triệu đồng',
        summary: 'Động lực quy mô lớn nhất toàn tập đoàn, dẫn dắt bởi xuất khẩu phần mềm, chuyển đổi số, điện toán đám mây và AI.',
        bullets: [
          'FPT Software: Cung cấp dịch vụ CNTT cho thị trường nước ngoài, đạt 35.382.000 triệu đồng doanh thu năm 2025 (~50,5% tổng doanh thu tập đoàn).',
          'FPT IS: Tích hợp hệ thống và triển khai giải pháp chuyển đổi số cho doanh nghiệp và khu vực công trong nước.',
          'FPT Smart Cloud: Phát triển hạ tầng điện toán đám mây và trí tuệ nhân tạo (AI), nền tảng cho chiến lược AI Factory.',
        ],
        accent: 'blue',
        imageKey: 'digitalTransform',
      },
      {
        id: 'telecom',
        label: 'Khối Viễn thông (27,8%)',
        metricLabel: 'Tỷ trọng Doanh thu 2025',
        metricValue: '27,8% · 19.507.000 triệu đồng',
        summary: 'Nguồn tạo dòng tiền thuê bao định kỳ và biên lợi nhuận cao ổn định cho toàn tập đoàn.',
        bullets: [
          'FPT Telecom: Cung cấp dịch vụ Internet băng rộng cố định, truyền hình trả tiền và vận hành trung tâm dữ liệu (IDC).',
          'FPT Online: Hoạt động trong lĩnh vực nội dung số và quảng cáo trực tuyến.',
          'Đóng góp 33,5% tổng lợi nhuận trước thuế hợp nhất năm 2025 (4.364.000 triệu đồng) với biên LNTT 22,4%.',
        ],
        accent: 'orange',
        imageKey: 'telecomDataCenter',
      },
      {
        id: 'edu',
        label: 'Giáo dục, Đầu tư & Khác (8,8%)',
        metricLabel: 'Tỷ trọng Doanh thu 2025',
        metricValue: '8,8% · 6.132.000 triệu đồng',
        summary: 'Cung ứng nguồn nhân lực công nghệ dài hạn kết hợp hoạt động đầu tư tài chính và công ty liên kết.',
        bullets: [
          'Hệ thống Giáo dục FPT: Đào tạo liên cấp từ phổ thông, cao đẳng, đại học đến sau đại học gắn chặt với nhu cầu doanh nghiệp.',
          'Các khoản đầu tư tài chính và phần lãi từ công ty liên doanh, liên kết (như FPT Retail).',
          'Ghi nhận 2.773.000 triệu đồng LNTT năm 2025 (bao gồm kết quả đầu tư và hoạt động khác).',
        ],
        accent: 'green',
        imageKey: 'education',
      },
    ],
    speakerNotes: [
      'Khối Công nghệ là đầu tàu tăng trưởng doanh thu với 3 trụ cột FPT Software, FPT IS và FPT Smart Cloud.',
      'Khối Viễn thông đem lại biên lợi nhuận và dòng tiền đều, còn Khối Giáo dục cung ứng nhân lực kỹ thuật và quản trị danh mục đầu tư.',
    ],
  },

  // SLIDE 6: 1.2 NGUỒN SỐ LIỆU & QUY ƯỚC TÍNH TOÁN (LIGHT)
  {
    id: 6,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin Báo cáo Tài chính',
    layout: 'comparison-grid',
    theme: 'light',
    kicker: 'Nguồn số liệu và quy ước tính toán',
    title: 'Chuẩn hóa Dữ liệu Hợp nhất & Quy ước Phân tích Toàn bài',
    subtitle: 'Đảm bảo tính nhất quán tuyệt đối giữa BCTC hợp nhất 2021–2025, số liệu theo khối, đối thủ và cập nhật 10 tháng 2026.',
    comparison: {
      columns: [
        {
          heading: 'Nguồn dữ liệu thu thập',
          subheading: 'Dữ liệu kiểm toán & công bố chính thức',
          accent: 'blue',
          rows: [
            {
              label: 'BCTC hợp nhất 2021–2025',
              value: '3 báo cáo chuẩn',
              note: 'Bảng cân đối kế toán, Báo cáo KQKD và Báo cáo Lưu chuyển tiền tệ.',
            },
            {
              label: 'Báo cáo bổ trợ của FPT',
              value: 'BCTN & ESG',
              note: 'Báo cáo thường niên, Báo cáo phát triển bền vững 2025 và các CBTT định kỳ.',
            },
            {
              label: 'Đơn vị tính thống nhất',
              value: 'triệu đồng',
              note: 'Số liệu ngoài BCTC (theo khối, đối thủ, 10T/2026) công bố bằng tỷ đồng được quy đổi sang triệu đồng.',
            },
          ],
        },
        {
          heading: 'Quy ước tính toán tài chính',
          subheading: 'Thống nhất phương pháp cho Câu 1–5',
          accent: 'orange',
          rows: [
            {
              label: 'Số dư bình quân & Số ngày',
              value: 'BQ đầu–cuối · 365 ngày',
              note: 'Tính trung bình số đầu kỳ và cuối kỳ (năm 2021 dùng số cuối năm 2020); quy ước 365 ngày/năm.',
            },
            {
              label: 'Phạm vi Lợi nhuận sau thuế',
              value: 'LNST hợp nhất',
              note: 'Bao gồm lợi ích cổ đông không kiểm soát, trừ khi ghi rõ “cổ đông công ty mẹ”.',
            },
            {
              label: 'Tăng trưởng kép CAGR',
              value: '2021–2025 (4 kỳ)',
              note: 'Chỉ tính cho chuỗi dương liên tục; không tính CAGR cho các dòng tiền đổi dấu (CFI, CFF).',
            },
          ],
        },
      ],
      keyTakeaway:
        'Toàn bộ bảng biểu và biểu đồ trong bài thuyết trình đã đối chiếu khớp tuyệt đối đơn vị triệu đồng theo BCTC hợp nhất gốc, loại bỏ hoàn toàn sai lệch đơn vị và phép trừ.',
    },
    speakerNotes: [
      'Làm rõ 3 quy ước cốt lõi: đơn vị thống nhất triệu đồng, số dư bình quân lấy trung bình đầu-cuối kỳ (365 ngày/năm), và LNST hợp nhất gồm cổ đông không kiểm soát.',
      'Giải thích lý do không tính CAGR cho dòng tiền đầu tư và dòng tiền tài chính do hai dòng tiền này đổi dấu âm/dương qua các năm.',
    ],
  },

  // SLIDE 7: 1.3 BẢNG 1.1 (PHẦN A: QUY MÔ TÀI SẢN & NGUỒN VỐN) (LIGHT)
  {
    id: 7,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin Báo cáo Tài chính',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: 'Tổng hợp các chỉ tiêu tài chính chủ yếu · Bảng 1.1 (Phần 1/2)',
    title: 'Quy mô Tài sản & Nguồn vốn FPT Mở rộng Bền vững 2021–2025',
    subtitle: 'Tổng tài sản tăng bình quân 13,2%/năm lên 88.141.992 triệu đồng; Vốn chủ sở hữu tăng 19,5%/năm, gấp 2,3 lần tốc độ tăng nợ.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu (triệu đồng)', '2021', '2022', '2023', '2024', '2025', 'CAGR'],
        rows: [
          ['Tổng tài sản', '53.697.941', '51.650.404', '60.282.828', '71.999.996', '88.141.992', '13,2%'],
          ['Tài sản ngắn hạn', '35.118.373', '30.937.711', '36.705.752', '45.535.943', '58.137.438', '13,4%'],
          ['Tài sản dài hạn', '18.579.568', '20.712.693', '23.577.076', '26.464.053', '30.004.553', '12,7%'],
          ['Nợ phải trả', '32.279.956', '26.294.279', '30.349.816', '36.272.456', '44.393.951', '8,3%'],
          ['Trong đó: Vay và nợ thuê TC', '20.095.749', '12.382.175', '14.045.969', '14.947.354', '21.073.488', '1,2%'],
          ['Vốn chủ sở hữu', '21.417.985', '25.356.125', '29.933.011', '35.727.540', '43.748.041', '19,5%'],
        ],
        highlightCol: 5,
        highlightRows: [0, 5],
        footnote: 'Nguồn: Tổng hợp từ BCTC hợp nhất FPT giai đoạn 2021–2025 (Bảng 1.1). Đơn vị: triệu đồng.',
      },
      summaryPoints: [
        'Năm 2022 là năm duy nhất tổng tài sản giảm (−3,8%), chủ yếu do tất toán một phần tiền gửi có kỳ hạn và chủ động giảm dư nợ vay.',
        'Vốn chủ sở hữu tăng từ 21.417.985 lên 43.748.041 triệu đồng (CAGR 19,5%), cao hơn nhiều tốc độ tăng nợ phải trả (8,3%/năm).',
        'Vay và nợ thuê tài chính tăng rất thấp theo bình quân 4 năm (CAGR 1,2%), giúp cơ cấu tài trợ dịch chuyển theo hướng an toàn hơn.',
      ],
    },
    speakerNotes: [
      'Tổng tài sản mở rộng từ 53.697.941 triệu đồng (2021) lên 88.141.992 triệu đồng (2025).',
      'Điểm sáng của bảng cân đối là tốc độ tích lũy VCSH (19,5%/năm) vượt trội hoàn toàn so với tốc độ tăng nợ (8,3%/năm).',
    ],
  },

  // SLIDE 8: 1.3 BIỂU ĐỒ 1.1 & KQKD BẢNG 1.1 (MUTED)
  {
    id: 8,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin Báo cáo Tài chính',
    layout: 'data-chart',
    theme: 'muted',
    kicker: 'Biểu đồ 1.1 & Kết quả Kinh doanh · Bảng 1.1 (Phần 2/2)',
    title: 'Doanh thu Thuần Gần Gấp đôi, LNST & EPS Tăng trên 20%/năm',
    subtitle: 'Doanh thu tăng từ 35.657.263 lên 70.112.825 triệu đồng (CAGR 18,4%); LNST tăng 20,4%/năm nhưng LN gộp chỉ tăng 17,4%/năm.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'triệu đồng',
        decimals: 0,
        series: [
          {
            name: 'Doanh thu thuần',
            color: '#0066B3',
            values: [35657263, 44009528, 52617901, 62848794, 70112825],
            unit: 'triệu đồng',
          },
          {
            name: 'Lợi nhuận sau thuế',
            color: '#F37021',
            values: [5349301, 6491343, 7788050, 9427423, 11232339],
            unit: 'triệu đồng',
          },
        ],
        footnote:
          'Biểu đồ 1.1 (Bảng 1.1): LN gộp 13.631.964 → 25.888.530 (CAGR 17,4%); LNTT 6.337.206 → 13.043.633 (CAGR 19,8%); LNST CĐ mẹ 4.337.412 → 9.376.128 triệu đồng.',
      },
      insights: [
        {
          label: 'Doanh thu thuần 2025',
          value: '70.112.825 triệu đồng',
          text: 'Gần gấp đôi sau 4 năm (2021: 35.657.263 triệu đồng), duy trì CAGR 18,4%/năm.',
          accent: 'blue',
        },
        {
          label: 'LNST cổ đông mẹ & EPS',
          value: '5.216 đồng/cp',
          text: 'LNST hợp nhất CAGR 20,4%; LNST CĐ mẹ đạt 9.376.128 triệu đồng (CAGR 21,3%); EPS từ 2.367 lên 5.216 đ (CAGR 21,8%).',
          accent: 'green',
        },
        {
          label: 'Cảnh báo biên lợi nhuận gộp',
          value: 'CAGR LN gộp 17,4%',
          text: 'Lợi nhuận gộp (13.631.964 → 25.888.530 triệu đồng) tăng chậm hơn doanh thu (18,4%), cho thấy biên gộp thu hẹp.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'Tái hiện chuẩn Biểu đồ 1.1 trong báo cáo gốc với đơn vị triệu đồng chính xác đến từng chữ số.',
      'Nhấn mạnh điểm đáng chú ý: LNTT (CAGR 19,8%) và LNST (CAGR 20,4%) tăng nhanh hơn doanh thu, nhưng LN gộp (17,4%) lại tăng chậm hơn doanh thu.',
    ],
  },

  // SLIDE 9: 1.3 DÒNG TIỀN 3 HOẠT ĐỘNG & 4 VẤN ĐỀ TRỌNG TÂM (LIGHT)
  {
    id: 9,
    chapterNumber: 1,
    chapterTitle: 'Tổng hợp thông tin Báo cáo Tài chính',
    layout: 'data-chart',
    theme: 'light',
    kicker: 'Lưu chuyển tiền tệ (Bảng 1.1) & 4 Vấn đề Trọng tâm',
    title: 'Dòng tiền Kinh doanh Dương cả 5 năm, Đạt Tổng 42.250.443 triệu đồng',
    subtitle: 'Tổng CFO 5 năm vượt tổng LNST (40.288.456 triệu đồng); Tiền cuối kỳ tăng đều từ 5.417.845 lên 10.522.106 triệu đồng (CAGR 18,1%).',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'triệu đồng',
        decimals: 0,
        series: [
          {
            name: 'LCTT thuần HĐKD (CFO)',
            color: '#0DB14B',
            values: [5839694, 5053832, 9517096, 11703777, 10136044],
            unit: 'triệu đồng',
          },
          {
            name: 'LCTT thuần Đầu tư (CFI)',
            color: '#F37021',
            values: [-10412890, 5757232, -6548374, -8461812, -11624744],
            unit: 'triệu đồng',
          },
          {
            name: 'LCTT thuần Tài chính (CFF)',
            color: '#0066B3',
            values: [5364662, -9773308, -1168384, -2197766, 2801323],
            unit: 'triệu đồng',
          },
        ],
        footnote:
          'Nguồn: Bảng 1.1 (BCTC hợp nhất FPT 2021–2025). Tiền & TĐT cuối kỳ: 5.417.845 → 6.440.177 → 8.279.157 → 9.315.440 → 10.522.106 triệu đồng (CAGR 18,1%).',
      },
      insights: [
        {
          label: 'Tổng CFO 5 năm (CAGR 14,8%)',
          value: '42.250.443 triệu đồng',
          text: 'Dương liên tục cả 5 năm và vượt tổng LNST 5 năm (40.288.456 triệu đồng), khẳng định nền tảng tạo tiền thực.',
          accent: 'green',
        },
        {
          label: 'Dòng tiền Đầu tư & Tài chính',
          value: 'CFI âm 4/5 năm',
          text: 'CFI chỉ dương năm 2022 (+5.757.232) do thu hồi tiền gửi; CFF dương 2021 & 2025 (vay ròng tăng) và âm 2022–2024 (trả nợ & cổ tức).',
          accent: 'blue',
        },
        {
          label: '4 Vấn đề cần làm rõ tiếp theo',
          value: 'Biên · Vay · Nợ · Capex',
          text: '(1) Biên gộp giảm; (2) Tiền gửi lớn song song vay NH; (3) Khả năng thu hồi công nợ; (4) Hiệu quả đầu tư dài hạn mới.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'Tổng hợp bức tranh dòng tiền 3 hoạt động từ Bảng 1.1: CFO luôn dương, tổng 5 năm 42.250.443 triệu đồng lớn hơn tổng LNST 40.288.456 triệu đồng.',
      'Chốt lại 4 vấn đề trọng tâm sẽ được bóc tách sâu ở các Câu 2, 3, 4 và 5.',
    ],
  },

  // SLIDE 10: CHAPTER 2 DIVIDER (DARK)
  {
    id: 10,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'section-divider',
    theme: 'dark',
    kicker: 'Câu 2 · Phân tích Dọc, Phân tích Ngang & Định gốc',
    title: 'Phân tích BCTC theo Phương pháp Tỷ trọng và Xu hướng',
    subtitle: 'Bóc tách cơ cấu tài sản, nguồn vốn, chi phí trên 100 đồng doanh thu và tốc độ biến động giai đoạn 2021–2025.',
    sectionMeta: {
      chapterIndex: '02',
      sectionBadge: 'Bảng 2.1 – 2.13 & Biểu đồ 2.1',
      topics: [
        'Phân tích dọc: Cơ cấu tài sản – nguồn vốn, chi phí và dòng tiền trên 100 đồng doanh thu',
        'Phân tích ngang: Chênh lệch tuyệt đối và tốc độ tăng trưởng liên hoàn 2021–2025',
        'Xu hướng định gốc (2021 = 100) và năng lực tự tài trợ sau đầu tư, cổ tức',
        'Tổng kết hai bước chuyển cơ cấu tài chính & dấu hiệu phân kỳ lợi nhuận – dòng tiền 2025',
      ],
    },
    speakerNotes: [
      'Bước sang Câu 2: áp dụng đồng thời phân tích dọc (tỷ trọng) và phân tích ngang (chênh lệch tuyệt đối, liên hoàn %, định gốc 2021=100).',
      'Mục tiêu là tìm hiểu sâu nguyên nhân thay đổi cơ cấu bảng cân đối và sự phân kỳ giữa lợi nhuận với dòng tiền năm 2025.',
    ],
  },

  // SLIDE 11: PHƯƠNG PHÁP PHÂN TÍCH & MỞ ĐẦU CÂU 2 (LIGHT)
  {
    id: 11,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'comparison-grid',
    theme: 'light',
    kicker: 'Câu 2 · Cơ sở Phương pháp luận',
    title: 'Phương pháp Phân tích Dọc – Ngang & Dấu hiệu Mở đầu năm 2025',
    subtitle: 'Sau 4 khoảng so sánh 2021–2025, doanh thu gần gấp đôi còn LNST hơn gấp đôi; năm 2025 cứ 100 đồng DT tạo 16,02 đồng LNST nhưng chỉ thu 14,46 đồng CFO.',
    comparison: {
      columns: [
        {
          heading: 'Phân tích Dọc (Tỷ trọng %)',
          subheading: 'Chuẩn hóa cấu trúc trên cùng quy mô 100%',
          accent: 'blue',
          rows: [
            {
              label: 'Bảng Cân đối Kế toán',
              value: 'Khoản mục / Tổng TS',
              note: 'Đánh giá phân bổ tài sản ngắn/dài hạn và cơ cấu nợ – vốn chủ sở hữu.',
            },
            {
              label: 'Báo cáo KQKD',
              value: 'Khoản mục / DT thuần',
              note: 'Đo lường chi phí và lợi nhuận tạo ra trên mỗi 100 đồng doanh thu thuần.',
            },
            {
              label: 'Lưu chuyển tiền tệ',
              value: 'Dòng tiền có dấu / DT',
              note: 'Thể hiện số tiền tạo ra (+) hoặc sử dụng (−) trên mỗi 100 đồng doanh thu.',
            },
          ],
        },
        {
          heading: 'Phân tích Ngang & Xu hướng',
          subheading: 'Theo dõi tốc độ & biên độ biến động',
          accent: 'orange',
          rows: [
            {
              label: 'Chênh lệch tuyệt đối & Liên hoàn',
              value: 'Δ tiền & % YoY',
              note: 'Năm sau trừ năm trước và tỷ lệ tăng/giảm so với năm liền trước (22/21 → 25/24).',
            },
            {
              label: 'Chỉ số định gốc (2021 = 100)',
              value: 'Năm t / 2021 × 100',
              note: 'So sánh tốc độ tăng trưởng tích lũy giữa doanh thu, lợi nhuận, công nợ và dòng tiền.',
            },
            {
              label: 'Quy ước dòng tiền & tỷ trọng',
              value: 'Điểm % & Δ tiền',
              note: 'Ưu tiên chênh lệch bằng tiền cho dòng tiền đổi dấu; chênh tỷ trọng dùng điểm phần trăm.',
            },
          ],
        },
      ],
      keyTakeaway:
        'Kết hợp tỷ trọng dọc với biến động ngang giúp phát hiện ngay điểm lệch chất lượng năm 2025: 16,02 đồng LNST trên 100 đồng doanh thu nhưng chỉ chuyển hóa được 14,46 đồng CFO.',
    },
    speakerNotes: [
      'Trình bày gọn rõ khung phương pháp phân tích của Câu 2 theo đúng báo cáo.',
      'Nêu ngay con số định vị cho cả chương: 100 đồng doanh thu năm 2025 tạo 16,02 đồng LNST nhưng chỉ thu về 14,46 đồng dòng tiền kinh doanh.',
    ],
  },

  // SLIDE 12: 2.1.1 BẢNG 2.1 — PHÂN TÍCH DỌC BCĐKT (LIGHT)
  {
    id: 12,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: 'Phân tích dọc Bảng Cân đối Kế toán · Bảng 2.1',
    title: 'Tỷ trọng Tài sản & Nguồn vốn (% Tổng Tài sản): TSNH Đạt 65,96%',
    subtitle: 'Tiền và đầu tư tài chính ngắn hạn chiếm 45,56% tổng tài sản năm 2025 (~96,7% nợ ngắn hạn); nợ phải trả ổn định quanh 50%.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu (% Tổng TS / Tổng NV)', '2021', '2022', '2023', '2024', '2025'],
        rows: [
          ['Tài sản ngắn hạn', '65,40', '59,90', '60,89', '63,24', '65,96'],
          ['  Tiền và tương đương tiền', '10,09', '12,47', '13,73', '12,94', '11,94'],
          ['  Đầu tư tài chính ngắn hạn', '38,61', '25,26', '26,71', '30,26', '33,62'],
          ['  Phải thu ngắn hạn', '12,82', '16,46', '16,05', '15,81', '16,34'],
          ['  Hàng tồn kho / TSNH khác', '2,81 / 1,08', '3,81 / 1,90', '2,64 / 1,75', '2,58 / 1,66', '2,49 / 1,58'],
          ['Tài sản dài hạn', '34,60', '40,10', '39,11', '36,76', '34,04'],
          ['  Tài sản cố định', '19,37', '23,30', '22,63', '20,58', '19,61'],
          ['  TS dở dang DH / Phải thu DH', '2,40 / 0,31', '2,06 / 0,44', '2,18 / 0,41', '3,56 / 0,46', '1,82 / 0,64'],
          ['  ĐTTC dài hạn / TSDH khác', '5,78 / 6,74', '6,27 / 8,04', '5,53 / 8,35', '4,61 / 7,55', '5,38 / 6,59'],
          ['Nợ phải trả (NH / DH)', '60,11 (55,42 / 4,69)', '50,91 (47,48 / 3,43)', '50,35 (49,19 / 1,16)', '50,38 (48,38 / 1,99)', '50,37 (47,11 / 3,26)'],
          ['Vốn chủ sở hữu', '39,89', '49,09', '49,65', '49,62', '49,63'],
        ],
        highlightCol: 5,
        highlightRows: [0, 5, 9, 10],
        compact: true,
        footnote: 'Nguồn: Tính toán từ BCTC hợp nhất FPT giai đoạn 2021–2025 (Bảng 2.1). Tổng tài sản = Tổng nguồn vốn = 100,00%.',
      },
      summaryPoints: [
        'Năm 2022 chuyển dịch mạnh nhất: ĐTTC NH giảm 13,35 đ.%, trong khi tiền tăng 2,38 đ.% và phải thu NH tăng 3,64 đ.%.',
        'Năm 2025: Tiền (11,94%) + ĐTTC NH (33,62%) = 45,56% tổng tài sản (~96,7% nợ ngắn hạn), nhưng phụ thuộc kỳ hạn đáo hạn.',
        'Nợ ngắn hạn (47,11%) thấp hơn TSNH (65,96%) tới 18,85 đ.% → vốn lưu động ròng dương lớn dù một phần nằm ở phải thu và tồn kho.',
      ],
    },
    speakerNotes: [
      'Đầy đủ toàn bộ các khoản mục của Bảng 2.1, nhấn mạnh tỷ trọng TSNH giảm mạnh năm 2022 rồi tăng lại 65,96% năm 2025.',
      'Chú ý cấu trúc nguồn vốn chuyển từ 60,11% nợ (2021) về vùng cân bằng an toàn ~50% nợ / ~50% VCSH suốt 2022–2025.',
    ],
  },

  // SLIDE 13: 2.1.1 BIỂU ĐỒ CƠ CẤU NGUỒN VỐN STACKED 100% (MUTED)
  {
    id: 13,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'data-chart',
    theme: 'muted',
    kicker: 'Trực quan hóa Cơ cấu Nguồn vốn (Bảng 2.1)',
    title: 'Cơ cấu Nguồn vốn: Tỷ trọng Vốn Chủ Sở hữu Tăng từ 39,89% lên 49,63%',
    subtitle: 'Tỷ trọng nợ giảm mạnh 9,20 đ.% trong năm 2022 và duy trì ổn định quanh mốc 50% ba năm liên tiếp.',
    chart: {
      config: {
        kind: 'stacked-100',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: '%',
        decimals: 2,
        series: [
          {
            name: 'Vốn chủ sở hữu',
            color: '#0DB14B',
            values: [39.89, 49.09, 49.65, 49.62, 49.63],
            unit: '%',
          },
          {
            name: 'Nợ ngắn hạn',
            color: '#0066B3',
            values: [55.42, 47.48, 49.19, 48.38, 47.11],
            unit: '%',
          },
          {
            name: 'Nợ dài hạn',
            color: '#F37021',
            values: [4.69, 3.43, 1.16, 1.99, 3.26],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 2.1 — Tính toán từ BCTC hợp nhất FPT 2021–2025 (% Tổng nguồn vốn).',
      },
      insights: [
        {
          label: 'Tỷ trọng Vốn chủ sở hữu',
          value: '49,63%',
          text: 'Tăng +9,74 đ.% so với năm 2021 (39,89%) nhờ lợi nhuận giữ lại tích lũy bền bỉ qua các năm.',
          accent: 'green',
        },
        {
          label: 'Chênh lệch TSNH − Nợ NH',
          value: '+18,85 đ.%',
          text: 'Cuối năm 2025, TSNH (65,96%) vượt Nợ ngắn hạn (47,11%), khẳng định biên an toàn vốn lưu động ròng.',
          accent: 'blue',
        },
        {
          label: 'Nợ dài hạn phục hồi nhẹ',
          value: '1,16% → 3,26%',
          text: 'Tỷ trọng nợ dài hạn tăng trở lại trong 2024–2025 để đồng hành tài trợ hạ tầng AI và trung tâm dữ liệu.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'Biểu đồ cột chồng 100% minh họa trực quan bước ngoặt giảm đòn bẩy năm 2022 và trạng thái cân bằng 50/50 suốt 2022–2025.',
      'Nhấn mạnh rằng dù nợ ngắn hạn vẫn chiếm phần lớn tổng nợ, độ đệm TSNH và VCSH đã cải thiện rõ rệt so với 2021.',
    ],
  },

  // SLIDE 14: 2.1.2 BẢNG 2.2 — PHÂN TÍCH DỌC KQKD (LIGHT)
  {
    id: 14,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: 'Phân tích dọc Báo cáo KQKD · Bảng 2.2',
    title: 'Chi phí và Lợi nhuận trên 100 đồng Doanh thu Thuần (%)',
    subtitle: 'Giá vốn tăng từ 60,99% (2022) lên 63,08% (2025), nhưng CP quản lý giảm 2,81 đ.% và tài chính ròng dương 1,87 đ.% đã kéo biên LNST lên 16,02%.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu (% Doanh thu thuần)', '2021', '2022', '2023', '2024', '2025'],
        rows: [
          ['Doanh thu thuần', '100,00', '100,00', '100,00', '100,00', '100,00'],
          ['Giá vốn hàng bán', '61,77', '60,99', '61,38', '62,29', '63,08'],
          ['Lợi nhuận gộp', '38,23', '39,01', '38,62', '37,71', '36,92'],
          ['Doanh thu hoạt động tài chính', '3,56', '4,54', '4,44', '3,08', '4,25'],
          ['Chi phí tài chính (trong đó: lãi vay)', '3,21 (1,36)', '3,83 (1,47)', '3,27 (1,58)', '2,88 (0,88)', '2,38 (1,15)'],
          ['Lãi/lỗ từ liên doanh, liên kết', '1,93', '1,10', '0,08', '0,62', '0,94'],
          ['Chi phí bán hàng', '10,11', '10,29', '9,96', '9,73', '10,79'],
          ['Chi phí quản lý doanh nghiệp', '12,94', '13,28', '12,59', '11,26', '10,47'],
          ['Lợi nhuận thuần từ HĐKD', '17,47', '17,24', '17,32', '17,54', '18,47'],
          ['Lợi nhuận trước thuế', '17,77', '17,41', '17,49', '17,61', '18,60'],
          ['Lợi nhuận sau thuế', '15,00', '14,75', '14,80', '15,00', '16,02'],
        ],
        highlightCol: 5,
        highlightRows: [2, 8, 10],
        compact: true,
        footnote: 'Nguồn: Tính toán từ BCTC hợp nhất FPT giai đoạn 2021–2025 (Bảng 2.2).',
      },
      summaryPoints: [
        'CP quản lý giảm từ 13,28% (2022) xuống 10,47% (2025), nhưng CP bán hàng lại tăng từ 9,73% (2024) lên 10,79% (2025) — không nên cộng chung hai khoản chi.',
        'Chênh lệch thu − chi tài chính năm 2025 mở rộng lên +1,87 đ.% (4,25% − 2,38%) so với chỉ +0,20 đ.% năm 2024, kết hợp lãi CTLK tăng lên 0,94%.',
        'Cải thiện biên LN thuần HĐKD (17,54% → 18,47%) và biên LNST (16,02%) cần đọc cùng hiệu quả quản lý và thu nhập tài chính, không chỉ từ bán hàng.',
      ],
    },
    speakerNotes: [
      'Đầy đủ 12 chỉ tiêu của Bảng 2.2: nổi bật hai xu hướng trái chiều giữa giá vốn/CP bán hàng tăng và CP quản lý giảm + thu nhập tài chính tăng.',
      'Nhấn mạnh hàm ý phân tích: cộng gộp SG&A sẽ che khuất áp lực chi phí bán hàng bật tăng mạnh năm 2025.',
    ],
  },

  // SLIDE 15: 2.1.2 BIỂU ĐỒ 2.1 — BIÊN LN GỘP & BIÊN LNST (MUTED)
  {
    id: 15,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'data-chart',
    theme: 'muted',
    kicker: 'Biểu đồ 2.1 · Diễn biến Biên Lợi nhuận 2021–2025',
    title: 'Nghịch lý Biên Lợi nhuận: Biên Gộp Giảm 3 năm, Biên LNST Đạt Đỉnh 16,02%',
    subtitle: 'Trên cùng quy mô 100 đồng doanh thu, giá vốn năm 2025 tiêu tốn thêm 2,09 đồng so với đỉnh biên gộp 2022.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: '%',
        decimals: 2,
        series: [
          {
            name: 'Biên lợi nhuận gộp',
            color: '#0066B3',
            values: [38.23, 39.01, 38.62, 37.71, 36.92],
            unit: '%',
          },
          {
            name: 'Biên lợi nhuận sau thuế',
            color: '#F37021',
            values: [15.0, 14.75, 14.8, 15.0, 16.02],
            unit: '%',
          },
        ],
        footnote: 'Biểu đồ 2.1 — Nguồn: Bảng 2.2, tính toán từ BCTC hợp nhất FPT giai đoạn 2021–2025.',
      },
      insights: [
        {
          label: 'Biên gộp giảm liên tiếp',
          value: '39,01% → 36,92%',
          text: 'Giảm −2,09 đ.% từ đỉnh 2022 xuống 2025 (dù lợi nhuận gộp tuyệt đối vẫn tăng nhờ mở rộng doanh thu).',
          accent: 'orange',
        },
        {
          label: 'Biên LNST phục hồi lập đỉnh',
          value: '14,75% → 16,02%',
          text: 'Tăng liên tục từ 2022 (14,75%) qua 2023 (14,80%), 2024 (15,00%) lên 16,02% năm 2025 (+1,02 đ.% YoY).',
          accent: 'green',
        },
        {
          label: 'Bộ đệm tài chính & quản lý',
          value: '+1,87 đ.% TC ròng',
          text: 'CPQL giảm 0,79 đ.% cùng lãi tài chính ròng tăng vọt (+1,87 đ.% vs +0,20 đ.% năm 2024) bù đắp áp lực giá vốn.',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Tái hiện chính xác Biểu đồ 2.1 trong tài liệu gốc: hai đường biên lợi nhuận diễn biến phân kỳ rõ rệt từ sau năm 2022.',
      'Để đánh giá tính bền vững sinh lời, nhà quản trị cần tách riêng biên gộp, chi phí bán hàng và thu nhập tài chính.',
    ],
  },

  // SLIDE 16: 2.1.3 BẢNG 2.3 & BẢNG 2.4 — DÒNG TIỀN TRÊN 100Đ DT & CHUYỂN HÓA TIỀN (LIGHT)
  {
    id: 16,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: 'Phân tích dọc Báo cáo Lưu chuyển Tiền tệ · Bảng 2.3 & Bảng 2.4',
    title: 'Dòng tiền trên 100 đồng Doanh thu & Mức chuyển Lợi nhuận thành Tiền',
    subtitle: 'Tỷ lệ Tiền kinh doanh / LNST giảm mạnh từ 124,15% (2024) xuống 90,24% (2025) do phải thu hút tiền và thuế TNDN thực nộp tăng.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu (%)', '2021', '2022', '2023', '2024', '2025'],
        rows: [
          ['Tiền thuần từ kinh doanh / DT thuần', '16,38', '11,48', '18,09', '18,62', '14,46'],
          ['Tiền thuần từ đầu tư / DT thuần', '−29,20', '+13,08', '−12,45', '−13,46', '−16,58'],
          ['Tiền thuần từ tài chính / DT thuần', '+15,05', '−22,21', '−2,22', '−3,50', '+4,00'],
          ['Tiền thuần trong kỳ / DT thuần', '2,22', '2,36', '3,42', '1,66', '1,87'],
          ['Biến động phải thu / DT thuần', '−1,94', '−4,43', '−2,21', '−3,04', '−4,10'],
          ['Thuế TNDN đã nộp / DT thuần', '−2,93', '−2,78', '−1,85', '−1,93', '−3,19'],
          ['Chi đầu tư tài sản dài hạn / DT thuần', '−8,16', '−7,31', '−7,56', '−5,21', '−7,27'],
          ['Tiền kinh doanh / LNST (Bảng 2.4)', '109,17', '77,85', '122,20', '124,15', '90,24'],
          ['LNST / Doanh thu thuần (Bảng 2.4)', '15,00', '14,75', '14,80', '15,00', '16,02'],
        ],
        highlightCol: 5,
        highlightRows: [0, 3, 7],
        compact: true,
        footnote: 'Nguồn: Tính toán từ BCTC hợp nhất FPT giai đoạn 2021–2025 (Tổng hợp đầy đủ Bảng 2.3 và Bảng 2.4).',
      },
      summaryPoints: [
        'Năm 2022: CFO/DT thấp nhất (11,48%), nhưng thu hồi công cụ nợ vượt chi 7.674.080 triệu đồng (CFI +13,08%) bù cho trả gốc vay (CFF −22,21%).',
        'Năm 2025: 100 đồng DT tạo 14,46đ CFO nhưng đầu tư dùng 16,58đ; phần thiếu 2,12đ được bù bằng CFF +4,00đ → tiền thuần +1,87đ.',
        'Chất lượng tiền suy giảm 2025: 100 đồng LNST tạo 124 đồng CFO năm 2024 giảm còn 90 đồng năm 2025 do phải thu (−4,10%) và thuế thực nộp (−3,19%).',
      ],
    },
    speakerNotes: [
      'Tổng hợp đầy đủ cả Bảng 2.3 và Bảng 2.4 trên một khung hình thoáng, dễ đối chiếu ngay tỷ lệ chuyển hóa lợi nhuận thành tiền.',
      'Giải thích rõ cơ chế cân đối tiền năm 2022 (+7.674.080 triệu đồng thu hồi công cụ nợ ròng) và năm 2025 (vay tài chính bù phần thiếu 2,12 đồng/100đ DT).',
    ],
  },

  // SLIDE 17: 2.2.1 BẢNG 2.5 & BẢNG 2.6 — BIẾN ĐỘNG NGANG TÀI SẢN & NGUỒN VỐN (MUTED)
  {
    id: 17,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'ecosystem-matrix',
    theme: 'muted',
    kicker: 'Phân tích ngang Bảng Cân đối · Bảng 2.5 & Bảng 2.6',
    title: 'Biến động Tài sản & Nguồn vốn So với Năm Liền trước (triệu đồng & %)',
    subtitle: 'Sau nhịp thu hẹp −3,81% năm 2022, tổng tài sản tăng tốc liên tục 3 năm: +16,71% (2023), +19,44% (2024) và +22,42% (2025).',
    matrix: {
      table: {
        headers: ['Chỉ tiêu (Δ triệu đồng | % YoY)', '22/21', '23/22', '24/23', '25/24'],
        rows: [
          ['Tổng tài sản', '−2.047.537 (−3,81%)', '+8.632.424 (+16,71%)', '+11.717.168 (+19,44%)', '+16.141.996 (+22,42%)'],
          ['Tài sản ngắn hạn', '−4.180.662 (−11,90%)', '+5.768.041 (+18,64%)', '+8.830.191 (+24,06%)', '+12.601.495 (+27,67%)'],
          ['  Tiền và tương đương tiền', '+1.022.332 (+18,87%)', '+1.838.980 (+28,55%)', '+1.036.283 (+12,52%)', '+1.206.666 (+12,95%)'],
          ['  Đầu tư tài chính ngắn hạn', '−7.683.487 (−37,06%)', '+3.056.971 (+23,43%)', '+5.681.009 (+35,28%)', '+7.845.773 (+36,01%)'],
          ['  Phải thu ngắn hạn', '+1.620.712 (+23,55%)', '+1.171.448 (+13,78%)', '+1.707.181 (+17,65%)', '+3.020.493 (+26,54%)'],
          ['  Hàng tồn kho', '+458.445 (+30,41%)', '−372.377 (−18,94%)', '+263.346 (+16,53%)', '+337.013 (+18,15%)'],
          ['Tài sản dài hạn', '+2.133.125 (+11,48%)', '+2.864.383 (+13,83%)', '+2.886.977 (+12,24%)', '+3.540.500 (+13,38%)'],
          ['  Tài sản cố định', '+1.634.077 (+15,71%)', '+1.610.318 (+13,38%)', '+1.172.898 (+8,60%)', '+2.472.411 (+16,69%)'],
          ['Nợ phải trả', '−5.985.677 (−18,54%)', '+4.055.537 (+15,42%)', '+5.922.640 (+19,51%)', '+8.121.495 (+22,39%)'],
          ['  Nợ ngắn hạn', '−5.239.944 (−17,61%)', '+5.130.512 (+20,92%)', '+5.184.510 (+17,48%)', '+6.688.745 (+19,20%)'],
          ['  Nợ dài hạn', '−745.733 (−29,61%)', '−1.074.974 (−60,63%)', '+738.129 (+105,73%)', '+1.432.750 (+99,75%)'],
          ['Vốn chủ sở hữu', '+3.938.140 (+18,39%)', '+4.576.886 (+18,05%)', '+5.794.529 (+19,36%)', '+8.020.501 (+22,45%)'],
        ],
        highlightCol: 4,
        highlightRows: [0, 8, 11],
        numericCols: [1, 2, 3, 4],
        compact: true,
        footnote: 'Nguồn: Tính toán từ BCTC hợp nhất FPT 2021–2025 (Hợp nhất đầy đủ Bảng 2.5 và Bảng 2.6). Đơn vị: triệu đồng và %.',
      },
      summaryPoints: [
        'Năm 2022: TSNH giảm −4.180.662 trong khi TSDH tăng +2.133.125; nợ phải trả giảm −5.985.677 còn VCSH tăng +3.938.140 triệu đồng.',
        'Năm 2025: Nợ phải trả (+8.121.495) và VCSH (+8.020.501 triệu đồng) tăng gần ngang nhau (~22,4%), giữ hệ số nợ gần như không đổi.',
        'Nợ dài hạn bật tăng mạnh 2 năm cuối (+105,73% năm 2024; +99,75% năm 2025), cải thiện kỳ hạn nguồn vốn dài hạn.',
      ],
    },
    speakerNotes: [
      'Kết hợp trực quan Bảng 2.5 (chênh lệch tuyệt đối) và Bảng 2.6 (tốc độ tăng giảm liên hoàn %) để người xem nắm ngay cả quy mô lẫn nhịp tăng.',
      'Chú ý tốc độ tăng Phải thu ngắn hạn năm 2025 (+26,54%) cao gấp hơn 2 lần tốc độ tăng doanh thu (+11,56%).',
    ],
  },

  // SLIDE 18: 2.2.1 BẢNG 2.7 — QUY MÔ KHOẢN MỤC GIẢI THÍCH BIẾN ĐỘNG (LIGHT)
  {
    id: 18,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: 'Giải mã Động lực Tăng Tài sản & Nguồn vốn · Bảng 2.7',
    title: 'Quy mô 8 Khoản mục Giải thích Biến động BCĐKT (triệu đồng)',
    subtitle: 'Năm 2025, ĐTTC ngắn hạn (+7.845.773) và Phải thu ngắn hạn (+3.020.493) đóng góp tới 67,3% tổng mức tăng tài sản (+16.141.996 triệu đồng).',
    matrix: {
      table: {
        headers: ['Khoản mục (triệu đồng)', '2021', '2022', '2023', '2024', '2025'],
        rows: [
          ['Đầu tư tài chính ngắn hạn', '20.730.721', '13.047.234', '16.104.205', '21.785.214', '29.630.987'],
          ['Phải thu ngắn hạn', '6.882.183', '8.502.895', '9.674.343', '11.381.524', '14.402.017'],
          ['Tài sản cố định', '10.398.838', '12.032.915', '13.643.233', '14.816.131', '17.288.542'],
          ['Tài sản dở dang dài hạn', '1.290.599', '1.062.185', '1.315.270', '2.559.767', '1.605.078'],
          ['Vay và nợ thuê ngắn hạn', '17.799.441', '10.904.345', '13.837.894', '14.446.238', '19.169.698'],
          ['Vay và nợ thuê dài hạn', '2.296.308', '1.477.830', '208.075', '501.116', '1.903.790'],
          ['LNST chưa phân phối', '7.000.481', '7.711.681', '8.674.127', '11.030.529', '14.302.417'],
          ['Lợi ích cổ đông không kiểm soát', '3.477.041', '4.309.656', '4.958.855', '5.933.310', '7.265.097'],
        ],
        highlightCol: 5,
        highlightRows: [0, 1, 4, 6],
        compact: true,
        footnote: 'Nguồn: Bảng 2.7 — Tính toán từ BCTC hợp nhất FPT 2021–2025. Toàn bộ số liệu đã đối chiếu đồng nhất theo đơn vị triệu đồng.',
      },
      summaryPoints: [
        'Tài sản cố định tăng đều từ 12.032.915 (2022) lên 13.643.233 (2023) và 17.288.542 triệu đồng (2025); TS dở dang DH tăng từ 1.315.270 (2023) lên 2.559.767 (2024) rồi giảm về 1.605.078 triệu đồng (2025).',
        'Phải thu ngắn hạn tăng +26,54% lên 14.402.017 triệu đồng năm 2025 (cao hơn tăng trưởng doanh thu +11,56%), đòi hỏi tách biệt phải thu khách hàng với phải thu khác.',
        'Vay ngắn hạn tăng thêm +4.723.460 triệu đồng (lên 19.169.698) song song với LNST chưa phân phối tăng +3.271.888 triệu đồng (lên 14.302.417 triệu đồng).',
      ],
    },
    speakerNotes: [
      'Đối chiếu chặt chẽ số gốc từ Bảng 2.7: TSCĐ năm 2022 là 12.032.915 triệu đồng và TS dở dang DH năm 2023 là 1.315.270 triệu đồng.',
      'Giải thích cơ cấu tăng tài sản 2025 chủ yếu đến từ tài sản tài chính ngắn hạn và công nợ phải thu (67,3% tổng mức tăng tài sản).',
    ],
  },

  // SLIDE 19: 2.2.2 BẢNG 2.8 & BẢNG 2.9 — BIẾN ĐỘNG NGANG KQKD (MUTED)
  {
    id: 19,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'ecosystem-matrix',
    theme: 'muted',
    kicker: 'Biến động Kết quả Hoạt động Kinh doanh · Bảng 2.8 & Bảng 2.9',
    title: 'Chênh lệch & Tốc độ Tăng KQKD qua 4 Kỳ So sánh (22/21 → 25/24)',
    subtitle: 'Năm 2024 đạt mức tăng doanh thu tuyệt đối lớn nhất (+10.230.893 triệu đồng); năm 2025 doanh thu chậm lại (+11,56%) nhưng LNST vẫn tăng +19,15%.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu (Δ triệu đồng | % YoY)', '22/21', '23/22', '24/23', '25/24'],
        rows: [
          ['Doanh thu thuần', '+8.352.265 (+23,42%)', '+8.608.373 (+19,56%)', '+10.230.893 (+19,44%)', '+7.264.031 (+11,56%)'],
          ['Giá vốn hàng bán', '+4.816.951 (+21,87%)', '+5.456.098 (+20,33%)', '+6.852.099 (+21,22%)', '+5.073.850 (+12,96%)'],
          ['Lợi nhuận gộp', '+3.535.315 (+25,93%)', '+3.152.274 (+18,36%)', '+3.378.795 (+16,63%)', '+2.190.182 (+9,24%)'],
          ['Doanh thu hoạt động TC', '+727.715 (+57,26%)', '+337.565 (+16,89%)', '−400.320 (−17,14%)', '+1.041.407 (+53,80%)'],
          ['Chi phí tài chính', '+543.183 (+47,47%)', '+30.928 (+1,83%)', '+93.249 (+5,43%)', '−139.498 (−7,70%)'],
          ['Chi phí bán hàng', '+921.830 (+25,57%)', '+716.111 (+15,82%)', '+873.410 (+16,66%)', '+1.446.699 (+23,65%)'],
          ['Chi phí quản lý DN', '+1.233.955 (+26,75%)', '+779.093 (+13,33%)', '+448.665 (+6,77%)', '+263.286 (+3,72%)'],
          ['Lợi nhuận thuần từ HĐKD', '+1.360.796 (+21,85%)', '+1.522.456 (+20,06%)', '+1.913.335 (+21,00%)', '+1.926.595 (+17,47%)'],
          ['Lợi nhuận trước thuế', '+1.325.077 (+20,91%)', '+1.540.723 (+20,11%)', '+1.866.660 (+20,28%)', '+1.973.967 (+17,83%)'],
          ['Lợi nhuận sau thuế', '+1.142.042 (+21,35%)', '+1.296.707 (+19,98%)', '+1.639.373 (+21,05%)', '+1.804.916 (+19,15%)'],
        ],
        highlightCol: 4,
        highlightRows: [0, 2, 8, 9],
        numericCols: [1, 2, 3, 4],
        compact: true,
        footnote: 'Nguồn: Tính toán từ BCTC hợp nhất FPT 2021–2025 (Hợp nhất đầy đủ Bảng 2.8 và Bảng 2.9). Đơn vị: triệu đồng và %.',
      },
      summaryPoints: [
        'Năm 2022: Doanh thu tăng +23,42% nhanh hơn giá vốn (+21,87%) nên biên gộp mở rộng, nhưng CPBH & CPQL tăng >25% và lãi CTLK giảm kéo chậm tốc độ LNST.',
        'Năm 2025: Doanh thu chậm lại (+11,56%) và giá vốn (+12,96%), CPBH (+23,65%) tăng nhanh hơn doanh thu khiến LN gộp chỉ tăng +9,24%.',
        'Động lực giữ tăng trưởng LNST +19,15% năm 2025: DT tài chính bật tăng +1.041.407 (+53,80%), CP tài chính giảm −139.498 (−7,70%) và CPQL tiết chế chỉ +3,72%.',
      ],
    },
    speakerNotes: [
      'Tổng hợp trọn vẹn Bảng 2.8 và Bảng 2.9 cho thấy tốc độ tăng trưởng doanh thu đang hạ nhiệt dần từ 23,42% xuống 11,56%.',
      'Đặt trọng tâm vào con số CPQL tăng +263.286 triệu đồng (+3,72%) năm 2025 — con số này cũng giúp đối chiếu chính xác Bảng 4.7 ở Câu 4.',
    ],
  },

  // SLIDE 20: 2.2.3 BẢNG 2.10 & BẢNG 2.11 — BIẾN ĐỘNG LƯU CHUYỂN TIỀN TỆ (LIGHT)
  {
    id: 20,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: 'Biến động Lưu chuyển Tiền tệ · Bảng 2.10 & Bảng 2.11',
    title: 'Quy mô Dòng tiền Có dấu (2021–2025) & Chênh lệch 25/24 (triệu đồng)',
    subtitle: 'CFO đạt đỉnh 11.703.777 triệu đồng năm 2024 rồi giảm −1.567.733 triệu đồng năm 2025 do thuế thực nộp và biến động phải thu tăng chi mạnh.',
    matrix: {
      table: {
        headers: ['Khoản mục dòng tiền (triệu đồng)', '2021', '2022', '2023', '2024', '2025', 'Δ 25/24'],
        rows: [
          ['Tiền thuần từ kinh doanh', '5.839.694', '5.053.832', '9.517.096', '11.703.777', '10.136.044', '−1.567.733'],
          ['Tiền thuần từ đầu tư', '−10.412.890', '+5.757.232', '−6.548.374', '−8.461.812', '−11.624.744', '−3.162.932'],
          ['Tiền thuần từ tài chính', '+5.364.662', '−9.773.308', '−1.168.384', '−2.197.766', '+2.801.323', '+4.999.089'],
          ['Tiền thuần trong kỳ', '791.466', '1.037.755', '1.800.338', '1.044.199', '1.312.623', '+268.424'],
          ['Biến động phải thu', '−693.503', '−1.949.023', '−1.163.209', '−1.913.663', '−2.874.822', '−961.159'],
          ['Thuế TNDN đã nộp', '−1.045.035', '−1.221.847', '−971.345', '−1.209.922', '−2.238.070', '−1.028.148'],
          ['Chi đầu tư tài sản dài hạn', '−2.911.001', '−3.215.243', '−3.978.252', '−3.275.312', '−5.097.919', '−1.822.607'],
        ],
        highlightCol: 6,
        highlightRows: [0, 3],
        compact: true,
        footnote: 'Nguồn: Bảng 2.10 & Bảng 2.11 — BCTC hợp nhất FPT 2021–2025. Các kỳ Δ trước: CFO 22/21 −785.862; 23/22 +4.463.264; 24/23 +2.186.681 triệu đồng.',
      },
      summaryPoints: [
        'Năm 2022: CFO giảm −785.862 triệu đồng dù LNTT tăng +1.325.077 do phải thu hút −1.949.023 triệu đồng (so với −693.503 năm 2021).',
        'Năm 2023: CFO bật tăng +4.463.264 triệu đồng nhờ lợi nhuận mở rộng, phải thu giảm hút tiền và hàng tồn kho giải phóng tiền.',
        'Năm 2025: CFO giảm −1.567.733 triệu đồng vì thuế TNDN thực nộp tăng chi −1.028.148 và phải thu hút thêm −961.159 triệu đồng; đồng thời chi đầu tư TSDH tăng thêm −1.822.607 triệu đồng.',
      ],
    },
    speakerNotes: [
      'Bảng 2.10 và Bảng 2.11 chỉ rõ hai khoản hút tiền trực tiếp làm suy giảm CFO năm 2025: thuế thực nộp (−2.238.070) và biến động phải thu (−2.874.822 triệu đồng).',
      'Chi đầu tư tài sản dài hạn vọt lên −5.097.919 triệu đồng phản ánh chu kỳ đầu tư mạnh hạ tầng AI, trung tâm dữ liệu và giáo dục.',
    ],
  },

  // SLIDE 21: 2.2.4 BẢNG 2.12 — CHỈ SỐ XU HƯỚNG ĐỊNH GỐC (2021=100) (MUTED)
  {
    id: 21,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'data-chart',
    theme: 'muted',
    kicker: 'Xu hướng Định gốc (Năm 2021 = 100) · Bảng 2.12',
    title: 'Chỉ số Định gốc 2025: LNST (210,0) & Phải thu (209,3) Vượt xa CFO (173,6)',
    subtitle: 'Trên cùng nền năm 2021 = 100, lợi nhuận sau thuế và phải thu ngắn hạn đều tăng hơn gấp đôi, trong khi CFO tăng chậm hơn đáng kể.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'điểm',
        decimals: 1,
        series: [
          {
            name: 'Lợi nhuận sau thuế',
            color: '#0066B3',
            values: [100.0, 121.3, 145.6, 176.2, 210.0],
            unit: 'điểm',
          },
          {
            name: 'Phải thu ngắn hạn',
            color: '#F37021',
            values: [100.0, 123.5, 140.6, 165.4, 209.3],
            unit: 'điểm',
          },
          {
            name: 'Doanh thu thuần',
            color: '#061B3A',
            values: [100.0, 123.4, 147.6, 176.3, 196.6],
            unit: 'điểm',
          },
          {
            name: 'Tiền thuần từ HĐKD (CFO)',
            color: '#0DB14B',
            values: [100.0, 86.5, 163.0, 200.4, 173.6],
            unit: 'điểm',
          },
        ],
        footnote:
          'Bảng 2.12 (2021=100) đầy đủ năm 2025: TTS 164,1 · TSNH 165,5 · Phải thu NH 209,3 · Nợ PT 137,5 · VCSH 204,3 · DT 196,6 · LN gộp 189,9 · LNST 210,0 · CFO 173,6.',
      },
      insights: [
        {
          label: 'LNST & VCSH tăng hơn 2 lần',
          value: '210,0 & 204,3 điểm',
          text: 'Lợi nhuận sau thuế (210,0) và VCSH (204,3) tăng nhanh hơn Doanh thu (196,6) và bỏ xa Nợ phải trả (137,5 điểm).',
          accent: 'blue',
        },
        {
          label: 'Cảnh báo Phải thu ngắn hạn',
          value: '209,3 điểm',
          text: 'Phải thu ngắn hạn tăng hơn gấp đôi so với 2021, cao hơn tốc độ tăng doanh thu thuần (196,6) và tổng tài sản (164,1).',
          accent: 'orange',
        },
        {
          label: 'Độ trễ chuyển hóa Dòng tiền',
          value: 'CFO 173,6 điểm',
          text: 'Sau đỉnh 200,4 điểm năm 2024, chỉ số CFO lùi về 173,6 năm 2025 — chậm hơn rõ rệt so với LNST (210,0 điểm).',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Chỉ số định gốc Bảng 2.12 giúp so sánh trực tiếp tốc độ tăng tích lũy của 9 chỉ tiêu trên cùng một thang đo.',
      'Đặt hai đường LNST (210,0) và CFO (173,6) cạnh đường Phải thu (209,3) làm nổi bật ngay nguyên nhân tạo độ trễ dòng tiền.',
    ],
  },

  // SLIDE 22: 2.2.4 BẢNG 2.13 & 2.3 KẾT LUẬN CÂU 2 (LIGHT)
  {
    id: 22,
    chapterNumber: 2,
    chapterTitle: 'Phân tích Tỷ trọng & Xu hướng',
    layout: 'data-chart',
    theme: 'light',
    kicker: 'Khả năng Tự tài trợ (Bảng 2.13) & Kết luận Câu 2',
    title: 'Tiền còn lại Sau Đầu tư & Cổ tức Thu hẹp còn 464.371 triệu đồng năm 2025',
    subtitle: 'CFO 10.136.044 đủ trang trải Capex 5.097.919 và Cổ tức 4.573.754 triệu đồng, nhưng cộng cả đầu tư tài chính thì CFO + CFI âm 1.488.700 triệu đồng.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'triệu đồng',
        decimals: 0,
        series: [
          {
            name: 'Tiền KD sau chi đầu tư TSDH',
            color: '#0066B3',
            values: [2928693, 1838589, 5538844, 8428465, 5038125],
            unit: 'triệu đồng',
          },
          {
            name: 'Cổ tức, lợi nhuận đã trả',
            color: '#F37021',
            values: [2254184, 2222135, 2930628, 3291860, 4573754],
            unit: 'triệu đồng',
          },
          {
            name: 'Tiền còn lại sau hai khoản chi',
            color: '#0DB14B',
            values: [674509, -383546, 2608216, 5136605, 464371],
            unit: 'triệu đồng',
          },
        ],
        footnote:
          'Nguồn: Bảng 2.13 — Tính toán từ BCTC hợp nhất FPT 2021–2025. Năm 2025: CFO (10.136.044) + CFI (−11.624.744) = −1.488.700 triệu đồng.',
      },
      insights: [
        {
          label: 'Tiền còn lại thu hẹp mạnh',
          value: '464.371 triệu đồng',
          text: 'Giảm sâu từ đỉnh 5.136.605 triệu đồng (2024) xuống 464.371 triệu đồng (2025) khi cổ tức tăng mạnh lên 4.573.754 triệu đồng.',
          accent: 'orange',
        },
        {
          label: 'Hai bước chuyển cơ cấu (Kết luận Câu 2)',
          value: '2022 vs 2023–2025',
          text: '2022 thu hẹp ĐTTC NH & trả nợ; từ 2023 mở rộng lại với tỷ trọng nợ ~50%, nhưng 2025 tăng tài sản dồn vào ĐTTC NH & phải thu.',
          accent: 'blue',
        },
        {
          label: '3 Dấu hiệu cần giám sát kỳ tới',
          value: 'Tuổi nợ · Thuế · Kỳ hạn',
          text: 'Theo dõi bảng tuổi nợ, lịch thu tiền, kỳ hạn tiền gửi cùng biên gộp và CP bán hàng để đánh giá mức độ kéo dài của độ lệch tiền.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Bảng 2.13 cho thấy biên tự tài trợ sau Capex và cổ tức của FPT thu hẹp rõ rệt năm 2025 (chỉ còn 464.371 triệu đồng, so với 5.136.605 triệu đồng năm 2024).',
      'Đúc kết Kết luận mục 2.3: cần theo dõi bảng tuổi nợ, lịch thu tiền và kỳ hạn đầu tư tài chính trong các kỳ tiếp theo.',
    ],
  },
];
