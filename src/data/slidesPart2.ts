import type { SlideData } from '../types/presentation';

export const slidesPart2: SlideData[] = [
  // SLIDE 23: CHAPTER 3 DIVIDER (DARK)
  {
    id: 23,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'section-divider',
    theme: 'dark',
    kicker: 'Câu 3 · Đánh giá 6 Nhóm Chỉ tiêu Sức khỏe Tài chính',
    title: 'Phân tích Năng lực Tài chính Doanh nghiệp FPT',
    subtitle: 'Đánh giá toàn diện khả năng thanh khoản, cơ cấu vốn, hiệu quả luân chuyển vốn, khả năng sinh lời, chất lượng dòng tiền và mô hình DuPont.',
    sectionMeta: {
      chapterIndex: '03',
      sectionBadge: 'Bảng 3.1 – 3.7 & Biểu đồ 3.1',
      topics: [
        '3.1 & 3.2. Khả năng thanh khoản, cơ cấu nguồn vốn & bảo đảm nợ',
        '3.3. Hiệu quả luân chuyển vốn, công nợ & chu kỳ chuyển đổi tiền (CCC)',
        '3.4 & 3.5. Tỷ suất sinh lời, chất lượng dòng tiền & tự tài trợ (Biểu đồ 3.1)',
        '3.6 & 3.7. Phân rã ROE theo DuPont & đánh giá chung năng lực tài chính',
      ],
    },
    speakerNotes: [
      'Câu 3 đi sâu đánh giá năng lực tài chính FPT thông qua 6 nhóm chỉ tiêu cốt lõi giai đoạn 2021–2025.',
      'Mục tiêu là khẳng định nền tảng tự chủ tài chính vững chắc đồng thời định lượng rõ các điểm cần lưu ý ở năm 2025.',
    ],
  },

  // SLIDE 24: 3.1 BẢNG 3.1 — KHẢ NĂNG THANH KHOẢN & VLĐ RÒNG (LIGHT)
  {
    id: 24,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'data-chart',
    theme: 'light',
    kicker: '3.1. Khả năng thanh khoản · Bảng 3.1',
    title: 'Hệ số Thanh khoản Cải thiện đều, Vốn Lưu động Ròng Tăng 3,1 lần',
    subtitle: 'Hệ số thanh toán hiện hành tăng từ 1,18 lên 1,40 lần; vốn lưu động ròng mở rộng từ 5.357.267 lên 16.612.509 triệu đồng.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'lần',
        decimals: 2,
        series: [
          {
            name: 'Thanh toán hiện hành',
            color: '#0066B3',
            values: [1.18, 1.26, 1.24, 1.31, 1.4],
            unit: 'lần',
          },
          {
            name: 'Thanh toán nhanh',
            color: '#0DB14B',
            values: [1.13, 1.18, 1.18, 1.25, 1.35],
            unit: 'lần',
          },
          {
            name: 'Tiền + ĐTTC NH / Nợ NH',
            color: '#F37021',
            values: [0.88, 0.79, 0.82, 0.89, 0.97],
            unit: 'lần',
          },
          {
            name: 'Thanh toán tức thời',
            color: '#061B3A',
            values: [0.18, 0.26, 0.28, 0.27, 0.25],
            unit: 'lần',
          },
        ],
        footnote:
          'Nguồn: Bảng 3.1 — Vốn lưu động ròng (triệu đồng): 5.357.267 (2021) → 6.416.549 (2022) → 7.054.078 (2023) → 10.699.759 (2024) → 16.612.509 (2025).',
      },
      insights: [
        {
          label: 'Vốn lưu động ròng 2025',
          value: '16.612.509 triệu đồng',
          text: 'Tăng gấp 3,1 lần so với 2021 (5.357.267 triệu đồng), bảo đảm một phần TSNH được tài trợ bằng nguồn vốn dài hạn.',
          accent: 'blue',
        },
        {
          label: 'Bộ đệm Tiền & ĐTTC NH',
          value: '0,97 lần Nợ NH',
          text: 'Hệ số nhanh (1,35 lần) bám sát hiện hành (1,40 lần) vì tồn kho nhỏ; tiền + ĐTTC NH gần phủ kín toàn bộ nợ ngắn hạn.',
          accent: 'green',
        },
        {
          label: 'Lưu ý thanh toán tức thời',
          value: '0,25 lần (2025)',
          text: 'Tiền sẵn chỉ đáp ứng một phần nợ NH; cần lập lịch dòng tiền theo từng đơn vị, đánh giá kỳ hạn tiền gửi và tiền tại công ty con.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'Số liệu Vốn lưu động ròng năm 2021 đã được chuẩn hóa thống nhất 5.357.267 triệu đồng theo đúng Bảng 3.1.',
      'Tuy bộ đệm tiền và tiền gửi ngắn hạn đạt 0,97 lần nợ NH, kỳ hạn đáo hạn tiền gửi và nghĩa vụ trả nợ có thể không trùng khớp thời điểm.',
    ],
  },

  // SLIDE 25: 3.2 BẢNG 3.2 — CƠ CẤU NGUỒN VỐN & MỨC ĐỘ BẢO ĐẢM NỢ (MUTED)
  {
    id: 25,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'ecosystem-matrix',
    theme: 'muted',
    kicker: '3.2. Cơ cấu nguồn vốn và khả năng thanh toán nợ · Bảng 3.2',
    title: 'Hệ số Nợ Ổn định ~50%, Vị thế Tiền Ròng Đạt +19.079.605 triệu đồng',
    subtitle: 'Sức chịu đựng đòn bẩy vững vàng với TIE đạt 17,11 lần và nguồn vốn dài hạn vượt TSDH 1,55 lần, nhưng vay ngắn hạn chiếm 90,97% tổng vay.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu', '2021', '2022', '2023', '2024', '2025'],
        rows: [
          ['Hệ số nợ (%)', '60,11%', '50,91%', '50,35%', '50,38%', '50,37%'],
          ['Hệ số tự tài trợ (%)', '39,89%', '49,09%', '49,65%', '49,62%', '49,63%'],
          ['Nợ phải trả / VCSH (lần)', '1,51', '1,04', '1,01', '1,02', '1,01'],
          ['Vay và nợ thuê tài chính (triệu đồng)', '20.095.749', '12.382.175', '14.045.969', '14.947.354', '21.073.488'],
          ['Vay và nợ thuê tài chính / VCSH (lần)', '0,94', '0,49', '0,47', '0,42', '0,48'],
          ['Tỷ trọng vay NH trong tổng vay (%)', '88,57%', '88,06%', '98,52%', '96,65%', '90,97%'],
          ['Tiền + ĐTTC NH − tổng vay (triệu đồng)', '6.052.817', '7.105.236', '10.337.393', '16.153.300', '19.079.605'],
          ['Khả năng thanh toán lãi vay TIE (lần)', '14,09', '12,87', '12,05', '21,07', '17,11'],
          ['Nguồn vốn dài hạn / TSDH (lần)', '1,29', '1,31', '1,30', '1,40', '1,55'],
          ['Chi phí lãi vay / dư nợ vay BQ (%)', '2,95%', '3,98%', '6,30%', '3,81%', '4,50%'],
        ],
        highlightCol: 5,
        highlightRows: [0, 5, 6, 7],
        compact: true,
        footnote: 'Nguồn: Bảng 3.2 — Tính toán từ BCTC hợp nhất FPT giai đoạn 2021–2025.',
      },
      summaryPoints: [
        'Đòn bẩy cải thiện bền vững: Hệ số nợ giảm từ 60,11% (2021) về ~50,37% (2025); DER giảm từ 1,51 xuống 1,01 lần; Vay/VCSH chỉ 0,48 lần.',
        'Vị thế tiền ròng dương tăng liên tục cả 5 năm từ +6.052.817 lên +19.079.605 triệu đồng; nguồn vốn dài hạn vượt TSDH 16.612.509 triệu đồng.',
        'Rủi ro tái tài trợ cần kiểm soát: Vay ngắn hạn chiếm 90,97% tổng vay (đỉnh 98,52% năm 2023); năm 2025 dư nợ dài hạn tăng giúp giảm bớt độ tập trung.',
      ],
    },
    speakerNotes: [
      'Trình bày đầy đủ toàn bộ 10 chỉ tiêu Bảng 3.2: FPT có cấu trúc tài chính cực kỳ an toàn về mặt tổng thể (tiền ròng +19.079.605 triệu đồng).',
      'Tuy nhiên tỷ trọng vay ngắn hạn rất cao (>90%) tạo áp lực luân chuyển trả gốc liên tục.',
    ],
  },

  // SLIDE 26: 3.2 ĐÁNH GIÁ ĐÒN BẨY TÀI CHÍNH, LÃI VAY & LUÂN CHUYỂN GỐC (LIGHT)
  {
    id: 26,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'big-kpi',
    theme: 'light',
    kicker: '3.2. Phân tích Sâu Đòn bẩy Tài chính & Nghĩa vụ Trả nợ Gốc',
    title: 'Đòn bẩy Dương Suốt 5 năm, nhưng Luân chuyển Nợ Gốc Rất Lớn',
    subtitle: 'Tỷ suất sinh lời cơ bản (BEP) vượt trội chi phí lãi vay bình quân trong cả 5 năm, song quy mô đảo nợ năm 2025 đòi hỏi dự báo dòng tiền sát sao.',
    kpis: [
      {
        label: 'BEP vs Chi phí vay BQ (2025)',
        value: '17,30% vs 4,50%',
        delta: 'BEP 5 năm: 14,3% → 17,9% → 17,3%',
        detail: 'BEP vượt chi phí vay bình quân (2,95%–6,30%) cả 5 năm ⇒ tài sản tạo EBIT cao hơn hẳn chi phí vay.',
        accent: 'green',
      },
      {
        label: 'Chi phí lãi vay năm 2025',
        value: '809.760 triệu đồng',
        delta: '+46,8% so với 2024 (551.639)',
        detail: 'Đỉnh 2023 đạt 832.649 triệu đồng, giảm sâu năm 2024 rồi tăng lại 2025; TIE giảm từ 21,07 về 17,11 lần nhưng vẫn rất cao.',
        accent: 'orange',
      },
      {
        label: 'Luân chuyển nợ gốc năm 2025',
        value: '43.070.813 triệu đồng',
        delta: 'Trả nợ gốc: 36.890.985 triệu đồng',
        detail: 'TIE chưa phản ánh nghĩa vụ trả gốc; quy mô vay mới & trả gốc rất lớn đòi hỏi dự báo tiền theo tuần/tháng.',
        accent: 'blue',
      },
      {
        label: 'Nguồn vốn DH vượt TSDH',
        value: '16.612.509 triệu đồng',
        delta: 'Hệ số tài trợ DH: 1,55 lần',
        detail: 'Đảm bảo tài trợ ổn định cho hạ tầng viễn thông, cơ sở giáo dục và một phần TSNH mà không ép thanh toán sớm.',
        accent: 'navy',
      },
    ],
    speakerNotes: [
      'Điểm quản trị đặc biệt trong mục 3.2: TIE (17,11 lần) chỉ đo khả năng trả lãi, KHÔNG phản ánh nghĩa vụ trả gốc vay.',
      'Năm 2025, FPT vay mới 43.070.813 triệu đồng và trả nợ gốc 36.890.985 triệu đồng — đòi hỏi duy trì hạn mức ngân hàng dự phòng và quản lý chênh lệch kỳ hạn.',
    ],
  },

  // SLIDE 27: 3.3 BẢNG 3.3 — HIỆU QUẢ QUẢN TRỊ TỒN KHO, CÔNG NỢ & CHU KỲ TIỀN (LIGHT)
  {
    id: 27,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: '3.3. Hiệu quả luân chuyển vốn · Bảng 3.3',
    title: 'Quản trị Hàng tồn kho, Công nợ và Chu kỳ Chuyển đổi Tiền (CCC)',
    subtitle: 'Tồn kho tinh gọn còn 16,72 ngày, nhưng kỳ thu tiền khách hàng tăng lên 60,57 ngày năm 2025 đẩy CCC lên 43,20 ngày.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu', '2021', '2022', '2023', '2024', '2025'],
        rows: [
          ['Vòng quay hàng tồn kho (vòng)', '15,75', '15,46', '18,15', '22,69', '21,84'],
          ['Số ngày lưu kho DIO (ngày)', '23,18', '23,61', '20,11', '16,08', '16,72'],
          ['Vòng quay phải thu ngắn hạn (vòng)', '5,42', '5,72', '5,79', '5,97', '5,44'],
          ['Kỳ thu tiền — phải thu NH (ngày)', '67,29', '63,80', '63,05', '61,14', '67,11'],
          ['Vòng quay phải thu khách hàng (vòng)', '6,06', '6,20', '6,17', '6,41', '6,03'],
          ['Kỳ thu tiền khách hàng DSO (ngày)', '60,27', '58,89', '59,13', '56,90', '60,57'],
          ['Vòng quay phải trả người bán (vòng)', '7,74', '8,84', '11,11', '11,14', '10,71'],
          ['Kỳ trả tiền người bán DPO (ngày)', '47,15', '41,30', '32,84', '32,76', '34,09'],
          ['Chu kỳ hoạt động theo PTKH (ngày)', '83,45', '82,51', '79,24', '72,98', '77,29'],
          ['Chu kỳ chuyển đổi tiền CCC (ngày)', '36,30', '41,20', '46,40', '40,23', '43,20'],
        ],
        highlightCol: 5,
        highlightRows: [1, 5, 8, 9],
        compact: true,
        footnote: 'Nguồn: Bảng 3.3 — Tính toán từ BCTC hợp nhất FPT 2021–2025 (quy ước 365 ngày; Chu kỳ HĐ = DIO + DSO; CCC = Chu kỳ HĐ − DPO).',
      },
      summaryPoints: [
        'Tồn kho dịch vụ nhỏ (16,72 ngày năm 2025); trọng tâm quản trị nằm ở thiết bị, vật tư dự án và công việc dở dang.',
        'DSO khách hàng bật tăng từ 56,90 (2024) lên 60,57 ngày (2025) do phải thu khách hàng tăng 20,9% trong khi doanh thu tăng 11,6%.',
        'DPO rút ngắn từ 47,15 xuống 34,09 ngày làm giảm nguồn tài trợ tự phát từ nhà cung cấp (lưu ý giá vốn FPT chủ yếu là nhân công nên chỉ so xu hướng).',
      ],
    },
    speakerNotes: [
      'Đầy đủ 10 dòng Bảng 3.3: phân biệt rõ kỳ thu phải thu ngắn hạn (67,11 ngày) và kỳ thu phải thu khách hàng (60,57 ngày).',
      'Lưu ý phương pháp luận quan trọng trong báo cáo: DPO tính trên giá vốn hàng bán trong khi phần lớn giá vốn FPT là chi phí nhân sự nên chủ yếu dùng để so sánh xu hướng.',
    ],
  },

  // SLIDE 28: 3.3 BIỂU ĐỒ CCC & BẢNG 3.4 HIỆU SUẤT TÀI SẢN (MUTED)
  {
    id: 28,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'data-chart',
    theme: 'muted',
    kicker: '3.3. Diễn biến Chu kỳ Tiền & Bảng 3.4 Hiệu suất Sử dụng Tài sản',
    title: 'Mỗi Ngày Chậm Thu tiền Tương ứng ~192.090 triệu đồng Vốn Lưu động',
    subtitle: 'Vòng quay tổng tài sản giảm từ 0,95 (2024) xuống 0,88 vòng (2025) do tài sản tài chính ngắn hạn và công nợ mở rộng nhanh hơn doanh thu.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'ngày',
        decimals: 2,
        series: [
          {
            name: 'Kỳ thu tiền khách hàng (DSO)',
            color: '#F37021',
            values: [60.27, 58.89, 59.13, 56.9, 60.57],
            unit: 'ngày',
          },
          {
            name: 'Chu kỳ chuyển đổi tiền (CCC)',
            color: '#0066B3',
            values: [36.3, 41.2, 46.4, 40.23, 43.2],
            unit: 'ngày',
          },
          {
            name: 'Kỳ trả tiền người bán (DPO)',
            color: '#0DB14B',
            values: [47.15, 41.3, 32.84, 32.76, 34.09],
            unit: 'ngày',
          },
          {
            name: 'Số ngày lưu kho (DIO)',
            color: '#061B3A',
            values: [23.18, 23.61, 20.11, 16.08, 16.72],
            unit: 'ngày',
          },
        ],
        footnote:
          'Bảng 3.4 — Vòng quay TSCĐ (vòng): 3,81 (2021) · 3,92 (2022) · 4,10 (2023) · 4,42 (2024) · 4,37 (2025) | Vòng quay tổng TS (vòng): 0,75 · 0,84 · 0,94 · 0,95 · 0,88.',
      },
      insights: [
        {
          label: 'Quy mô 1 ngày doanh thu 2025',
          value: '192.090 triệu đồng/ngày',
          text: 'Mỗi ngày chậm thu tiền (70.112.825 / 365) tương ứng ~192.090 triệu đồng vốn lưu động bị giam (chỉ báo VLĐ, không phải nợ xấu).',
          accent: 'orange',
        },
        {
          label: 'Vòng quay TSCĐ (Bảng 3.4)',
          value: '4,37 vòng (2025)',
          text: 'Tăng đều từ 3,81 (2021) lên đỉnh 4,42 vòng (2024) rồi giảm nhẹ về 4,37 vòng (2025) do mở rộng đầu tư hạ tầng mới.',
          accent: 'blue',
        },
        {
          label: 'Vòng quay Tổng tài sản (Bảng 3.4)',
          value: '0,95 → 0,88 vòng',
          text: 'Tài sản bình quân tăng nhanh hơn doanh thu, đặc biệt do khoản ĐTTC ngắn hạn lớn không trực tiếp sinh doanh thu bán hàng.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Kết hợp trực quan biểu đồ các thành phần CCC (Bảng 3.3) với đầy đủ số liệu hiệu suất tài sản (Bảng 3.4).',
      'Hàm ý quản trị: cần tách riêng hiệu suất tài sản hoạt động và tài sản tài chính để đánh giá đúng hiệu quả từng mảng kinh doanh.',
    ],
  },

  // SLIDE 29: 3.4 BẢNG 3.5 — CÁC TỶ SUẤT SINH LỜI & EPS (LIGHT)
  {
    id: 29,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: '3.4. Khả năng sinh lời · Bảng 3.5',
    title: 'ROE Duy trì Vùng Cao 26,73%–28,72%, EPS Tăng Đều Lên 5.216 đồng/cp',
    subtitle: 'Biên LNST đạt đỉnh 16,02% năm 2025, trong khi ROA (14,03%) và ROE (28,27%) lùi nhẹ từ đỉnh 2024 do tài sản bình quân mở rộng nhanh.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu sinh lời', '2021', '2022', '2023', '2024', '2025'],
        rows: [
          ['Biên lợi nhuận gộp (%)', '38,23%', '39,01%', '38,62%', '37,71%', '36,92%'],
          ['Biên lợi nhuận thuần HĐKD (%)', '17,47%', '17,24%', '17,32%', '17,54%', '18,47%'],
          ['Biên lợi nhuận trước thuế (%)', '17,77%', '17,41%', '17,49%', '17,61%', '18,60%'],
          ['Biên lợi nhuận sau thuế — ROS (%)', '15,00%', '14,75%', '14,80%', '15,00%', '16,02%'],
          ['ROA (LNST / TS bình quân) (%)', '11,21%', '12,32%', '13,92%', '14,25%', '14,03%'],
          ['ROE (LNST / VCSH bình quân) (%)', '26,73%', '27,76%', '28,17%', '28,72%', '28,27%'],
          ['ROE cổ đông công ty mẹ (%)', '25,75%', '27,24%', '28,10%', '28,69%', '28,29%'],
          ['Tỷ suất sinh lời cơ bản BEP (%)', '14,30%', '15,77%', '17,93%', '17,57%', '17,30%'],
          ['EPS cơ bản (đồng/cp)', '2.367', '2.910', '3.518', '4.292', '5.216'],
        ],
        highlightCol: 5,
        highlightRows: [0, 3, 5, 8],
        compact: true,
        footnote: 'Nguồn: Bảng 3.5 — Tính toán từ BCTC hợp nhất FPT giai đoạn 2021–2025.',
      },
      summaryPoints: [
        'ROS năm 2025 lập đỉnh 16,02% dù biên gộp giảm 3 năm (39,01% → 36,92%), nhờ tỷ trọng CP quản lý giảm cùng lãi TC ròng và lãi CTLK tăng.',
        'ROA tăng liên tục 2021–2024 (11,21% → 14,25%) rồi giảm nhẹ còn 14,03% năm 2025; BEP giảm từ đỉnh 17,93% (2023) xuống 17,30% (2025).',
        'ROE cổ đông công ty mẹ đạt 28,29% và EPS tăng đều cả 5 năm (2.367 → 5.216 đồng/cp), cho thấy tăng trưởng lợi nhuận trên cổ phiếu bền bỉ.',
      ],
    },
    speakerNotes: [
      'Đầy đủ toàn bộ 9 tỷ suất sinh lời và EPS trong Bảng 3.5.',
      'Nhấn mạnh điểm quan trọng: dù ROE vẫn ở mức đẳng cấp (>28%), tốc độ mở rộng tài sản bình quân đang khiến ROA, ROE và BEP chững lại nhẹ năm 2025.',
    ],
  },

  // SLIDE 30: 3.5 BIỂU ĐỒ 3.1 & BẢNG 3.6 — CHẤT LƯỢNG DÒNG TIỀN & TỰ TÀI TRỢ (MUTED)
  {
    id: 30,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'data-chart',
    theme: 'muted',
    kicker: '3.5. Chất lượng dòng tiền & tự tài trợ · Biểu đồ 3.1 & Bảng 3.6',
    title: 'Biểu đồ 3.1: So sánh LNST và CFO cùng Áp lực Capex Tăng 55,65%',
    subtitle: 'CFO vượt LNST ở 3/5 năm (2021, 2023, 2024) nhưng giảm dưới LNST năm 2025 (90,24%) khi Capex vọt lên 5.097.919 triệu đồng.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'triệu đồng',
        decimals: 0,
        series: [
          {
            name: 'Lợi nhuận sau thuế (LNST)',
            color: '#0066B3',
            values: [5349301, 6491343, 7788050, 9427423, 11232339],
            unit: 'triệu đồng',
          },
          {
            name: 'Dòng tiền thuần từ HĐKD (CFO)',
            color: '#F37021',
            values: [5839694, 5053832, 9517096, 11703777, 10136044],
            unit: 'triệu đồng',
          },
        ],
        footnote:
          'Bảng 3.6 — CFO/LNST: 109,17% · 77,85% · 122,20% · 124,15% · 90,24% | Capex (triệu đồng): 2.911.001 · 3.215.243 · 3.978.252 · 3.275.312 · 5.097.919 | CFO/Capex: 2,01 · 1,57 · 2,39 · 3,57 · 1,99 lần.',
      },
      insights: [
        {
          label: 'Chất lượng lợi nhuận CFO/LNST',
          value: '90,24% (2025)',
          text: 'Giảm từ 124,15% (2024) về 90,24% (2025) do tăng vốn lưu động và thuế nộp; đáy 5 năm là 77,85% (2022).',
          accent: 'orange',
        },
        {
          label: 'Dòng tiền tự do giản lược (FCF)',
          value: '5.038.125 triệu đồng',
          text: 'Diễn biến 5 năm: 2.928.693 → 1.838.589 → 5.538.844 → 8.428.465 (đỉnh) → 5.038.125 triệu đồng năm 2025.',
          accent: 'blue',
        },
        {
          label: 'Tỷ lệ FCF / Cổ tức đã trả',
          value: '1,10 lần (2025)',
          text: '5 năm: 1,30 · 0,83 (<1 năm 2022) · 1,89 · 2,56 · 1,10 lần. Biên an toàn 2025 hẹp hơn 2024; giải ngân AI/IDC cần gắn hợp đồng đầu ra.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Tái hiện chuẩn Biểu đồ 3.1 từ báo cáo gốc với số liệu triệu đồng chính xác từng chữ số, kèm toàn bộ 6 dòng Bảng 3.6.',
      'Nhấn mạnh khuyến nghị quản trị: lịch chi đầu tư hạ tầng AI, IDC và cơ sở giáo dục cần gắn với hợp đồng đầu ra và ưu tiên dòng tiền hơn chỉ tiêu doanh thu.',
    ],
  },

  // SLIDE 31: 3.6 BẢNG 3.7 — PHÂN TÍCH DUPONT & THAY THẾ LIÊN HOÀN (LIGHT)
  {
    id: 31,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'comparison-grid',
    theme: 'light',
    kicker: '3.6. Phân tích DuPont · Bảng 3.7',
    title: 'Phân rã ROE (DuPont): ROS Kéo Tăng +1,95 đ.%, Vòng quay TS Kéo Giảm −2,41 đ.%',
    subtitle: 'ROE 2021–2024 tăng bền vững dù đòn bẩy giảm (2,38 → 2,01 lần); năm 2025 ROE lùi nhẹ về 28,27% hoàn toàn do suy giảm vòng quay tổng tài sản.',
    comparison: {
      columns: [
        {
          heading: 'Bảng 3.7 — Chuỗi 3 Nhân tố DuPont (2021–2025)',
          subheading: 'ROE = ROS × Vòng quay tổng TS × Hệ số nhân VCSH',
          accent: 'blue',
          rows: [
            {
              label: 'Biên lợi nhuận sau thuế (ROS)',
              value: '15,00% → 16,02%',
              note: '5 năm: 15,00% · 14,75% · 14,80% · 15,00% · 16,02% (đạt đỉnh năm 2025).',
            },
            {
              label: 'Vòng quay tổng tài sản',
              value: '0,75 → 0,95 → 0,88',
              note: '5 năm: 0,75 · 0,84 · 0,94 · 0,95 (đỉnh 2024) · 0,88 vòng (giảm năm 2025).',
            },
            {
              label: 'Hệ số nhân VCSH bình quân',
              value: '2,38 → 2,01 lần',
              note: '5 năm: 2,38 · 2,25 · 2,02 · 2,01 · 2,01 lần (đòn bẩy thấp và rất ổn định).',
            },
            {
              label: 'ROE theo mô hình DuPont',
              value: '26,73% → 28,27%',
              note: '5 năm: 26,73% · 27,76% · 28,17% · 28,72% (đỉnh 2024) · 28,27%.',
            },
          ],
        },
        {
          heading: 'Thay thế Liên hoàn ROE (2025 so với 2024)',
          subheading: 'Biến động ròng ROE: 28,72% → 28,27% (−0,45 đ.%)',
          accent: 'orange',
          rows: [
            {
              label: 'Ảnh hưởng của Biên LNST (ROS)',
              value: '+1,95 đ.%',
              note: 'ROS tăng từ 15,00% lên 16,02% đóng góp tích cực nhất vào ROE.',
            },
            {
              label: 'Ảnh hưởng Vòng quay tổng tài sản',
              value: '−2,41 đ.%',
              note: 'Vòng quay giảm từ 0,950 xuống 0,876 vòng lấn át toàn bộ mức tăng ROS.',
            },
            {
              label: 'Ảnh hưởng Hệ số nhân VCSH',
              value: '0,00 đ.%',
              note: 'Đòn bẩy tài chính gần như không đổi ở mức 2,01 lần.',
            },
            {
              label: 'Giải pháp giữ vững ROE bền vững',
              value: 'Năng suất & Công suất',
              note: 'Nâng biên dự án, tăng khai thác tài sản mới, kiểm soát tiền gửi & công nợ.',
            },
          ],
        },
      ],
      keyTakeaway:
        'Không tăng vay để cải thiện ROE khi vòng quay tài sản đang suy giảm — điều này sẽ làm tăng độ nhạy với lãi suất và rủi ro dòng tiền mà không giải quyết hiệu quả khai thác tài sản.',
    },
    speakerNotes: [
      'Giai đoạn 2022–2023 là minh chứng quản trị tài chính tích cực: hệ số nhân vốn giảm từ 2,38 xuống 2,02 lần nhưng ROE vẫn tăng nhờ vòng quay tài sản tăng từ 0,75 lên 0,94 vòng.',
      'Phân tích thay thế liên hoàn năm 2025 chỉ rõ thủ phạm duy nhất kéo ROE giảm là vòng quay tài sản (−2,41 đ.%).',
    ],
  },

  // SLIDE 32: 3.7 ĐÁNH GIÁ CHUNG NĂNG LỰC TÀI CHÍNH (MUTED)
  {
    id: 32,
    chapterNumber: 3,
    chapterTitle: 'Phân tích Năng lực Tài chính',
    layout: 'quote',
    theme: 'muted',
    kicker: '3.7. Đánh giá chung năng lực tài chính',
    title: 'Nền tảng Tự chủ Tài chính Vững mạnh Song hành 4 Cảnh báo Năm 2025',
    quote: {
      statement:
        'FPT sở hữu nền tảng tự chủ tài chính nổi bật với ROE 26,7%–28,7%, hệ số nợ ổn định ~50%, vốn lưu động ròng dương lớn và vị thế tiền ròng +19.079.605 triệu đồng — đủ lực tài trợ hạ tầng AI và trung tâm dữ liệu.',
      attribution: 'Đánh giá tổng hợp Câu 3 · Cầu nối sang Phân tích Cạnh tranh (Câu 4) & Quản trị Rủi ro (Câu 5)',
      pillars: [
        {
          title: 'Biên gộp & Hiệu suất TS giảm',
          detail: 'Biên lợi nhuận gộp giảm năm thứ 3 liên tiếp (39,01% → 36,92%); vòng quay tổng tài sản lùi từ 0,95 xuống 0,88 vòng.',
          accent: 'orange',
        },
        {
          title: 'Công nợ & Độ trễ Dòng tiền',
          detail: 'Kỳ thu tiền khách hàng kéo dài lên 60,57 ngày; CFO/LNST giảm từ 124,15% còn 90,24% — lợi nhuận tăng nhưng chuyển thành tiền chậm lại.',
          accent: 'blue',
        },
        {
          title: 'Tập trung Kỳ hạn Vay ngắn',
          detail: 'Vay ngắn hạn chiếm 90,97% tổng dư nợ vay (19.169.698 / 21.073.488 triệu đồng), cần kỷ luật quản trị kỳ hạn và dòng tiền.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Tổng kết cân bằng cả hai mặt điểm mạnh và điểm cần lưu ý của Câu 3.',
      'Chuyển mạch tự nhiên sang Câu 4 để lý giải nguyên nhân thị trường/cạnh tranh phía sau diễn biến biên gộp và hiệu quả từng khối.',
    ],
  },

  // SLIDE 33: CHAPTER 4 DIVIDER (DARK)
  {
    id: 33,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'section-divider',
    theme: 'dark',
    kicker: 'Câu 4 · Môi trường Ngành, Đối thủ & Động lực Lợi nhuận',
    title: 'Lợi thế Ngành, Đối thủ Cạnh tranh và Ảnh hưởng đến Lợi nhuận',
    subtitle: 'Lấy năm 2025 làm năm cơ sở kết hợp mô hình 5 áp lực Porter, cầu nối LNTT 2024–2025 và cập nhật tách hợp nhất FPT Telecom 10T/2026.',
    sectionMeta: {
      chapterIndex: '04',
      sectionBadge: 'Bảng 4.1 – 4.10 · Cập nhật 10T/2026',
      topics: [
        '4.1 & 4.2. Lợi thế ngành 3 lĩnh vực, cơ cấu khối (Bảng 4.1) & lợi thế cạnh tranh',
        '4.3. Ma trận đối thủ 6 phân khúc, đối chiếu quy mô, thị phần & 5 áp lực Porter',
        '4.4. Tác động đến lợi nhuận: CNTT quốc tế vs nội địa & Cầu nối LNTT (Bảng 4.7)',
        '4.5 & 4.6. Cập nhật tách hợp nhất FPT Telecom, KQKD 10T/2026 & Kết luận',
      ],
    },
    speakerNotes: [
      'Câu 4 đánh giá riêng từng ngành FPT tham gia thay vì gộp chung, phân biệt rạch ròi lợi thế ngành (chung) và lợi thế cạnh tranh (riêng của FPT).',
      'Cập nhật đặc biệt diễn biến kế toán từ 01/01/2026 đối với FPT Telecom và kết quả 10 tháng 2026.',
    ],
  },

  // SLIDE 34: 4.1 LỢI THẾ NGÀNH & CƠ HỘI PHÁT TRIỂN (LIGHT)
  {
    id: 34,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'interactive-tabs',
    theme: 'light',
    kicker: '4.1. Lợi thế ngành và cơ hội phát triển theo từng lĩnh vực',
    title: 'Cơ hội Tăng trưởng và Giới hạn Thị trường tại 3 Ngành FPT Tham gia',
    subtitle: 'Lợi thế ngành tạo điều kiện thuận lợi chung; chuyển hóa thành lợi nhuận bền vững phụ thuộc năng lực cạnh tranh riêng của doanh nghiệp.',
    tabs: [
      {
        id: 'it-ai',
        label: '4.1.1. CNTT, CĐS & AI',
        metricLabel: 'Công nghiệp Công nghệ số VN 2025',
        metricValue: '~215 tỷ USD (+36% YoY)',
        summary: 'Nhu cầu hiện đại hóa hệ thống, Cloud, dữ liệu, an ninh mạng và AI mở rộng dư địa dịch vụ CNTT trong nước và thuê ngoài quốc tế.',
        bullets: [
          'Theo Bộ KH&CN (CafeF, 2026), doanh thu công nghiệp công nghệ số Việt Nam 2025 đạt ~215 tỷ USD (+36%) — lưu ý chỉ báo này gồm cả phần cứng, điện tử.',
          'Thị trường thuê ngoài CNTT quốc tế tạo cơ hội nhờ khả năng cung ứng nhân lực kỹ thuật và chi phí cạnh tranh.',
          'Tuy nhiên, nhu cầu lớn không tự động tạo hợp đồng có lãi: ngân sách khách hàng, áp lực giá và tiến độ nghiệm thu quyết định biên thực tế.',
        ],
        accent: 'blue',
        imageKey: 'aiFactory',
      },
      {
        id: 'telecom-idc',
        label: '4.1.2. Viễn thông & Hạ tầng số',
        metricLabel: 'Tổng công suất IDC VN (12/2025)',
        metricValue: '104 MW · Cáp quang 87,6%',
        summary: 'Internet thuê bao tạo nguồn thu định kỳ; dữ liệu và AI thúc đẩy IDC & Cloud, nhưng thị trường băng rộng hộ gia đình đã gần bão hòa.',
        bullets: [
          'Theo MBS (2025) dẫn số liệu CBRE, tổng công suất trung tâm dữ liệu đang vận hành tại Việt Nam đạt ~104 MW tại tháng 12/2025.',
          'Theo FPTS (2025), tỷ lệ hộ gia đình dùng cáp quang cuối 2025 đạt ~87,6%; tăng trưởng thuê bao toàn ngành chỉ còn ~3–4%/năm.',
          'Dư địa thuê bao mới thu hẹp buộc cạnh tranh dịch chuyển sang giữ khách hàng, chất lượng dịch vụ và doanh thu bình quân thuê bao (ARPU).',
        ],
        accent: 'orange',
        imageKey: 'telecomDataCenter',
      },
      {
        id: 'edu-hr',
        label: '4.1.3. Giáo dục & Nguồn nhân lực',
        metricLabel: 'Động lực đào tạo công nghệ',
        metricValue: 'AI · Dữ liệu · Bán dẫn',
        summary: 'Nhu cầu kỹ sư AI, dữ liệu, bán dẫn và an ninh mạng mở rộng thị trường đào tạo gắn kết trực tiếp với doanh nghiệp.',
        bullets: [
          'FPT có ưu thế kết nối chương trình đào tạo thực tiễn với hệ sinh thái công nghệ nội bộ (FPT, 2026a).',
          'Đ đặc thù ngành đòi hỏi vốn đầu tư cơ sở vật chất lớn, đội ngũ giảng viên chất lượng và thời gian hoàn vốn dài.',
          'Hiệu quả sinh lời phụ thuộc trực tiếp vào quy mô tuyển sinh, chất lượng đầu ra và tỷ lệ khai thác công suất cơ sở đào tạo.',
        ],
        accent: 'green',
        imageKey: 'education',
      },
    ],
    speakerNotes: [
      'Bám sát từng số liệu dẫn chứng mục 4.1: 215 tỷ USD (+36%, CafeF 2026), 104 MW IDC (MBS/CBRE 12/2025), cáp quang 87,6% và tăng trưởng thuê bao 3–4%/năm (FPTS 2025).',
      'Nhấn mạnh tính phản biện học thuật: không đánh đồng tổng doanh thu công nghiệp công nghệ số (gồm phần cứng) với thị trường mục tiêu của FPT.',
    ],
  },

  // SLIDE 35: 4.2.1 BẢNG 4.1 — KẾT QUẢ KINH DOANH THEO KHỐI NĂM 2025 (MUTED)
  {
    id: 35,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'data-chart',
    theme: 'muted',
    kicker: '4.2.1. Cơ cấu doanh thu và khả năng sinh lời theo khối · Bảng 4.1',
    title: 'Công nghệ Dẫn đầu Doanh thu (63,4%), Viễn thông Vượt trội Biên LNTT (22,4%)',
    subtitle: 'Toàn Tập đoàn 2025 đạt 70.112.825 triệu đồng doanh thu và 13.043.633 triệu đồng LNTT (biên 18,6%).',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['Công nghệ', 'Viễn thông', 'Giáo dục, ĐT & Khác'],
        yAxisUnit: 'triệu đồng',
        decimals: 0,
        series: [
          {
            name: 'Doanh thu 2025',
            color: '#0066B3',
            values: [44475000, 19507000, 6132000],
            unit: 'triệu đồng',
          },
          {
            name: 'LNTT 2025',
            color: '#F37021',
            values: [5907000, 4364000, 2773000],
            unit: 'triệu đồng',
          },
        ],
        footnote:
          'Nguồn: Bảng 4.1 — FPT (2026a). Toàn Tập đoàn: DT 70.112.825 (100%), LNTT 13.043.633 (Biên 18,6%, 100%). FPT Retail là CTLK không cộng toàn bộ DT vào BCTC hợp nhất.',
      },
      insights: [
        {
          label: 'Khối Công nghệ (63,4% DT)',
          value: '44.475.000 triệu đồng',
          text: 'Tạo 5.907.000 triệu đồng LNTT (45,3% tổng LNTT tập đoàn), biên LNTT đạt 13,3%.',
          accent: 'blue',
        },
        {
          label: 'Khối Viễn thông (27,8% DT)',
          value: 'Biên LNTT 22,4%',
          text: 'Doanh thu 19.507.000 triệu đồng nhưng đóng góp tới 33,5% tổng LNTT (4.364.000 triệu đồng) nhờ biên sinh lời cao.',
          accent: 'orange',
        },
        {
          label: 'Giáo dục, ĐT & Khác (8,8% DT)',
          value: 'Biên 45,2% (gồm đầu tư)',
          text: 'DT 6.132.000, LNTT 2.773.000 (21,3% LNTT); bao gồm lãi đầu tư & hoạt động khác — không được hiểu là biên riêng của giáo dục.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Đầy đủ số liệu Bảng 4.1 theo đơn vị triệu đồng: làm rõ vai trò khác nhau của 3 khối (Công nghệ tạo quy mô, Viễn thông tạo biên ổn định).',
      'Lưu ý phạm vi hợp nhất kế toán: các công ty liên kết như FPT Retail không cộng doanh thu vào doanh thu hợp nhất FPT.',
    ],
  },

  // SLIDE 36: 4.2.2 CÁC LỢI THẾ CẠNH TRANH CHỦ YẾU CỦA FPT (LIGHT)
  {
    id: 36,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'split-image',
    theme: 'light',
    kicker: '4.2.2. Các lợi thế cạnh tranh chủ yếu',
    title: 'Ba Trụ cột Lợi thế Cạnh tranh: Quốc tế hóa, Dịch vụ Đồng bộ & Hệ sinh thái',
    subtitle: 'Năm 2025, dịch vụ CNTT nước ngoài ghi nhận giá trị ký mới 40.636.000 triệu đồng (+23,2%) và thắng 26 dự án quy mô trên 10 triệu USD.',
    splitMedia: {
      imageKey: 'globalEngineers',
      imageCaption: 'Đội ngũ kỹ sư công nghệ toàn cầu FPT — Triển khai dự án quy mô lớn đa quốc gia',
      imagePosition: 'left',
      bullets: [
        {
          heading: 'Năng lực thực hiện dự án quốc tế quy mô lớn',
          text: 'Kinh nghiệm triển khai, vận hành và bảo mật đa quốc gia: DT CNTT nước ngoài 35.382.000 triệu đồng, ký mới 40.636.000 triệu đồng (+23,2%), thắng 26 dự án >10 triệu USD (lưu ý: giá trị ký mới chưa phải doanh thu đã ghi nhận).',
        },
        {
          heading: 'Danh mục dịch vụ đồng bộ & tích hợp AI',
          text: 'Cung cấp trọn gói từ tư vấn, phát triển, tích hợp đến vận hành nền tảng số; bán chéo giúp giảm chi phí tìm khách mới, chuyển sang dịch vụ quản trị trọn gói và ứng dụng AI nâng năng suất.',
        },
        {
          heading: 'Hệ sinh thái Đào tạo – Công nghệ – Hạ tầng',
          text: 'Liên kết hỗ trợ cung ứng nhân lực và triển khai giải pháp tổng thể; tuy nhiên lợi thế quy mô chỉ thành hiện thực nếu tỷ lệ sử dụng nhân sự, công suất tài sản cao và kiểm soát tốt vốn đầu tư.',
        },
      ],
      callout: {
        label: 'Giá trị ký mới CNTT nước ngoài 2025',
        value: '40.636.000 triệu đồng (+23,2%)',
        accent: 'green',
      },
    },
    speakerNotes: [
      'Nêu đủ 3 nhóm lợi thế cạnh tranh trong mục 4.2.2 cùng điều kiện đi kèm để lợi thế chuyển thành lợi nhuận thực.',
      'Nhấn mạnh điểm kế toán quan trọng: giá trị ký mới (backlog) 40.636.000 triệu đồng giúp ổn định nguồn việc nhưng không phải doanh thu đã ghi nhận ngay trong năm.',
    ],
  },

  // SLIDE 37: 4.3 BẢNG 4.2 — MA TRẬN ĐỐI THỦ 6 PHÂN KHÚC (MUTED)
  {
    id: 37,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'ecosystem-matrix',
    theme: 'muted',
    kicker: '4.3. Đối thủ cạnh tranh trong nước và quốc tế · Bảng 4.2',
    title: 'Ma trận Nhận diện Đối thủ theo 6 Phân khúc & Cơ chế Tác động',
    subtitle: 'Xác định đối thủ dựa trên giao thoa sản phẩm, khách hàng và thị trường; tách bạch IDC (trung tâm dữ liệu) và Cloud (điện toán đám mây).',
    matrix: {
      table: {
        headers: ['Phân khúc', 'Đối thủ tiêu biểu', 'Áp lực cạnh tranh và hệ quả tài chính'],
        rows: [
          ['CNTT trong nước', 'CMC, Viettel Solutions, VNPT-IT, TMA, MISA', 'Cạnh tranh dự án, giá đấu thầu, chuyên môn và điều khoản nghiệm thu; có thể làm giảm biên hợp đồng.'],
          ['CNTT quốc tế', 'TCS, Infosys, Accenture, NTT DATA, Cognizant, Wipro', 'Quy mô, năng lực tư vấn và mạng khách hàng toàn cầu; sức ép trực tiếp lên đơn giá, năng suất và nhân sự.'],
          ['Internet cố định', 'Viettel Telecom, VNPT; CMC (khách hàng DN)', 'Cạnh tranh giá cước, vùng phủ và chất lượng; ảnh hưởng tăng trưởng thuê bao, ARPU và chi phí giữ khách.'],
          ['Nội dung số, Smart Home', 'Viettel, VNPT, Netflix, nền tảng video & camera', 'Cạnh tranh thời gian sử dụng, gói dịch vụ, chi phí bản quyền và giá thiết bị đầu cuối.'],
          ['IDC / Cloud', 'IDC: Viettel IDC, VNPT, CMC, VNG | Cloud: AWS, Azure, Google Cloud, CMC, VNG', 'Cạnh tranh công suất, tiêu chuẩn, giá và hệ sinh thái nền tảng; các hyperscaler đồng thời là đối tác tích hợp.'],
          ['Giáo dục', 'RMIT, VinUni, ĐH CMC, trường công lập CNTT; Vinschool (phổ thông)', 'Cạnh tranh tuyển sinh, học phí và giảng viên; tác động tỷ lệ lấp đầy và gánh nặng chi phí cố định.'],
        ],
        compact: true,
        footnote: 'Nguồn: Bảng 4.2 — Nhóm 5 tổng hợp theo sự giao thoa sản phẩm, khách hàng và thị trường của FPT.',
      },
      summaryPoints: [
        'Không coi mọi hoạt động của một tập đoàn đối thủ là cạnh tranh trực tiếp với FPT — cần so chiếu đúng từng phân khúc dịch vụ.',
        'Phân biệt rõ IDC và Cloud: các hyperscaler (AWS, Azure, Google Cloud) vừa cạnh tranh hạ tầng vừa là đối tác tích hợp quan trọng của FPT.',
        'Tại xuất khẩu CNTT (>50% doanh thu), đối thủ quyết định biên lợi nhuận là các tên tuổi toàn cầu như TCS, Infosys, Accenture và NTT DATA.',
      ],
    },
    speakerNotes: [
      'Đầy đủ 6 phân khúc và toàn bộ danh sách đối thủ trong Bảng 4.2.',
      'Giải thích quan hệ kép (vừa cạnh tranh vừa hợp tác) với các hyperscaler đám mây toàn cầu.',
    ],
  },

  // SLIDE 38: 4.3.1 BẢNG 4.3 — ĐỐI CHIẾU QUY MÔ ĐỐI THỦ ĐẠI DIỆN (LIGHT)
  {
    id: 38,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'comparison-grid',
    theme: 'light',
    kicker: '4.3.1. Đối chiếu quy mô đối thủ đại diện (rút gọn) · Bảng 4.3',
    title: 'So sánh Tham khảo Cấp Tập đoàn: FPT, Viettel và CMC (triệu đồng)',
    subtitle: 'Viettel vượt trội về quy mô hạ tầng viễn thông, trong khi CMC giao thoa gần với dịch vụ CNTT; FPT giữ vị thế cân bằng giữa quy mô và biên LNTT 18,6%.',
    comparison: {
      columns: [
        {
          heading: 'Bảng 4.3 — Quy mô & Biên LNTT Tập đoàn (triệu đồng)',
          subheading: 'Nguồn: FPT (2026a), VCCI (2026), Stockbiz (2026)',
          accent: 'blue',
          rows: [
            {
              label: 'FPT (Kỳ 01–12/2025)',
              value: '70.112.825',
              note: 'LNTT: 13.043.633 triệu đồng · Biên LNTT: 18,6% (dẫn đầu xuất khẩu CNTT Việt Nam).',
            },
            {
              label: 'Viettel (Kỳ 01–12/2025)',
              value: '220.400.000',
              note: 'LNTT ước tính: 56.800.000 triệu đồng · Biên LNTT: 25,8% (ưu thế hạ tầng viễn thông).',
            },
            {
              label: 'CMC / CMG (04/2025–03/2026)',
              value: '9.561.000',
              note: 'LNTT: 611.436 triệu đồng · Biên LNTT: 6,4% (giao thoa gần ở dịch vụ CNTT & hạ tầng số).',
            },
          ],
        },
        {
          heading: 'Lưu ý Phương pháp So sánh Cạnh tranh',
          subheading: 'Tránh xếp hạng cơ học theo quy mô toàn tập đoàn',
          accent: 'orange',
          rows: [
            {
              label: 'Khác biệt cơ cấu ngành',
              value: 'So theo dịch vụ',
              note: 'Viettel mang tỷ trọng viễn thông/quốc phòng lớn; nên so sánh theo giá, thị phần và biên từng mảng.',
            },
            {
              label: 'Nhóm đối thủ xuất khẩu CNTT',
              value: 'TCS · Infosys · NTT',
              note: 'Đây là nhóm cạnh tranh trực tiếp nhất ở mảng mang về hơn 50% doanh thu hợp nhất 2025 của FPT.',
            },
            {
              label: 'Khác biệt niên độ kế toán',
              value: 'Lưu ý kỳ báo cáo',
              note: 'CMC kết thúc niên độ tháng 03; số liệu Viettel là mức ước tính do doanh nghiệp công bố đầu 2026.',
            },
          ],
        },
      ],
      keyTakeaway:
        'So sánh cạnh tranh hữu ích nhất cho nhà quản trị FPT là đối chiếu đơn giá, năng suất kỹ sư, thị phần băng rộng/IDC và biên lợi nhuận ở cấp độ từng dịch vụ thay vì chỉ nhìn tổng doanh thu tập đoàn.',
    },
    speakerNotes: [
      'Đầy đủ số liệu Bảng 4.3 đã quy đổi nhất quán sang triệu đồng: FPT 70.112.825, Viettel 220.400.000 (LNTT ước 56.800.000), CMC 9.561.000 (LNTT 611.436).',
      'Nhấn mạnh biên LNTT của FPT (18,6%) cao gần gấp 3 lần CMC (6,4%) nhờ quy mô xuất khẩu phần mềm và biên viễn thông tốt.',
    ],
  },

  // SLIDE 39: 4.3.2 BẢNG 4.4 — THỊ PHẦN BĂNG RỘNG CỐ ĐỊNH & TƯƠNG QUAN IDC (MUTED)
  {
    id: 39,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'data-chart',
    theme: 'muted',
    kicker: '4.3.2. Thị trường cạnh tranh · Bảng 4.4 (FPTS 2025; TelecomLead 2026)',
    title: 'Thị phần Băng rộng Cố định: FPT Đi ngang 17,5%, Viettel Mở rộng lên 44,5%',
    subtitle: 'Viettel và VNPT nắm vị trí thống lĩnh thị trường (Báo ĐT Chính phủ, 2025); ở mảng IDC, FPT Telecom đứng thứ tư về tương quan thị phần (11%).',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: '%',
        decimals: 1,
        series: [
          {
            name: 'Viettel (+5,3 đ.%)',
            color: '#F37021',
            values: [39.2, 39.3, 43.0, 43.6, 44.5],
            unit: '%',
          },
          {
            name: 'VNPT (−3,9 đ.%)',
            color: '#0066B3',
            values: [39.7, 38.7, 37.5, 36.6, 35.8],
            unit: '%',
          },
          {
            name: 'FPT Telecom (+1,5 đ.%)',
            color: '#0DB14B',
            values: [16.0, 17.9, 17.0, 17.5, 17.5],
            unit: '%',
          },
        ],
        footnote:
          'Nguồn: Bảng 4.4 — FPTS (2025); TelecomLead (2026). Tương quan IDC 12/2025 (MBS dẫn CBRE): Viettel IDC 41%, VNPT 24%, CMC Telecom 12%, FPT Telecom 11%, VNG Cloud 9%.',
      },
      insights: [
        {
          label: 'Thị phần FPT Telecom',
          value: '17,5% (+1,5 đ.%)',
          text: 'Cải thiện so với 2021 (16,0%) nhưng đi ngang trong năm 2025; giảm giá để giành khách dễ bào mòn ARPU và biên lợi nhuận.',
          accent: 'green',
        },
        {
          label: 'Thống lĩnh thị trường',
          value: 'Viettel 44,5% · VNPT 35,8%',
          text: 'Hai nhà mạng thống lĩnh chiếm 80,3% thị phần băng rộng cố định; riêng Viettel tăng liên tục +5,3 đ.% từ 2021.',
          accent: 'orange',
        },
        {
          label: 'Tương quan IDC (MBS/CBRE 12/2025)',
          value: 'FPT Telecom 11%',
          text: 'Đứng sau Viettel IDC (41%), VNPT (24%), CMC (12%). Nguồn không nêu rõ mẫu số ⇒ cần thận trọng mở rộng hạ tầng trước khi có khách thuê.',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Đầy đủ số liệu Bảng 4.4 từ 2021 đến 2025 và dẫn chứng tương quan IDC của MBS/CBRE tháng 12/2025.',
      'Chú ý chi tiết thận trọng học thuật: báo cáo gốc nhấn mạnh nguồn MBS/CBRE không nêu rõ mẫu số của biểu đồ IDC nên không suy diễn thành thị phần doanh thu hay công suất.',
    ],
  },

  // SLIDE 40: 4.3.2 BẢNG 4.5 — NĂM ÁP LỰC CẠNH TRANH PORTER (LIGHT)
  {
    id: 40,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: '4.3.2. Phân tích cấu trúc ngành theo M. Porter · Bảng 4.5',
    title: 'Đánh giá Năm Áp lực Cạnh tranh trên 3 Lĩnh vực Hoạt động của FPT',
    subtitle: 'Áp lực đối thủ hiện hữu ở mức Cao trên cả 3 ngành; riêng Công nghệ chịu thêm áp lực Cao từ khách hàng, nhân lực/GPU và sản phẩm thay thế AI.',
    matrix: {
      table: {
        headers: ['Áp lực cạnh tranh', 'Công nghệ', 'Viễn thông / IDC', 'Giáo dục'],
        rows: [
          ['Đối thủ hiện hữu', 'Cao: nhiều nhà cung cấp, đấu thầu quốc tế', 'Cao: nhà mạng lớn, cạnh tranh giá và công suất', 'Cao: cạnh tranh tuyển sinh và chất lượng'],
          ['Quyền thương lượng khách hàng', 'Cao: ép giá, điều khoản hợp đồng chặt', 'Trung bình–cao: chuyển mạng, so sánh giá', 'Trung bình–cao: so học phí, chất lượng đầu ra'],
          ['Quyền thương lượng nhà cung cấp', 'Cao ở nhân lực hiếm, nền tảng và GPU', 'Trung bình–cao: thiết bị, điện, hạ tầng', 'Trung bình: giảng viên, cơ sở vật chất'],
          ['Nguy cơ đối thủ mới', 'Trung bình: gia nhập phần mềm dễ hơn tư vấn lớn', 'Thấp–trung bình: rào cản vốn, mạng, tiêu chuẩn', 'Trung bình: vốn, quy định pháp lý, uy tín'],
          ['Sản phẩm thay thế', 'Cao ở tác vụ phổ thông: AI, no-code, tự làm', 'Trung bình: kết nối hoặc dịch vụ thay thế', 'Trung bình: đào tạo trực tuyến, chứng chỉ ngắn hạn'],
        ],
        compact: true,
        footnote: 'Nguồn: Bảng 4.5 — Nhóm 5 đánh giá theo mô hình Năm áp lực cạnh tranh của Michael Porter.',
      },
      summaryPoints: [
        'Ngành tăng trưởng nhanh chưa chắc sinh lời cao nếu quyền thương lượng của khách hàng (ép giá) và nhà cung cấp (nhân lực hiếm, GPU) cùng ở mức cao.',
        'Rào cản gia nhập cao ở viễn thông và dự án CNTT phức tạp giúp bảo vệ doanh nghiệp hiện hữu nhưng không loại bỏ sức ép từ đối thủ lớn.',
        'Hàm ý chiến lược: tạo khác biệt ở dịch vụ giá trị cao để bảo vệ giá bán, đồng thời kiểm soát chặt chi phí nhân sự, hạ tầng và giải ngân đầu tư.',
      ],
    },
    speakerNotes: [
      'Đầy đủ 5 áp lực × 3 ngành từ Bảng 4.5 theo mô hình M. Porter.',
      'Nhấn mạnh điểm nóng lớn nhất là Khối Công nghệ khi có tới 4/5 áp lực ở mức Cao (đối thủ, khách hàng, nhà cung cấp nhân lực/GPU, và tác vụ phổ thông bị AI/no-code thay thế).',
    ],
  },
];
