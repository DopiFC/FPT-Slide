import type { SlideData } from '../types/presentation';

export const slidesPart3: SlideData[] = [
  // SLIDE 36: SECTION 4.3.2 PORTER'S FIVE FORCES MATRIX (TABLE 4.5)
  {
    id: 36,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'ecosystem-matrix',
    theme: 'light',
    durationMinutes: 2,
    kicker: '4.3.2 Bảng 4.5 · Mô hình Năm Áp lực Cạnh tranh (M. Porter)',
    title: 'Đánh giá 5 Áp lực Cạnh tranh theo từng Ngành hoạt động của FPT',
    subtitle: 'Ngành tăng trưởng nhanh chưa chắc sinh lời cao nếu quyền thương lượng của khách hàng và nhà cung cấp lớn.',
    matrix: {
      table: {
        headers: ['Áp lực Porter', 'Công nghệ (CNTT & AI)', 'Viễn thông / IDC', 'Giáo dục'],
        rows: [
          ['Đối thủ hiện hữu', 'CAO: nhiều nhà cung cấp, đấu thầu quốc tế', 'CAO: nhà mạng lớn, cạnh tranh giá & công suất', 'CAO: cạnh tranh tuyển sinh & chất lượng'],
          ['Quyền lực khách hàng', 'CAO: ép đơn giá, điều khoản hợp đồng chặt', 'TB – CAO: dễ chuyển mạng, so sánh giá', 'TB – CAO: so sánh học phí & đầu ra'],
          ['Quyền lực nhà cung cấp', 'CAO: nhân lực hiếm, nền tảng & chip GPU', 'TB – CAO: thiết bị mạng, điện năng, hạ tầng', 'TRUNG BÌNH: giảng viên & cơ sở vật chất'],
          ['Đe dọa đối thủ mới', 'TRUNG BÌNH: phần mềm dễ vào hơn tư vấn lớn', 'THẤP – TB: rào cản vốn, mạng & tiêu chuẩn', 'TRUNG BÌNH: vốn đầu tư, quy định & uy tín'],
          ['Sản phẩm thay thế', 'CAO ở tác vụ phổ thông: AI, no-code, tự làm', 'TRUNG BÌNH: kết nối hoặc dịch vụ thay thế', 'TRUNG BÌNH: đào tạo trực tuyến, chứng chỉ'],
        ],
      },
      summaryPoints: [
        'Khối Công nghệ chịu áp lực CAO ở 4/5 lực — đặc biệt từ sản phẩm thay thế AI/no-code ở phân khúc lập trình phổ thông và nguồn cung GPU/nhân sự hiếm.',
        'Rào cản gia nhập Viễn thông và dự án CNTT phức tạp giúp bảo vệ vị thế, nhưng không loại bỏ sức ép từ đối thủ lớn.',
        'Hàm ý: FPT phải tạo khác biệt dịch vụ giá trị cao để bảo vệ giá bán thay vì cạnh tranh bằng giờ công giá rẻ.',
      ],
    },
    speakerNotes: [
      'Khép lại mục 4.3.2 theo đúng thứ tự PDF với bảng Porter 5 Forces.',
      'Điểm nổi bật: ở cột Công nghệ có tới 4 ô mức CAO (Đối thủ, Khách hàng, Nhà cung cấp GPU/nhân tài, Sản phẩm thay thế AI).',
    ],
  },

  // SLIDE 37: SECTION 4.4.1 GLOBAL IT VS DOMESTIC IT (TABLE 4.6)
  {
    id: 37,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'comparison-grid',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '4.4.1 Bảng 4.6 · Tác động đến Lợi nhuận & Chuyển dịch cơ cấu dịch vụ',
    title: 'CNTT Nước ngoài gánh 92,6% LNTT Khối Công nghệ, Biên cao gấp 3,2 lần Trong nước',
    subtitle: 'Xuất khẩu phần mềm là "mỏ vàng" lợi nhuận (biên 15,45%), trong khi CNTT trong nước chủ động hy sinh biên để đầu tư AI Factory.',
    comparison: {
      columns: [
        {
          heading: 'Dịch vụ CNTT Nước ngoài (2025)',
          subheading: '50,5% Doanh thu toàn Tập đoàn',
          accent: 'blue',
          rows: [
            { label: 'Doanh thu năm 2025', value: '35.382 tỷ đ', note: 'Tăng trưởng +14,3% YoY' },
            { label: 'Lợi nhuận trước thuế', value: '5.467 tỷ đ', note: 'Tăng +14,6% · Chiếm 92,6% LNTT Công nghệ' },
            { label: 'Biên LNTT', value: '15,45%', note: 'Cao gấp 3,2 lần mảng CNTT trong nước' },
            { label: 'Giá trị ký mới & Deal lớn', value: '40.636 tỷ (+23,2%)', note: 'Thắng 26 dự án quy mô trên 10 triệu USD' },
            { label: 'Động lực Nhật Bản & CĐS', value: '43,7% & 47,3%', note: 'Nhật Bản +25,4%; Chuyển đổi số đạt 16.751 tỷ (+16,8%)' },
          ],
        },
        {
          heading: 'Dịch vụ CNTT Trong nước (2025)',
          subheading: 'Tích hợp hệ thống & Hạ tầng chiến lược',
          accent: 'orange',
          rows: [
            { label: 'Doanh thu năm 2025', value: '9.093 tỷ đ', note: 'Tăng trưởng +11,5% YoY' },
            { label: 'Lợi nhuận trước thuế', value: '440,8 tỷ đ', note: 'Giảm −4,5% so với năm 2024' },
            { label: 'Biên LNTT', value: '4,84%', note: 'Biên mỏng, nhạy cảm với chi phí triển khai' },
            { label: 'Nguyên nhân công bố', value: 'Đầu tư AI Factory', note: 'Chủ động tăng chi đầu tư nền tảng & hạ tầng chiến lược' },
            { label: 'Rủi ro tiềm ẩn', value: 'Đấu thầu & Tập trung', note: 'Cạnh tranh giá trong nước; rủi ro tập trung Nhật Bản & tỷ giá' },
          ],
        },
      ],
      keyTakeaway:
        'Giá trị ký mới (40.636 tỷ) giúp ổn định nguồn việc tương lai nhưng chưa phải doanh thu đã ghi nhận — FPT cần quản trị biên lợi nhuận ở cấp độ từng hợp đồng.',
    },
    speakerNotes: [
      'Bước sang mục 4.4.1 theo đúng trình tự PDF: so sánh hai mảng CNTT nước ngoài và trong nước (Bảng 4.6).',
      'Nhấn mạnh điểm sáng Nhật Bản (+25,4%) và 26 dự án >10 triệu USD, đồng thời lưu ý rủi ro tập trung thị trường (43,7% từ Nhật).',
    ],
  },

  // SLIDE 38: SECTION 4.4.2 AUDIENCE QUIZ #2 (~MINUTE 67, RIGHT BEFORE WATERFALL!)
  {
    id: 38,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'audience-quiz',
    theme: 'light',
    durationMinutes: 2,
    kicker: '4.4.2 Tương tác khán giả #2 · Dẫn nhập Cầu nối LNTT',
    title: 'Câu hỏi kiểm chứng: Động lực lớn nhất kéo LNTT năm 2025 tăng +1.974 tỷ là gì?',
    subtitle: 'Trước khi xem biểu đồ cầu nối LNTT 2024→2025 ở slide tiếp theo, hãy đoán nguồn đóng góp gần 60% mức tăng LNTT!',
    quiz: {
      prompt:
        'Trong mức tăng +1.973.967 triệu đồng LNTT của FPT năm 2025 so với 2024, thành phần nào đóng góp tỷ trọng LỚN NHẤT (~59,8% tổng mức tăng)?',
      context: 'Gợi ý: Đối chiếu Bảng 4.7 (Cầu nối LNTT 2024 → 2025) và sự trái chiều giữa biên gộp và biên LNTT.',
      options: [
        {
          id: 'a',
          label: 'A. Lợi nhuận cốt lõi (Lợi nhuận gộp trừ chi phí bán hàng & quản lý)',
          detail: 'Hoạt động sản xuất kinh doanh thuần túy trước tài chính.',
          isCorrect: false,
          simulatedVotes: 38,
        },
        {
          id: 'b',
          label: 'B. Lãi thuần từ hoạt động tài chính (Doanh thu tài chính trừ Chi phí tài chính)',
          detail: 'Đóng góp tăng thêm +1.181 tỷ đồng (~59,8% mức tăng LNTT).',
          isCorrect: true,
          simulatedVotes: 44,
        },
        {
          id: 'c',
          label: 'C. Lãi từ các công ty liên doanh, liên kết (như FPT Retail)',
          detail: 'Ghi nhận theo phương pháp vốn chủ sở hữu.',
          isCorrect: false,
          simulatedVotes: 12,
        },
        {
          id: 'd',
          label: 'D. Thu nhập khác bất thường từ thanh lý tài sản',
          detail: 'Khoản mục lợi nhuận khác ngoài hoạt động chính.',
          isCorrect: false,
          simulatedVotes: 6,
        },
      ],
      explanation:
        'Đáp án đúng là B! Theo Bảng 4.7, LNTT tăng +1.974 tỷ nhưng lợi nhuận cốt lõi (LN gộp − CPBH − CPQL) chỉ tăng +480,8 tỷ (biên cốt lõi giảm từ 16,72% xuống 15,67%). Trong khi đó, Lãi thuần tài chính tăng tới +1.181 tỷ đồng — chiếm xấp xỉ 59,8% tổng mức tăng LNTT!',
    },
    speakerNotes: [
      'Đặt câu hỏi tương tác ngay trước Slide 39 (Cầu nối LNTT 4.4.2) giúp khán giả tò mò và tiếp thu biểu đồ thác nước sâu hơn hẳn.',
      'Phần lớn người nghe thường đoán đáp án A; khi mở đáp án B, chuyển liền sang Slide 39 để chứng minh bằng biểu đồ Waterfall.',
    ],
  },

  // SLIDE 39: PBT BRIDGE 2024 -> 2025 WATERFALL & AI TWO-SIDED IMPACT
  {
    id: 39,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '4.4.2 & 4.4.3 Bảng 4.7 – 4.9 · Cầu nối LNTT & Tác động hai chiều AI',
    title: 'Cầu nối LNTT 2024 → 2025: Lãi thuần tài chính đóng góp 59,8% mức tăng',
    subtitle: 'Biên LN cốt lõi (sau CPBH & CPQL) giảm từ 16,72% xuống 15,67%; AI vừa nâng năng suất (+8,2%) vừa ép đơn giá cũ.',
    chart: {
      config: {
        kind: 'waterfall',
        labels: ['LNTT 2024', 'LN gộp tăng', 'CPBH & QL tăng', 'Lãi thuần TC', 'LDLK & Khác', 'LNTT 2025'],
        yAxisUnit: 'Tỷ đồng',
        decimals: 0,
        series: [
          {
            name: 'Cầu nối LNTT (tỷ đồng)',
            color: '#0066B3',
            values: [11070, 2190, -1710, 1181, 312, 13044],
            unit: 'tỷ đ',
          },
        ],
        footnote: 'Nguồn: Bảng 4.7 & 4.8 — DT +7.264 tỷ, Giá vốn −5.074 tỷ → LN gộp +2.190,2 tỷ; CPBH −1.446,7 tỷ, CPQL −262,9 tỷ → LN cốt lõi +480,8 tỷ; Lãi thuần TC +1.181,2 tỷ; LDLK +265,3 tỷ; LN khác +46,8 tỷ.',
      },
      insights: [
        {
          label: 'Lợi nhuận cốt lõi (+480,8 tỷ)',
          value: '24,4% mức tăng',
          text: 'CPBH tăng +23,7% (+1.447 tỷ) kéo biên cốt lõi giảm 16,72%→15,67%. Lưu ý chuẩn mực VN gộp kết quả TC & LDLK vào LN thuần HĐKD.',
          accent: 'orange',
        },
        {
          label: 'Lãi thuần tài chính (+1.181 tỷ)',
          value: '59,8% mức tăng',
          text: 'Doanh thu tài chính tăng +1.041,4 tỷ (lên 2.977 tỷ) và chi phí tài chính giảm +139,5 tỷ là động lực lớn nhất.',
          accent: 'blue',
        },
        {
          label: 'Tác động hai chiều AI & Đòn bẩy',
          value: '+8,2% năng suất',
          text: 'AI nâng năng suất CNTT nước ngoài +8,2% nhưng rút ngắn giờ tính phí T&M, đòi hỏi đầu tư GPU & phải đo trên tiết kiệm ròng.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Giải thích trực quan biểu đồ thác nước (Bảng 4.7): 11.070 (2024) + 2.190 (LN gộp) − 1.710 (CPBH & CPQL) + 1.181 (Lãi thuần TC) + 312 (LDLK +265 & Khác +47) = 13.044 tỷ (2025).',
      'Nhấn mạnh phát hiện kế toán sắc bén trang 28 PDF: LN thuần HĐKD trên BCTC Việt Nam gồm cả hoạt động tài chính và LDLK, nên không được dùng riêng chỉ tiêu này để khẳng định lợi thế cạnh tranh cốt lõi cải thiện.',
    ],
  },

  // SLIDE 40: 10M/2026 UPDATE & FPT TELECOM DECONSOLIDATION (SPLIT IMAGE - AI FACTORY)
  {
    id: 40,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'split-image',
    theme: 'light',
    durationMinutes: 2,
    kicker: '4.5 & 4.6 Bảng 4.10 · Cập nhật 10 tháng năm 2026 (công bố 18/11/2026)',
    title: 'Bước ngoặt 2026: Tách hợp nhất FPT Telecom, Khối Công nghệ chiếm 89% Doanh thu',
    subtitle: 'Từ 01/01/2026, FPT chuyển FPT Telecom sang phương pháp vốn chủ sở hữu — không làm thay đổi LNST cổ đông mẹ và EPS.',
    splitMedia: {
      imageKey: 'aiFactory',
      imageCaption: 'Hạ tầng FPT AI Factory — Động lực tăng trưởng +50,4% mảng AI/Data Analytics 10T/2026',
      imagePosition: 'right',
      bullets: [
        {
          heading: 'Thay đổi phạm vi hợp nhất (CBTT 18/03/2026)',
          text: 'Gắn với chuyển giao quyền đại diện vốn Nhà nước sang Bộ Công an tại FPT Telecom. Không so sánh thô doanh thu 2026 với mức 70.113 tỷ năm 2025.',
        },
        {
          heading: 'Kết quả 10T/2026 (đã điều chỉnh cùng kỳ)',
          text: 'Doanh thu đạt 44.959 tỷ (+12,5%); LNTT đạt 9.954 tỷ (+16,8%); CNTT nước ngoài 32.079 tỷ (+12,2%); Ký mới 40.130 tỷ (+20,8%).',
        },
        {
          heading: 'Điểm sáng Nhật Bản, AI/Data & Góc nhìn thận trọng VCSC',
          text: 'Nhật Bản đạt 14.827 tỷ (+23,9% theo Yên, +17,7% theo VND); AI/Data đạt 3.291,9 tỷ (+50,4%). Hoàn thành 82% dự báo năm của VCSC, song VCSC thận trọng sau 2027 về khả năng tăng giá tại Nhật & tiến độ chuyển đổi dự án AI.',
        },
      ],
      callout: {
        label: 'Tăng trưởng AI / Data Analytics 10T/2026',
        value: '3.292 tỷ đồng (+50,4% YoY · 82% KH VCSC)',
        accent: 'green',
      },
    },
    speakerNotes: [
      'Đây là slide cập nhật cực kỳ giá trị thể hiện tính thời sự 2026 của bài báo cáo.',
      'Giải thích rõ cho khán giả tránh hiểu nhầm: doanh thu 10T/2026 là 44.959 tỷ nhỏ hơn 2025 không phải do kinh doanh đi xuống, mà do kỹ thuật kế toán tách doanh thu FPT Telecom (chỉ hạch toán phần lãi theo tỷ lệ sở hữu).',
    ],
  },

  // SLIDE 41: CHAPTER 5 DIVIDER (DARK)
  {
    id: 41,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'section-divider',
    theme: 'dark',
    durationMinutes: 1,
    kicker: 'Chương 05 · Câu 5 trong Báo cáo',
    title: 'Nhận diện Rủi ro, Kiểm tra Độ nhạy & Giải pháp Quản trị',
    subtitle: 'Hệ thống hóa 5 nhóm rủi ro trọng yếu, lượng hóa tác động tài chính theo kịch bản sốc và thiết lập cơ chế giám sát 3 tuyến.',
    sectionMeta: {
      chapterIndex: '05',
      estimatedMinutes: 16.5,
      topics: [
        'Bản đồ 5 nhóm rủi ro: Chiến lược/AI, Nhân lực, Tín dụng, Thị trường & Đầu tư/An ninh',
        'Kiểm tra độ nhạy trên số liệu 2025 (Bảng 5.1) & Quiz tương tác #3',
        '5 Mục tiêu quản trị định lượng & Hành động ưu tiên (Bảng 5.2)',
        'Cơ chế giám sát rủi ro (Bảng 5.3) & Kết luận tổng thể',
      ],
    },
    speakerNotes: [
      'Bước vào Chương cuối cùng: biến toàn bộ phát hiện phân tích từ Chương 1–4 thành kế hoạch quản trị rủi ro có thể đo lường bằng con số.',
    ],
  },

  // SLIDE 42: 5 RISK CATEGORIES (INTERACTIVE TABS)
  {
    id: 42,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'interactive-tabs',
    theme: 'light',
    durationMinutes: 2,
    kicker: '5.1 – 5.5 Bản đồ Rủi ro trọng yếu · Tương tác từng nhóm',
    title: 'Hệ thống 5 Nhóm Rủi ro Trọng yếu của Tập đoàn FPT',
    subtitle: 'Nhấp vào từng nhóm rủi ro để xem bản chất tác động tài chính và giải pháp kiểm soát đề xuất.',
    tabs: [
      {
        id: 'r-strategy',
        label: '1. Chiến lược & AI',
        metricValue: '50,5% DT',
        metricLabel: 'Phụ thuộc chi tiêu CNTT quốc tế & tốc độ AI',
        summary: 'Biến động ngân sách khách hàng toàn cầu và nguy cơ AI tự động hóa thay thế dịch vụ lập trình tính theo giờ.',
        bullets: [
          'Cảnh báo sớm khi doanh thu ký mới giảm 2 quý liên tiếp hoặc biên gộp giảm vượt kế hoạch.',
          'Xây kịch bản giảm ngân sách khách hàng 5–10%; phân loại dịch vụ dễ bị thay thế bởi AI.',
          'Gắn đầu tư FPT AI Factory với khả năng thương mại hóa thực tế, không chạy theo số lượng dự án.',
        ],
        accent: 'blue',
      },
      {
        id: 'r-hr',
        label: '2. Nhân lực & Dự án',
        metricValue: '5.725 tỷ đ',
        metricLabel: 'Phải trả người lao động 2025 (tăng từ 2.926 tỷ)',
        summary: 'Thiếu hụt kỹ sư AI, dữ liệu, an ninh mạng và sai sót ước lượng khối lượng ở hợp đồng giá cố định.',
        bullets: [
          'Lập kế hoạch tuyển dụng gắn chặt giá trị hợp đồng có khả năng thực hiện; đào tạo lại qua FPT Education.',
          'Thiết lập ngân sách giờ công, hạn mức chi phí và cơ chế phê duyệt thay đổi phạm vi (Change Request).',
          'Gắn thưởng bán hàng với cả biên lợi nhuận, chất lượng và khả năng thu tiền — tránh ký giá thấp lấy doanh số.',
        ],
        accent: 'orange',
      },
      {
        id: 'r-credit',
        label: '3. Tín dụng & Thanh khoản',
        metricValue: '91,0% vay NH',
        metricLabel: 'Vay ngắn hạn trong 21.073 tỷ tổng vay · Dự phòng 586 tỷ',
        summary: 'Phải thu khách hàng tăng +105% (2021–2025) nhanh hơn doanh thu (+96,6%); rủi ro lệch kỳ hạn trả nợ.',
        bullets: [
          'Phân hạng tín dụng khách hàng; bắt buộc ứng trước và thanh toán theo mốc nghiệm thu cho hợp đồng lớn.',
          'Theo dõi báo cáo tuổi nợ (1–30, 31–60, 61–90, >90 ngày); ưu tiên thu hồi công nợ trước khi vay thêm.',
          'Xây dự báo dòng tiền 13 tuần, duy trì hạn mức tín dụng dự phòng đa ngân hàng và giới hạn tập trung tiền gửi.',
        ],
        accent: 'green',
      },
      {
        id: 'r-fx',
        label: '4. Tỷ giá & Lãi suất',
        metricValue: '2.667 tỷ đ',
        metricLabel: 'Dự phòng tổn thất đầu tư dài hạn năm 2025',
        summary: 'Chênh lệch tỷ giá JPY/USD/EUR so với chi phí nhân sự VND; dư nợ vay tăng +41% làm tăng độ nhạy lãi suất.',
        bullets: [
          'Đo lường rủi ro theo vị thế ngoại tệ ròng (bù trừ thu – chi cùng đồng tiền), dùng hợp đồng kỳ hạn & hoán đổi.',
          'Cơ cấu lại tỷ lệ vay cố định/thả nổi; hạn chế tuyệt đối dùng vay ngắn hạn tài trợ tài sản dài hạn.',
          'Rà soát, tái cơ cấu hoặc thoái vốn các khoản đầu tư dài hạn có dự phòng tổn thất lớn (2.667 tỷ).',
        ],
        accent: 'blue',
      },
      {
        id: 'r-capex',
        label: '5. Đầu tư & An ninh mạng',
        metricValue: '5.098 tỷ đ',
        metricLabel: 'Chi đầu tư TSCĐ & TS dài hạn 2025 (+55,6%)',
        summary: 'Rủi ro công nghệ AI/IDC nhanh lỗi thời, thời gian hoàn vốn dài và sự cố rò rỉ dữ liệu khách hàng toàn cầu.',
        bullets: [
          'Thẩm định dự án bằng NPV & IRR trên dòng tiền tăng thêm sau thuế (không tính chi phí chìm); giải ngân theo 3 kịch bản.',
          'Áp dụng phân quyền tối thiểu, tách môi trường Dev/Test/Prod, kiểm thử bảo mật trước bàn giao.',
          'Đưa chi phí an ninh mạng & tuân thủ pháp lý dữ liệu quốc tế vào thẳng ngân sách dự án từ đầu.',
        ],
        accent: 'orange',
      },
    ],
    speakerNotes: [
      'Tương tác lần lượt qua 5 tab rủi ro, dừng kỹ hơn ở nhóm 3 (Tín dụng & Thanh khoản) và nhóm 4 (Dự phòng đầu tư 2.667 tỷ).',
      'Cho thấy toàn bộ 5 nhóm rủi ro đều bám sát chứng cứ định lượng trực tiếp từ BCTC FPT 2025.',
    ],
  },

  // SLIDE 43: HR, PROJECT & CREDIT RISK DEEP DIVE (SPLIT IMAGE - EDUCATION)
  {
    id: 43,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'split-image',
    theme: 'muted',
    durationMinutes: 1.5,
    kicker: '5.2 & 5.3 Kiểm soát Nhân lực, Dự án & Công nợ',
    title: 'Quản trị Chuỗi "Nhân sự – Nghiệm thu – Thu tiền" để khơi thông Dòng tiền',
    subtitle: 'Phải thu khách hàng tăng 105% sau 4 năm trong khi nghĩa vụ với người lao động gần gấp đôi lên 5.725 tỷ đồng.',
    splitMedia: {
      imageKey: 'education',
      imageCaption: 'Đào tạo lại & cung ứng nhân lực AI, bán dẫn qua FPT Education — Nhấp ảnh để thay đổi',
      imagePosition: 'left',
      bullets: [
        {
          heading: 'Kiểm soát biên dự án ngay khi phát sinh lệch',
          text: 'Theo dõi tỷ lệ nghỉ việc chủ chốt, tỷ lệ sử dụng nhân sự (utilization), chi phí/giờ tính phí và chi phí làm lại (rework).',
        },
        {
          heading: 'Xử lý điểm nghẽn nghiệm thu & nợ quá hạn',
          text: 'Dự phòng phải thu khó đòi năm 2025 ở mức 586.167 triệu đồng; tranh chấp phạm vi hợp đồng làm kéo dài DSO lên 60,57 ngày.',
        },
        {
          heading: 'Đưa chỉ tiêu thu tiền vào KPI kinh doanh',
          text: 'Bộ phận dự án phối hợp trực tiếp tài chính theo dõi bảng tuổi nợ và gắn thưởng với tiền thực thu thay vì chỉ doanh số ký.',
        },
      ],
      callout: {
        label: 'Dự phòng phải thu khó đòi 2025',
        value: '586,2 tỷ đồng · DSO 60,57 ngày',
        accent: 'orange',
      },
    },
    speakerNotes: [
      'Nhấn mạnh mối liên kết nhân quả: kiểm soát tốt phạm vi dự án → nghiệm thu đúng hạn → rút ngắn kỳ thu tiền → cải thiện CFO/LNST.',
    ],
  },

  // SLIDE 44: LONG-TERM CAPEX, FX & CYBERSECURITY (SPLIT IMAGE - TELECOM/IDC)
  {
    id: 44,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'split-image',
    theme: 'light',
    durationMinutes: 1.5,
    kicker: '5.4 & 5.5 Kỷ luật Đầu tư Dài hạn, Tỷ giá & An toàn thông tin',
    title: 'Kỷ luật NPV/IRR cho Hạ tầng AI–IDC và Bảo mật Dữ liệu Toàn cầu',
    subtitle: 'Tốc độ đầu tư tài sản dài hạn (+55,6%) cần đi đôi với công suất khai thác thực tế và phòng vệ tỷ giá ròng.',
    splitMedia: {
      imageKey: 'telecomDataCenter',
      imageCaption: 'Hạ tầng Trung tâm dữ liệu & An ninh mạng tiêu chuẩn quốc tế — Nhấp ảnh để thay đổi',
      imagePosition: 'right',
      bullets: [
        {
          heading: 'Thẩm định đầu tư chuẩn tài chính doanh nghiệp',
          text: 'Tính NPV và IRR trên dòng tiền tăng thêm sau thuế (gồm VLĐ bổ sung, lá chắn thuế khấu hao, giá trị thu hồi); loại bỏ chi phí chìm và không trừ trùng lãi vay.',
        },
        {
          heading: 'Phòng ngừa tỷ giá theo vị thế ròng & Rà soát đầu tư',
          text: 'Khớp chi phí và doanh thu theo từng đồng tiền (JPY, USD, EUR); áp dụng hoán đổi tiền tệ và rà soát khoản dự phòng đầu tư dài hạn 2.667 tỷ đồng.',
        },
        {
          heading: 'An ninh mạng là điều kiện sống còn',
          text: 'FPT vận hành hệ thống trọng yếu của khách hàng quốc tế — cần sao lưu, diễn tập khôi phục định kỳ và giới hạn trách nhiệm rõ trong hợp đồng.',
        },
      ],
      callout: {
        label: 'Dự phòng tổn thất đầu tư dài hạn 2025',
        value: '2.667 tỷ đồng (cần rà soát tái cơ cấu)',
        accent: 'blue',
      },
    },
    speakerNotes: [
      'Nhắc lại chuẩn mực học phần Kế toán & Tài chính cho Nhà quản lý trong đánh giá dự án: không tính chi phí chìm (sunk cost) và không trừ lãi vay trong dòng tiền nếu WACC đã phản ánh chi phí vốn.',
    ],
  },

  // SLIDE 45: FINANCIAL SENSITIVITY ANALYSIS (TABLE 5.1)
  {
    id: 45,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '5.6 Bảng 5.1 · Lượng hóa tình huống rủi ro tài chính (Số liệu 2025)',
    title: 'Kiểm tra Độ nhạy: Biên gộp (−1 đ.%) nhạy gấp 3,3 lần Chi phí lãi vay (+1 đ.%)',
    subtitle: 'Tác động độc lập trước thuế trên cơ sở BCTC 2025 (tỷ đồng) — nhấn mạnh vai trò tối thượng của bảo vệ biên lợi nhuận và thu hồi công nợ.',
    chart: {
      config: {
        kind: 'horizontal-bar',
        labels: [
          'CFO giảm 10% (Tác động CFO)',
          'Kỳ thu tiền tăng +5 ngày (Tăng VLĐ)',
          'Biên gộp giảm −1 đ.% (Tác động LNTT)',
          'Capex vượt kế hoạch +10% (Giảm FCF)',
          'Lãi suất +1 đ.% (Chi phí lãi vay)',
          'Lãi suất +1 đ.% (Tác động RÒNG LNTT)',
        ],
        yAxisUnit: 'Tỷ đồng',
        decimals: 0,
        series: [
          {
            name: 'Tác động ước tính (tỷ đồng)',
            color: '#0066B3',
            values: [-1014, -960, -701, -510, -211, 110],
            unit: 'tỷ đ',
          },
        ],
        footnote: 'Nguồn: Bảng 5.1 — Độ nhạy độc lập trước thuế trên BCTC 2025: Capex +10% giảm FCF 509,8 tỷ; CFO −10% giảm 1.013,6 tỷ (FCF còn 4.024,5 tỷ); Lãi suất +1đ% tăng chi phí lãi 210,7 tỷ nhưng thu lãi tiền gửi tăng 320,7 tỷ.',
      },
      insights: [
        {
          label: 'Biên gộp giảm 1 điểm % (DT × 1%)',
          value: '−701,1 tỷ LNTT (−5,38%)',
          text: 'Chỉ 1 điểm % giá bán/chi phí dự án đã xóa hơn 5,38% LNTT toàn tập đoàn — độ nhạy cao nhất về lợi nhuận.',
          accent: 'orange',
        },
        {
          label: 'DSO chậm +5 ngày (DT/365 × 5)',
          value: 'Cần +960,5 tỷ VLĐ',
          text: 'Hút gần 1.000 tỷ dòng tiền bổ sung ngay lập tức dù chưa làm giảm lợi nhuận kế toán trên KQKD.',
          accent: 'blue',
        },
        {
          label: 'Lãi suất +1 điểm % (Tác động ròng)',
          value: '+109,9 tỷ LNTT (+0,84%)',
          text: 'Thu nhập lãi (+320,7 tỷ) vượt chi phí lãi vay (+210,7 tỷ) nhờ vị thế tiền ròng dương (phụ thuộc tỷ lệ thả nổi & kỳ hạn).',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Giải thích biểu đồ thanh ngang: thanh màu xanh lá duy nhất đi sang phải (+110 tỷ) là tác động ròng của lãi suất tăng +1 điểm % — một đặc điểm cực kỳ thú vị của doanh nghiệp giàu tiền mặt.',
      'Hai thanh gây áp lực dòng tiền mạnh nhất là CFO giảm 10% (−1.014 tỷ) và DSO kéo dài thêm 5 ngày (−960 tỷ).',
    ],
  },

  // SLIDE 46: AUDIENCE QUIZ #3 (~MINUTE 80)
  {
    id: 46,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'audience-quiz',
    theme: 'light',
    durationMinutes: 2,
    kicker: 'Tương tác khán giả #3 · Mốc phút 80',
    title: 'Tình huống Quản trị Tài chính: Ưu tiên số 1 nếu Dự báo Dòng tiền chạm ngưỡng tối thiểu?',
    subtitle: 'Vận dụng kết quả kiểm tra độ nhạy (Bảng 5.1) và mục tiêu quản trị (Bảng 5.2) để đưa ra quyết định CFO.',
    quiz: {
      prompt:
        'Giả sử quý tới FPT dự báo dòng tiền xuống sát ngưỡng dự trữ tối thiểu trong khi DSO đang ở 60,57 ngày. Nếu rút ngắn DSO về dưới 55 ngày, FPT giải phóng được khoảng bao nhiêu vốn lưu động?',
      context: 'Cơ sở tính từ Bảng 5.2 (Mục tiêu quản trị rủi ro đề xuất) trên nền doanh thu 70.113 tỷ đồng năm 2025.',
      options: [
        {
          id: 'a',
          label: 'A. Khoảng 250 tỷ đồng — không đáng kể so với nhu cầu vay ngắn hạn',
          detail: 'Đánh giá thấp quy mô doanh thu 192,1 tỷ đồng mỗi ngày.',
          isCorrect: false,
          simulatedVotes: 9,
        },
        {
          id: 'b',
          label: 'B. Khoảng 510 tỷ đồng — tương đương 10% chi đầu tư TSCĐ',
          detail: 'Nhầm với độ nhạy Capex +10% (509,8 tỷ).',
          isCorrect: false,
          simulatedVotes: 21,
        },
        {
          id: 'c',
          label: 'C. Khoảng 1.070 tỷ đồng (1.069.941 triệu đồng) — nguồn tự tài trợ tức thì không tốn lãi vay',
          detail: 'Rút ngắn ~5,57 ngày × 192,09 tỷ đồng/ngày ≈ 1.070 tỷ đồng.',
          isCorrect: true,
          simulatedVotes: 58,
        },
        {
          id: 'd',
          label: 'D. Khoảng 3.500 tỷ đồng — đủ trả hết toàn bộ cổ tức tiền mặt',
          detail: 'Vượt quá mức quy đổi thực tế từ 5,57 ngày doanh thu.',
          isCorrect: false,
          simulatedVotes: 12,
        },
      ],
      explanation:
        'Đáp án đúng là C! Rút ngắn DSO từ 60,57 ngày xuống 55 ngày (giảm 5,57 ngày) giúp giải phóng ngay ~1.069.941 triệu đồng vốn lưu động mà không cần vay thêm nợ hay cắt giảm cổ tức. Do đó, ưu tiên thu hồi công nợ và tăng tốc nghiệm thu luôn là đòn bẩy thanh khoản hiệu quả nhất.',
    },
    speakerNotes: [
      'Phiên tương tác cuối cùng trước khi chốt mục tiêu hành động và kết thúc bài thuyết trình.',
      'Nhấn mạnh phép tính nhẩm siêu nhanh cho nhà quản lý: 5,57 ngày × 192,1 tỷ/ngày ≈ 1.070 tỷ đồng tiền mặt!',
    ],
  },

  // SLIDE 47: 5 QUANTIFIED RISK TARGETS (TABLE 5.2)
  {
    id: 47,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'comparison-grid',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '5.7 Bảng 5.2 · Mục tiêu quản trị định lượng & Hành động ưu tiên',
    title: '5 Mục tiêu Quản trị Rủi ro Cụ thể có thể Đo lường cho Giai đoạn tới',
    subtitle: 'Mỗi rủi ro trọng yếu gắn liền với ngưỡng KPI mục tiêu rõ ràng và hành động thực thi cụ thể.',
    comparison: {
      columns: [
        {
          heading: 'Mục tiêu Lợi nhuận & Dòng tiền',
          subheading: 'Bảo vệ biên lõi và chất lượng tạo tiền',
          accent: 'blue',
          rows: [
            {
              label: '1. Khôi phục Biên lợi nhuận gộp',
              value: '37% – 38%',
              note: 'Từ 36,92% (2025) · Tăng tỷ trọng AI/Cloud, ứng dụng AI lập trình & mở trung tâm chi phí thấp',
            },
            {
              label: '2. Rút ngắn Kỳ thu tiền KH (DSO)',
              value: '< 55 ngày',
              note: 'Từ 60,57 ngày · Giải phóng ~1.070 tỷ VLĐ · Tạm ứng dự án lớn, gắn KPI thu tiền cho Sales & PM',
            },
            {
              label: '3. Khôi phục chất lượng CFO/LNST',
              value: '≥ 100%',
              note: 'Từ 90,24% (2025) · Giải ngân IDC/AI theo hợp đồng cam kết; cân đối cổ tức tiền mặt & cổ phiếu',
            },
          ],
        },
        {
          heading: 'Mục tiêu Cấu trúc Vốn & Danh mục',
          subheading: 'Giảm rủi ro kỳ hạn và tài sản kém hiệu quả',
          accent: 'green',
          rows: [
            {
              label: '4. Giảm tỷ trọng Vay ngắn hạn',
              value: '< 90,97%',
              note: 'Chuyển dần sang vay trung–dài hạn lãi suất cố định; dùng tiền gửi đáo hạn giảm nợ khi lãi vay cao hơn',
            },
            {
              label: '5. Tỷ giá & Đầu tư dài hạn',
              value: 'Xử lý 2.667 tỷ DP',
              note: 'Khớp chi phí–doanh thu cùng đồng tiền (JPY, USD), dùng hợp đồng kỳ hạn; tái cơ cấu/thoái vốn khoản dự phòng lớn',
            },
            {
              label: 'Thứ tự ưu tiên giai đoạn đầu',
              value: 'Công nợ → Đầu tư',
              note: 'Ưu tiên công nợ, nghiệm thu & thanh khoản trước; quản trị song song AI & nhân lực để giữ biên dài hạn',
            },
          ],
        },
      ],
      keyTakeaway:
        'Bộ 5 mục tiêu định lượng tạo thành khung điều hành thực tế cho Ban Tài chính và các công ty thành viên FPT trong chu kỳ đầu tư 2026–2028.',
    },
    speakerNotes: [
      'Đọc rõ từng con số mục tiêu trong Bảng 5.2: Biên gộp 37–38%, DSO < 55 ngày, CFO/LNST ≥ 100%, hạ tỷ trọng vay ngắn hạn, rà soát khoản dự phòng 2.667 tỷ.',
    ],
  },

  // SLIDE 48: RISK GOVERNANCE MATRIX (TABLE 5.3)
  {
    id: 48,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'ecosystem-matrix',
    theme: 'light',
    durationMinutes: 1.5,
    kicker: '5.8 Bảng 5.3 · Tổ chức thực hiện và Giám sát rủi ro',
    title: 'Cơ chế Giám sát Rủi ro theo Mô hình Ba Tuyến Phòng thủ',
    subtitle: 'Phân định rõ chỉ tiêu cảnh báo sớm, đơn vị chủ trì và quyền phê duyệt khẩu vị rủi ro của Hội đồng quản trị.',
    matrix: {
      table: {
        headers: ['Nhóm rủi ro', 'Chỉ tiêu giám sát & Cơ chế xử lý', 'Đơn vị chủ trì'],
        rows: [
          ['Cạnh tranh & AI', 'Giá trị ký mới, tỷ lệ gia hạn, biên gộp, doanh thu/nhân viên; rà soát ngay khi thấp hơn kế hoạch', 'Ban chiến lược, Đơn vị kinh doanh'],
          ['Nhân lực & Dự án', 'Tỷ lệ nghỉ việc chủ chốt, mức sử dụng nhân sự, tiến độ nghiệm thu, mức vượt ngân sách giờ công', 'Nhân sự, Giám đốc dự án'],
          ['Công nợ & Thanh khoản', 'DSO, bảng tuổi nợ, CFO/LNST, lịch đáo hạn nợ–tiền gửi; dự báo dòng tiền 13 tuần', 'Ban tài chính, Đơn vị dự án'],
          ['Tỷ giá & Lãi suất', 'Vị thế ngoại tệ ròng, tỷ lệ vay thả nổi, kỳ hạn vay và tiền gửi; kiểm tra độ nhạy định kỳ', 'Kho quỹ, Ban tài chính'],
          ['Đầu tư dài hạn', 'NPV, IRR, tỷ lệ giải ngân theo mốc, công suất khai thác thực tế và dòng tiền sau đầu tư', 'Ban đầu tư, Đơn vị sử dụng vốn'],
          ['An ninh & Pháp lý', 'Số sự cố, thời gian khôi phục (RTO), tỷ lệ khắc phục lỗ hổng, kết quả kiểm tra tuân thủ', 'An toàn thông tin, Pháp chế'],
        ],
      },
      summaryPoints: [
        'Tuyến 1 (Đơn vị kinh doanh): Chịu trách nhiệm trực tiếp quản trị rủi ro trong vận hành và hợp đồng.',
        'Tuyến 2 (Tài chính, Pháp chế, ATTT): Thiết lập khung đo lường, ngưỡng cảnh báo và giám sát tuân thủ.',
        'Tuyến 3 (Kiểm toán nội bộ): Đánh giá độc lập hiệu quả kiểm soát; mọi vi phạm vượt ngưỡng phải có người chịu trách nhiệm và thời hạn xử lý rõ.',
      ],
    },
    speakerNotes: [
      'Nhấn mạnh rằng kế hoạch rủi ro chỉ hiệu quả khi có người chịu trách nhiệm (owner) và chỉ số đo lường hàng tháng/quý như Bảng 5.3.',
    ],
  },

  // SLIDE 49: FINAL EXECUTIVE CONCLUSION (QUOTE)
  {
    id: 49,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'quote',
    theme: 'muted',
    durationMinutes: 1.5,
    kicker: 'Kết luận tổng thể · Thông điệp dành cho Nhà quản lý',
    title: 'Từ Tăng trưởng Quy mô sang Tăng trưởng Đi kèm Chất lượng Dòng tiền',
    quote: {
      statement:
        'Giai đoạn 2021–2025 khẳng định bản lĩnh tăng trưởng bền bỉ của FPT với ROE trên 26% và nền tảng vốn tự chủ — trọng tâm giai đoạn mới là bảo vệ biên dự án, kiểm soát công nợ và giải ngân đầu tư AI theo nhu cầu thực tế.',
      attribution: 'Kết luận Báo cáo Phân tích BCTC FPT · Nhóm 5, Đại học Văn Lang',
      pillars: [
        {
          title: 'Bảo vệ Biên lợi nhuận lõi',
          detail: 'Chặn đà giảm biên gộp (36,92%) bằng dịch vụ AI/Cloud giá trị cao và kỷ luật quản trị dự án.',
          accent: 'blue',
        },
        {
          title: 'Tối ưu Công nợ & Thanh khoản',
          detail: 'Đưa DSO về dưới 55 ngày, CFO/LNST ≥ 100% và kéo giãn kỳ hạn nợ vay hợp lý.',
          accent: 'orange',
        },
        {
          title: 'Kỷ luật Đầu tư AI & Hạ tầng',
          detail: 'Giải ngân AI Factory, IDC theo mốc hợp đồng và công suất thực tế để tăng trưởng đi cùng dòng tiền.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Đọc chậm lời kết nối trọn vẹn 90 phút thuyết trình, chốt lại đúng 3 trụ cột hành động chiến lược cho FPT.',
    ],
  },

  // SLIDE 50: CLOSING Q&A & REFERENCES (DARK)
  {
    id: 50,
    chapterNumber: 5,
    chapterTitle: 'Quản trị rủi ro & giải pháp',
    layout: 'closing-qa',
    theme: 'dark',
    durationMinutes: 1.5,
    kicker: 'Kết thúc bài thuyết trình · Phiên Thảo luận & Hỏi đáp (Q&A)',
    title: 'Trân trọng Cảm ơn & Kính mời Trao đổi, Phản biện',
    subtitle: 'Nhóm 5 — Học phần Kế toán và Tài chính cho Nhà quản lý · GVHD: TS. Lê Phan Thanh Hòa',
    closing: {
      actionPillars: [
        {
          title: 'Hiệu quả 5 năm',
          detail: 'Doanh thu 70.113 tỷ (+18,4% CAGR) · LNST 11.232 tỷ (+20,4%) · ROE 28,27%',
          accent: 'blue',
        },
        {
          title: 'Cập nhật 10T/2026',
          detail: 'Khối Công nghệ chiếm 89% DT sau tách FPT Telecom · LNTT +16,8% · AI/Data +50,4%',
          accent: 'orange',
        },
        {
          title: 'Trọng tâm 2026–2028',
          detail: 'Biên gộp 37–38% · DSO < 55 ngày · CFO/LNST ≥ 100% · Kỷ luật NPV/IRR',
          accent: 'green',
        },
      ],
      references: [
        'Công ty Cổ phần FPT (2022–2026c). BCTC hợp nhất 2021–2025, BCTN 2025, Báo cáo ESG 2025 & CBTT hợp nhất FPT Telecom (18/03/2026).',
        'Lê Phan Thanh Hòa (2024). Kế toán và tài chính cho nhà quản lý. Trường Đại học Văn Lang.',
        'Báo điện tử Chính phủ (06/2025), CafeF (11/2026), VnEconomy (11/2026), VCCI (01/2026), Stockbiz (2026), TelecomLead (2026).',
        'Chứng khoán FPT – FPTS (2025), MBS Research / CBRE (12/2025), Chứng khoán BIDV – BSC, Chứng khoán Vietcap – VCSC (2026).',
      ],
      teamMembers: [
        'Đặng Anh Thư (C)',
        'Nguyễn Cát Triều Giang',
        'Mai Thanh Hoàng',
        'Nguyễn Ngọc Khánh Linh',
        'Nguyễn Hồ Gia Bảo',
        'Phạm Thị Thắm',
        'Huỳnh Quang Thành',
        'Huỳnh Công Thành',
      ],
      contactNote: 'Nhấn G mở 50 slides · E sửa nội dung · D tải PowerPoint/PDF · S ghi chú · F toàn màn hình',
    },
    speakerNotes: [
      'Cảm ơn thầy TS. Lê Phan Thanh Hòa và các bạn học viên đã lắng nghe suốt 90 phút.',
      'Mở phiên Q&A — sẵn sàng dùng phím G để nhảy nhanh về bất kỳ biểu đồ hay bảng số liệu nào khi được hỏi!',
    ],
  },
];
