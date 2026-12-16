import type { SlideData } from '../types/presentation';

export const slidesPart3: SlideData[] = [
  // SLIDE 41: 4.4.1 BẢNG 4.6 — CNTT NƯỚC NGOÀI VS CNTT TRONG NƯỚC 2025 (MUTED)
  {
    id: 41,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'comparison-grid',
    theme: 'muted',
    kicker: '4.4.1. Tăng trưởng và chuyển dịch cơ cấu dịch vụ · Bảng 4.6',
    title: 'CNTT Nước ngoài Gánh 92,6% LNTT Công nghệ, Biên Cao gấp 3,2 lần Nội địa',
    subtitle: 'Trong khi CNTT nước ngoài đạt biên LNTT 15,45% (+14,6% LNTT), CNTT trong nước giảm −4,5% LNTT do đầu tư nền tảng chiến lược và AI Factory.',
    comparison: {
      columns: [
        {
          heading: 'Dịch vụ CNTT Nước ngoài (2025)',
          subheading: 'Chiếm 50,5% DT tập đoàn · 92,6% LNTT Khối Công nghệ',
          accent: 'blue',
          rows: [
            {
              label: 'Doanh thu CNTT nước ngoài',
              value: '35.382.000 triệu đồng',
              note: 'Tăng trưởng +14,3% so với cùng kỳ năm 2024 (FPT, 2026a).',
            },
            {
              label: 'LNTT & Biên LNTT',
              value: '5.467.000 · 15,45%',
              note: 'LNTT tăng +14,6%; biên LNTT cao gấp ~3,2 lần mảng CNTT trong nước.',
            },
            {
              label: 'Thị trường Nhật Bản',
              value: '43,7% DT (+25,4%)',
              note: 'Động lực tăng trưởng mạnh nhất, đồng thời tạo rủi ro tập trung thị trường & tỷ giá JPY.',
            },
            {
              label: 'Doanh thu Chuyển đổi số (DX)',
              value: '16.751.000 triệu đồng',
              note: 'Tăng +16,8%, chiếm 47,3% doanh thu CNTT nước ngoài (nâng giá trị hợp đồng).',
            },
          ],
        },
        {
          heading: 'Dịch vụ CNTT Trong nước (2025)',
          subheading: 'Giai đoạn tăng đầu tư hạ tầng chiến lược',
          accent: 'orange',
          rows: [
            {
              label: 'Doanh thu CNTT trong nước',
              value: '9.093.000 triệu đồng',
              note: 'Tăng trưởng +11,5% so với năm 2024.',
            },
            {
              label: 'LNTT & Tăng trưởng LNTT',
              value: '440.790 (−4,5%)',
              note: 'Doanh thu tăng hai chữ số nhưng lợi nhuận trước thuế suy giảm.',
            },
            {
              label: 'Biên lợi nhuận trước thuế',
              value: '4,84%',
              note: 'Chênh lệch tới 10,61 đ.% so với biên lợi nhuận của dịch vụ CNTT nước ngoài.',
            },
            {
              label: 'Nguyên nhân công bố (FPT, 2026a)',
              value: 'Đầu tư AI Factory',
              note: 'Chủ động tăng chi đầu tư nền tảng & hạ tầng chiến lược; cạnh tranh đấu thầu là rủi ro tiềm năng chưa lượng hóa.',
            },
          ],
        },
      ],
      keyTakeaway:
        'Mở rộng quy mô doanh thu không tự động cải thiện biên lợi nhuận cốt lõi (giai đoạn 2021–2025 LN gộp CAGR 17,4% < Doanh thu 18,4%); FPT cần theo dõi chặt lợi nhuận từng hợp đồng thay vì chỉ doanh thu ký mới.',
    },
    speakerNotes: [
      'Đầy đủ số liệu Bảng 4.6 và đoạn phân tích 4.4.1 theo đơn vị triệu đồng (DT nước ngoài 35.382.000, trong nước 9.093.000; LNTT nước ngoài 5.467.000, trong nước 440.790).',
      'Nêu rõ nguyên nhân chính thức FPT công bố về mức giảm LNTT trong nước (−4,5%) là tăng đầu tư nền tảng chiến lược và AI Factory.',
    ],
  },

  // SLIDE 42: 4.4.2 BẢNG 4.7 — CẦU NỐI LNTT WATERFALL 2024 -> 2025 (LIGHT)
  {
    id: 42,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'data-chart',
    theme: 'light',
    kicker: '4.4.2. Phân tích biến động lợi nhuận · Bảng 4.7 (Biểu đồ Cầu nối)',
    title: 'Cầu nối LNTT 2024 → 2025: Lãi Thuần Tài chính Đóng góp 59,8% Mức Tăng',
    subtitle: 'LNTT tăng +1.973.967 triệu đồng (từ 11.069.666 lên 13.043.633), trong đó hoạt động cốt lõi sau CPBH–CPQL chỉ tăng +480.197 triệu đồng.',
    chart: {
      config: {
        kind: 'waterfall',
        labels: ['LNTT 2024', 'Cốt lõi sau CPBH/QL', 'Lãi thuần TC', 'Lãi CTLK', 'LN khác', 'LNTT 2025'],
        yAxisUnit: 'triệu đồng',
        decimals: 0,
        series: [
          {
            name: 'Lợi nhuận trước thuế',
            color: '#0066B3',
            values: [11069666, 480197, 1180905, 265161, 47371, 13043633],
            unit: 'triệu đồng',
          },
        ],
        footnote:
          'Nguồn: Đối chiếu khớp từ Bảng 4.7, Bảng 2.8 và Mục 4.4.2 (BCTC hợp nhất FPT 2024–2025). Chênh lệch làm tròn hợp nhất giữa các dòng thành phần và tổng LNTT năm 2024 là 333 triệu đồng.',
      },
      insights: [
        {
          label: 'Lãi thuần tài chính (+59,8% Δ LNTT)',
          value: '+1.180.905 triệu đồng',
          text: 'Tăng vọt từ 124.202 lên 1.305.107 triệu đồng (DT TC +1.041.407; CP TC giảm 139.498) — động lực kéo LNTT lớn nhất năm 2025.',
          accent: 'green',
        },
        {
          label: 'Lợi nhuận cốt lõi sau CPBH, CPQL',
          value: '+480.197 triệu đồng',
          text: 'Chỉ tăng nhẹ từ 10.508.347 lên 10.988.544 triệu đồng do giá vốn (+5.073.850) và CPBH (+1.446.699; +23,7%) tăng nhanh.',
          accent: 'orange',
        },
        {
          label: 'Lãi CTLK & Lợi nhuận khác',
          value: '+312.532 triệu đồng',
          text: 'Lãi công ty liên doanh, liên kết tăng +265.161 (392.864 → 658.025) và lợi nhuận khác tăng +47.371 (44.586 → 91.957 triệu đồng).',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Số liệu Cầu nối LNTT đã được kiểm tra phép trừ cực kỳ khắt khe từ số gốc 2024 và 2025: Cốt lõi +480.197, Lãi thuần TC +1.180.905 (59,8%), Lãi CTLK +265.161, LN khác +47.371 — khớp tuyệt đối với Bảng 2.8 và đoạn phân tích Mục 4.4.2.',
      'Thông điệp quản trị cốt lõi: gần 60% mức tăng LNTT năm 2025 đến từ thu nhập tài chính, không phải cải thiện biên kinh doanh cốt lõi.',
    ],
  },

  // SLIDE 43: 4.4.2 BẢNG 4.7 & BẢNG 4.8 CHI TIẾT CƠ CẤU CHI PHÍ & BIÊN (MUTED)
  {
    id: 43,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'ecosystem-matrix',
    theme: 'muted',
    kicker: '4.4.2. Đối chiếu Chi tiết Bảng 4.7 & Bảng 4.8 (2024 vs 2025)',
    title: 'Biên Lợi nhuận Cốt lõi Giảm −1,05 đ.% dù Biên LNTT Tăng +0,99 đ.%',
    subtitle: 'Trên BCTC Việt Nam, LN thuần từ HĐKD gồm cả lãi tài chính và lãi CTLK nên cần bóc tách riêng để đánh giá sức mạnh cạnh tranh cốt lõi.',
    matrix: {
      table: {
        headers: ['Khoản mục (triệu đồng)', '2024', '2025', 'Δ tác động LNTT', 'Tỷ trọng 24 → 25 (Δ)'],
        rows: [
          ['Doanh thu thuần', '62.848.794', '70.112.825', '+7.264.031', '100,00% → 100,00%'],
          ['Giá vốn hàng bán', '39.150.446', '44.224.296', '−5.073.850', '62,29% → 63,08% (+0,79)'],
          ['Lợi nhuận gộp', '23.698.348', '25.888.530', '+2.190.182', '37,71% → 36,92% (−0,79)'],
          ['Chi phí bán hàng', '6.115.962', '7.562.661', '−1.446.699', '9,73% → 10,79% (+1,06)'],
          ['Chi phí quản lý DN', '7.074.039', '7.337.325', '−263.286', '11,26% → 10,47% (−0,79)'],
          ['LN gộp trừ CPBH, CPQL (Cốt lõi)', '10.508.347', '10.988.544', '+480.197', '16,72% → 15,67% (−1,05)'],
          ['Doanh thu / Chi phí tài chính', '1.935.749 / 1.811.547', '2.977.156 / 1.672.049', '+1.041.407 / +139.498', 'Chênh +0,20 → +1,87 đ.%'],
          ['Lãi thuần tài chính', '124.202', '1.305.107', '+1.180.905', '+59,8% mức tăng LNTT'],
          ['Lãi công ty liên doanh, liên kết', '392.864', '658.025', '+265.161', '0,62% → 0,94% (+0,32)'],
          ['LN thuần HĐKD / LN khác', '11.025.081 / 44.586', '12.951.676 / 91.957', '+1.926.595 / +47.371', '17,54% → 18,47%'],
          ['Lợi nhuận trước thuế (LNTT)', '11.069.666', '13.043.633', '+1.973.967', '17,61% → 18,60% (+0,99)'],
          ['Lợi nhuận sau thuế (LNST)', '9.427.423', '11.232.339', '+1.804.916', '15,00% → 16,02% (+1,02)'],
        ],
        highlightCol: 3,
        highlightRows: [2, 5, 7, 10, 11],
        numericCols: [1, 2, 3],
        compact: true,
        footnote: 'Nguồn: Bảng 4.7 & Bảng 4.8 (BCTC hợp nhất FPT 2024–2025). Cột Δ đã đối chiếu chuẩn hóa phép trừ khớp 100% với Bảng 2.8 và đoạn phân tích Mục 4.4.2.',
      },
      summaryPoints: [
        'Biên lợi nhuận cốt lõi sau CPBH & CPQL giảm −1,05 đ.% (16,72% → 15,67%) vì biên gộp giảm −0,79 đ.% và CPBH tăng +1,06 đ.% (+23,7%).',
        'Chi phí quản lý tiết giảm −0,79 đ.% (tăng chỉ 263.286 triệu đồng) giúp hãm đà giảm biên cốt lõi nhưng không đủ bù hoàn toàn áp lực giá vốn & bán hàng.',
        'Lưu ý chuẩn mực kế toán VN: không dùng riêng LN thuần HĐKD để khẳng định lợi thế cạnh tranh cốt lõi cải thiện mà phải đánh giá riêng tính bền vững từng nguồn thu.',
      ],
    },
    speakerNotes: [
      'Trình bày đầy đủ từng dòng Bảng 4.7 và Bảng 4.8 sau khi chuẩn hóa nhất quán các phép trừ giữa cột 2024, cột 2025, Bảng 2.8 và phân tích Mục 4.4.2.',
      'Đây là bảng chứng minh rõ nhất sự khác biệt giữa biên lợi nhuận cốt lõi (−1,05 đ.%) và biên LNTT báo cáo (+0,99 đ.%).',
    ],
  },

  // SLIDE 44: 4.4.3 & 4.4.4 BẢNG 4.9 — CƠ CHẾ TÁC ĐỘNG CẠNH TRANH & TỔNG HỢP LỢI NHUẬN (LIGHT)
  {
    id: 44,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: '4.4.3 & 4.4.4. Cơ chế tác động cạnh tranh, AI hai chiều & Dòng tiền · Bảng 4.9',
    title: 'Tổng hợp 7 Yếu tố Ảnh hưởng đến Lợi nhuận và Dòng tiền Tập đoàn',
    subtitle: 'AI giúp năng suất CNTT nước ngoài tăng +8,2% (FPT, 2026a) nhưng cũng gây áp lực đơn giá và đòi hỏi đầu tư GPU; Capex 2025 tăng +55,65%.',
    matrix: {
      table: {
        headers: ['Yếu tố tác động', 'Cơ hội tăng lợi nhuận', 'Rủi ro giảm lợi nhuận'],
        rows: [
          ['Nhu cầu chuyển đổi số', 'Tăng doanh thu, mở rộng hợp đồng dài hạn', 'Khách hàng cắt ngân sách, tiến độ dự án chậm'],
          ['Cạnh tranh giá & nhân lực', 'Thúc đẩy đổi mới, nâng cao năng suất kỹ sư', 'Ép đơn giá, tăng lương kỹ sư và chi phí bán hàng'],
          ['AI và Cloud (tác động 2 chiều)', 'Dịch vụ giá trị cao, tiết kiệm giờ công (+8,2% năng suất)', 'Chi đầu tư GPU, bản quyền, bảo mật; giảm giá dịch vụ cũ'],
          ['Viễn thông / IDC', 'Thuê bao định kỳ, bán kèm, tăng công suất khai thác', 'Giảm ARPU; đòn bẩy khấu hao cao nếu thiếu khách thuê'],
          ['Giáo dục / Hệ sinh thái', 'Chủ động đào tạo nhân lực, bán chéo trong tập đoàn', 'Chi phí cố định lớn nếu tỷ lệ tuyển sinh thấp'],
          ['Thị trường quốc tế', 'Đa dạng khách hàng, tiếp cận hợp đồng >10 triệu USD', 'Rủi ro tỷ giá, tập trung Nhật Bản, cạnh tranh đối thủ lớn'],
          ['Điều khoản hợp đồng', 'Ổn định nguồn việc và dòng tiền dự án', 'Nghiệm thu chậm, thu tiền chậm, tăng chi phí tài trợ'],
        ],
        compact: true,
        footnote: 'Nguồn: Bảng 4.9 & Mục 4.4.3–4.4.4 — FPT (2026a), Nhóm 5 tổng hợp. Hợp đồng cố định sợ vượt giờ; hợp đồng T&M sợ AI giảm số giờ tính phí.',
      },
      summaryPoints: [
        'AI tác động 2 chiều: tăng +8,2% năng suất CNTT nước ngoài không đồng nghĩa tổng chi phí giảm 8,2% — phải đo tiết kiệm ròng sau chi phí công nghệ.',
        'Đòn bẩy hoạt động cao ở Viễn thông/IDC/Giáo dục: mở rộng công suất trước khi có khách thuê sẽ lập tức kéo giảm lợi nhuận do khấu hao.',
        'Kỷ luật vốn (4.4.4): vòng quay TS giảm (0,88), DSO tăng (60,57 ngày), Capex +55,65% ⇒ bắt buộc thẩm định NPV/IRR và kiểm soát công nợ.',
      ],
    },
    speakerNotes: [
      'Tổng hợp đầy đủ 7 hàng Bảng 4.9 kết hợp phân tích sâu cơ chế hợp đồng cố định vs hợp đồng theo thời gian và nguồn lực (T&M) trong kỷ nguyên AI.',
      'Nhắc lại mối liên hệ giữa cạnh tranh điều khoản thanh toán, tăng Capex (+55,65%) và hiệu quả sử dụng vốn ở mục 4.4.4.',
    ],
  },

  // SLIDE 45: 4.5 CẬP NHẬT 2026 — THAY ĐỔI PHƯƠNG PHÁP HỢP NHẤT FPT TELECOM (MUTED)
  {
    id: 45,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'split-image',
    theme: 'muted',
    kicker: '4.5. Cập nhật năm 2026 · Thay đổi phạm vi hợp nhất kế toán',
    title: 'Từ 01/01/2026: Chuyển FPT Telecom sang Phương pháp Vốn Chủ Sở hữu',
    subtitle: 'CBTT ngày 18/03/2026 gắn với chuyển giao quyền đại diện vốn Nhà nước và củng cố vai trò Bộ Công an tại FPT Telecom (FPT, 2026b).',
    splitMedia: {
      imageKey: 'telecomDataCenter',
      imageCaption: 'FPT Telecom chuyển từ công ty con sang công ty liên doanh, liên kết từ 01/01/2026',
      imagePosition: 'right',
      bullets: [
        {
          heading: 'Thay đổi kỹ thuật kế toán hợp nhất',
          text: 'Thay vì hợp nhất toàn bộ (công ty con — cộng gộp doanh thu & lợi nhuận), FPT ghi nhận FPT Telecom theo phương pháp vốn chủ sở hữu (công ty liên doanh, liên kết) theo tỷ lệ sở hữu thực tế.',
        },
        {
          heading: 'Không làm thay đổi LNST cổ đông mẹ & EPS',
          text: 'FPT khẳng định điều chỉnh kế toán này không ảnh hưởng LNST thuộc cổ đông công ty mẹ và EPS; KHÔNG so sánh trực tiếp doanh thu 2026 với mức 70.112.825 triệu đồng của năm 2025.',
        },
        {
          heading: 'Cơ cấu mới & Góc nhìn thận trọng của VCSC',
          text: 'Sau tách doanh thu FPT Telecom, Khối Công nghệ vươn lên chiếm 89% tổng doanh thu Tập đoàn. Chứng khoán Vietcap (VCSC) ghi nhận LNST sau CĐTS 10T/2026 đạt 82% dự báo năm nhưng thận trọng triển vọng sau 2027 (giá bán tại Nhật & tiến độ dự án AI).',
        },
      ],
      callout: {
        label: 'Tỷ trọng Khối Công nghệ (10T/2026)',
        value: '89% Tổng doanh thu Tập đoàn',
        accent: 'blue',
      },
    },
    speakerNotes: [
      'Giải thích chính xác bối cảnh và bản chất kế toán của sự kiện 01/01/2026 (CBTT ngày 18/03/2026).',
      'Khẳng định rõ: doanh thu hợp nhất giảm về mặt danh nghĩa do đổi phạm vi hợp nhất KHÔNG phản ánh sự suy giảm năng lực cạnh tranh của Tập đoàn FPT.',
    ],
  },

  // SLIDE 46: 4.5 BẢNG 4.10 — KẾT QUẢ 10 THÁNG 2026 & 4.6 KẾT LUẬN CÂU 4 (LIGHT)
  {
    id: 46,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: '4.5. Bảng 4.10 (công bố 18/11/2026) & 4.6. Kết luận Câu 4',
    title: 'Kết quả 10 Tháng 2026: LNTT +16,8%, Ký mới +20,8% & AI Bứt phá +50,4%',
    subtitle: 'Tăng trưởng so với cùng kỳ 2025 đã điều chỉnh theo phương pháp VCSH cho FPT Telecom; AI/Data Analytics đạt 3.291.860 triệu đồng.',
    matrix: {
      table: {
        headers: ['Chỉ tiêu 10 tháng 2026 (công bố 18/11/2026)', 'Giá trị 10T/2026 (triệu đồng)', 'Tăng trưởng cùng kỳ (đã ĐC)'],
        rows: [
          ['Doanh thu hợp nhất (sau tách FPT Telecom)', '44.959.000', '+12,5%'],
          ['Lợi nhuận trước thuế (LNTT)', '9.954.000', '+16,8%'],
          ['Doanh thu CNTT nước ngoài', '32.079.000', '+12,2%'],
          ['Doanh thu thị trường Nhật Bản', '14.827.000', '+17,7% (+23,9% theo JPY)'],
          ['Giá trị ký mới CNTT nước ngoài', '40.130.000', '+20,8%'],
          ['Doanh thu AI / Data Analytics', '3.291.860', '+50,4%'],
        ],
        highlightCol: 2,
        highlightRows: [0, 1, 5],
        numericCols: [1, 2],
        footnote: 'Nguồn: Bảng 4.10 — VnEconomy (2026); FPT (2026b). So sánh trên nền 10T/2025 đã điều chỉnh theo phương pháp VCSH với FPT Telecom.',
      },
      summaryPoints: [
        'Hiệu ứng tỷ giá Nhật Bản rõ nét: tăng +23,9% tính bằng đồng Yên (JPY) nhưng chỉ còn +17,7% khi quy đổi ra VND.',
        'AI/Data Analytics tăng mạnh +50,4% (3.291.860 triệu đồng), nhưng doanh thu AI tăng nhanh chưa đồng nghĩa biên lợi nhuận cao ngay lập tức.',
        'Kết luận 4.6: Ưu tiên hàng đầu của FPT là nâng giá trị dịch vụ, bảo vệ biên dự án, kỷ luật đầu tư và chất lượng dòng tiền thay vì chỉ mở rộng doanh thu.',
      ],
    },
    speakerNotes: [
      'Đầy đủ 6 dòng Bảng 4.10 công bố ngày 18/11/2026 với đơn vị triệu đồng chính xác.',
      'Chốt Kết luận 4.6: khả năng chuyển lợi thế ngành và năng lực quốc tế thành lợi nhuận bền vững phụ thuộc vào năng suất, kỷ luật đầu tư và dòng tiền.',
    ],
  },

  // SLIDE 47: CHAPTER 5 DIVIDER (DARK)
  {
    id: 47,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'section-divider',
    theme: 'dark',
    kicker: 'Câu 5 · Nhận diện, Lượng hóa Độ nhạy & Giải pháp Quản trị',
    title: 'Xác định, Phân tích Rủi ro và Đề xuất Giải pháp Quản trị',
    subtitle: 'Hệ thống hóa 5 nhóm rủi ro trọng yếu, kiểm tra độ nhạy tài chính trên nền 2025, mục tiêu đo lường và cơ chế giám sát ba tuyến phòng thủ.',
    sectionMeta: {
      chapterIndex: '05',
      sectionBadge: 'Bảng 5.1 – 5.3 · Kết luận & 17 Tài liệu',
      topics: [
        '5.1 & 5.2. Rủi ro chiến lược, thị trường, AI, nhân lực & thực hiện dự án',
        '5.3 – 5.5. Rủi ro tín dụng, thanh khoản, tỷ giá, lãi suất, đầu tư & an ninh mạng',
        '5.6. Lượng hóa 6 tình huống độ nhạy tài chính trên cơ sở 2025 (Bảng 5.1)',
        '5.7 & 5.8. Mục tiêu quản trị đo lường (Bảng 5.2) & Cơ chế giám sát (Bảng 5.3)',
      ],
    },
    speakerNotes: [
      'Câu 5 chuyển hóa toàn bộ các phát hiện từ Câu 1–4 thành bản đồ rủi ro, kiểm tra độ nhạy định lượng và kế hoạch hành động cụ thể cho ban điều hành.',
    ],
  },

  // SLIDE 48: 5.1 & 5.2 RỦI RO CHIẾN LƯỢC, THỊ TRƯỜNG, AI & NHÂN LỰC – DỰ ÁN (LIGHT)
  {
    id: 48,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'interactive-tabs',
    theme: 'light',
    kicker: '5.1 & 5.2. Rủi ro Chiến lược, Công nghệ AI và Nhân lực – Dự án',
    title: 'Quản trị Chuỗi “Thị trường – Công nghệ AI – Nhân sự – Biên Dự án”',
    subtitle: 'CNTT nước ngoài chiếm ~50% doanh thu (35.382.000 triệu đồng) và nghĩa vụ phải trả người lao động tăng gần gấp đôi lên 5.724.811 triệu đồng.',
    tabs: [
      {
        id: 'strat-market',
        label: '5.1. Chiến lược & Thị trường',
        metricLabel: 'Quy mô CNTT nước ngoài 2025',
        metricValue: '35.382.000 triệu đồng (~50% DT)',
        summary: 'Phụ thuộc chi tiêu CNTT khách hàng và biến động thương mại khiến doanh thu & mức sử dụng nhân lực nhạy cảm khi khách cắt giảm ngân sách.',
        bullets: [
          'Giải pháp: Đa dạng hóa ngành & thị trường, xây dựng kịch bản khách hàng giảm ngân sách 5%–10%, dịch chuyển sang tư vấn, dữ liệu, bảo mật và tích hợp giá trị cao.',
          'Ngưỡng cảnh báo: Kích hoạt rà soát tuyển dụng & đầu tư khi giá trị ký mới giảm 2 quý liên tiếp hoặc biên gộp thấp hơn kế hoạch trước khi lan sang dòng tiền.',
          'Hợp đồng cần quy định chặt phạm vi, quyền sở hữu trí tuệ, tiêu chí nghiệm thu và cơ chế điều chỉnh giá khi phát sinh thay đổi.',
        ],
        accent: 'blue',
        imageKey: 'globalEngineers',
      },
      {
        id: 'tech-ai',
        label: '5.1. Công nghệ & AI Factory',
        metricLabel: 'Rủi ro thương mại hóa AI',
        metricValue: 'Tự động hóa & Khấu hao',
        summary: 'Công cụ AI tự động hóa làm giảm tác vụ lặp lại (đe dọa hợp đồng tính giờ), còn đầu tư công nghệ lệch nhu cầu tạo gánh nặng khấu hao.',
        bullets: [
          'Phân loại dịch vụ có nguy cơ bị AI/no-code thay thế để chuyển dịch mô hình định giá theo giá trị tạo ra thay vì chỉ tính giờ công.',
          'Đầu tư hạ tầng AI (FPT AI Factory) phải gắn trực tiếp với khả năng thương mại hóa và lợi ích đo được, không chạy theo số lượng dự án AI.',
          'Theo dõi đồng thời tỷ lệ thắng thầu, tỷ lệ gia hạn, biên dự án, doanh thu/nhân sự và tỷ lệ sử dụng nguồn lực (utilization).',
        ],
        accent: 'orange',
        imageKey: 'aiFactory',
      },
      {
        id: 'hr-project',
        label: '5.2. Nhân lực & Thực hiện Dự án',
        metricLabel: 'Phải trả người lao động 2021 → 2025',
        metricValue: '2.926.229 → 5.724.811 triệu đồng',
        summary: 'Thiếu kỹ sư AI, dữ liệu, an ninh mạng, ngoại ngữ đẩy chi phí tuyển dụng/lương; sai sót ước lượng dự án giá cố định trực tiếp ăn mòn biên.',
        bullets: [
          'Tuyển dụng bám sát backlog có khả năng thực hiện, dự báo thiếu hụt kỹ năng theo quý, đào tạo lại qua FPT Education và giữ chân chuyên gia chủ chốt.',
          'Kiểm soát dự án bằng ngân sách giờ công, hạn mức chi phí, tiến độ nghiệm thu và phê duyệt thay đổi phạm vi; can thiệp ngay khi biên thực tế thấp hơn kế hoạch.',
          'Gắn chính sách thưởng với lợi nhuận, chất lượng và khả năng thu tiền — tránh ký hợp đồng giá thấp hoặc điều khoản thanh toán bất lợi để chạy doanh số.',
        ],
        accent: 'green',
        imageKey: 'digitalTransform',
      },
    ],
    speakerNotes: [
      'Tổng hợp trọn vẹn hai mục 5.1 và 5.2 với đầy đủ con số định lượng (35.382.000 triệu đồng; phải trả NLĐ 2.926.229 → 5.724.811 triệu đồng; kịch bản giảm ngân sách 5–10%).',
      'Nhấn mạnh điểm quản trị thực tiễn: chính sách thưởng bán hàng phải gắn với thu tiền và biên lợi nhuận thay vì chỉ doanh số.',
    ],
  },

  // SLIDE 49: 5.3 RỦI RO TÍN DỤNG THƯƠNG MẠI VÀ THANH KHOẢN (MUTED)
  {
    id: 49,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'split-image',
    theme: 'muted',
    kicker: '5.3. Rủi ro tín dụng thương mại và thanh khoản',
    title: 'Kiểm soát Tuổi nợ Phải thu & Dự báo Dòng tiền 13 Tuần',
    subtitle: 'Phải thu khách hàng tăng +105,0% (2021–2025) vượt doanh thu (+96,6%); dự phòng khó đòi đạt 586.167 triệu đồng và vay ngắn hạn chiếm 91,0%.',
    splitMedia: {
      imageKey: 'boardroom',
      imageCaption: 'Quản trị công nợ theo tuổi nợ và điều phối thanh khoản tập trung tại Tập đoàn FPT',
      imagePosition: 'right',
      bullets: [
        {
          heading: 'Thực trạng tín dụng & kỳ hạn nợ 2025',
          text: 'DSO tăng lên 60,57 ngày; dự phòng phải thu ngắn hạn khó đòi 586.167 triệu đồng; thanh toán tức thời chỉ 0,25 lần trong khi tổng vay 21.073.488 triệu đồng (91,0% vay NH) tạo rủi ro lệch kỳ hạn tái tài trợ.',
        },
        {
          heading: 'Giải pháp tín dụng thương mại',
          text: 'Thẩm định năng lực tài chính & phân hạng khách hàng; yêu cầu tạm ứng và thanh toán theo mốc nghiệm thu; lập báo cáo tuổi nợ (chưa đến hạn, 1–30, 31–60, 61–90, >90 ngày) với sự phối hợp giữa dự án và tài chính.',
        },
        {
          heading: 'Giải pháp thanh khoản chủ động',
          text: 'Xây dựng dự báo dòng tiền 13 tuần, đối chiếu lịch đáo hạn vay – tiền gửi, duy trì hạn mức dự phòng đa ngân hàng và giới hạn tập trung tiền gửi; ưu tiên thu hồi công nợ trước khi tăng vay khi DSO vượt kế hoạch.',
        },
      ],
      callout: {
        label: 'Dự phòng phải thu NH khó đòi 2025',
        value: '586.167 triệu đồng · DSO 60,57 ngày',
        accent: 'orange',
      },
    },
    speakerNotes: [
      'Đầy đủ tất cả con số và giải pháp chi tiết của mục 5.3: 5 nhóm tuổi nợ, dự báo tiền 13 tuần, hạn mức tín dụng đa ngân hàng và giám sát DSO/CFO hàng tháng.',
    ],
  },

  // SLIDE 50: 5.4 RỦI RO TỶ GIÁ, LÃI SUẤT VÀ ĐẦU TƯ TÀI CHÍNH (LIGHT)
  {
    id: 50,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'comparison-grid',
    theme: 'light',
    kicker: '5.4. Rủi ro tỷ giá, lãi suất và đầu tư tài chính',
    title: 'Phòng ngừa Vị thế Ngoại tệ Ròng, Lãi suất & Danh mục Dự phòng 2.667.028 triệu đồng',
    subtitle: 'Dư nợ vay 2025 tăng +41,0% đẩy chi phí lãi vay lên 809.760 triệu đồng; dự phòng tổn thất đầu tư dài hạn 2025 đạt 2.667.028 triệu đồng.',
    comparison: {
      columns: [
        {
          heading: 'Rủi ro Tỷ giá (JPY, USD, EUR) & Lãi suất',
          subheading: 'Đo theo vị thế ròng & cơ cấu kỳ hạn tái định giá',
          accent: 'blue',
          rows: [
            {
              label: 'Vị thế ngoại tệ ròng',
              value: 'Bù trừ tự nhiên',
              note: 'Không lấy tổng DT nước ngoài làm lỗ dự kiến; lập báo cáo trạng thái theo đồng tiền & thời điểm thanh toán.',
            },
            {
              label: 'Công cụ phòng ngừa phái sinh',
              value: 'Kỳ hạn & Hoán đổi',
              note: 'Dùng hợp đồng kỳ hạn/hoán đổi khi có giao dịch cơ sở (FPT đã áp dụng hoán đổi tiền tệ cho một số khoản vay ngoại tệ).',
            },
            {
              label: 'Chi phí lãi vay 5 năm (triệu đồng)',
              value: '483.996 → 809.760',
              note: 'Chuỗi 5 năm: 483.996 · 645.726 · 832.649 (2023) · 551.639 (2024) · 809.760 (2025).',
            },
            {
              label: 'Cân đối lãi suất & kỳ hạn vay',
              value: 'Vay 2025 +41,0%',
              note: 'Thiết kế tỷ lệ cố định/thả nổi phù hợp; hạn chế dùng vay ngắn hạn tài trợ tài sản dài hạn.',
            },
          ],
        },
        {
          heading: 'Rủi ro Danh mục Đầu tư Tài chính',
          subheading: 'Tiền gửi ngắn hạn lớn & khoản góp vốn dài hạn',
          accent: 'orange',
          rows: [
            {
              label: 'Dự phòng tổn thất ĐT dài hạn 2025',
              value: '2.667.028 triệu đồng',
              note: 'Cho thấy cần rà soát chặt khả năng thu hồi các khoản góp vốn ngoài cốt lõi.',
            },
            {
              label: 'Tác động hai chiều của lãi suất',
              value: 'Tiền gửi vs Vay',
              note: 'Lãi suất tăng vừa tăng chi phí vay vừa tăng thu lãi tiền gửi tái đầu tư; tác động ròng tùy kỳ hạn.',
            },
            {
              label: 'Hạn mức đối tác & nhóm tài sản',
              value: 'Thẩm định độc lập',
              note: 'Giới hạn tỷ trọng đầu tư theo tổ chức và loại công cụ nợ, đo hiệu quả sau chi phí vốn.',
            },
            {
              label: 'Tái cơ cấu & thoái vốn',
              value: 'Tiêu chí kinh tế rõ',
              note: 'Xây dựng kế hoạch tái cơ cấu hoặc thoái vốn dứt khoát đối với khoản đầu tư không đạt ngưỡng hiệu quả.',
            },
          ],
        },
      ],
      keyTakeaway:
        'Kết hợp phòng ngừa tự nhiên (khớp chi phí và doanh thu cùng ngoại tệ), hoán đổi tiền tệ có kiểm soát và kỷ luật thoái vốn các khoản đầu tư kém hiệu quả là chìa khóa bảo vệ lợi nhuận tài chính.',
    },
    speakerNotes: [
      'Đầy đủ chuỗi chi phí lãi vay 5 năm chính xác từng triệu đồng và con số dự phòng tổn thất đầu tư dài hạn 2.667.028 triệu đồng năm 2025.',
      'Nhấn mạnh nguyên tắc đo lường rủi ro tỷ giá theo vị thế ngoại tệ ròng (net exposure) chứ không dùng tổng doanh thu nước ngoài.',
    ],
  },

  // SLIDE 51: 5.5 RỦI RO ĐẦU TƯ DÀI HẠN, AN NINH MẠNG VÀ TUÂN THỦ (MUTED)
  {
    id: 51,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'split-image',
    theme: 'muted',
    kicker: '5.5. Rủi ro đầu tư dài hạn, an ninh mạng và tuân thủ',
    title: 'Kỷ luật Thẩm định NPV/IRR cho Hạ tầng AI–IDC & An toàn Thông tin',
    subtitle: 'Chi đầu tư tài sản dài hạn năm 2025 tăng +55,6% lên 5.097.919 triệu đồng trong khi hiệu suất tài sản giảm — đòi hỏi kiểm soát tốc độ giải ngân và bảo mật.',
    splitMedia: {
      imageKey: 'semiconductorCloud',
      imageCaption: 'Hạ tầng AI Factory, trung tâm dữ liệu IDC và tiêu chuẩn bảo mật dữ liệu quốc tế FPT',
      imagePosition: 'left',
      bullets: [
        {
          heading: 'Kỷ luật thẩm định NPV / IRR chuẩn tài chính',
          text: 'Tính trên dòng tiền tăng thêm sau thuế (vốn ban đầu, VLĐ bổ sung, chi phí vận hành, lá chắn thuế khấu hao, giá trị thu hồi); KHÔNG tính chi phí chìm và KHÔNG trừ lãi vay nếu đã phản ánh trong suất chiết khấu.',
        },
        {
          heading: 'Giải ngân theo mốc hợp đồng & 3 kịch bản',
          text: 'Đánh giá 3 kịch bản nhu cầu, giá dịch vụ và chi phí; giải ngân hạ tầng AI, IDC, cơ sở giáo dục theo mốc hợp đồng & công suất thực tế, kèm tiêu chí dừng hoặc điều chỉnh dự án.',
        },
        {
          heading: 'An ninh mạng, dữ liệu & tuân thủ (FPT, 2026c)',
          text: 'Phân quyền tối thiểu, tách biệt môi trường dev/test/prod, kiểm thử bảo mật trước bàn giao, sao lưu & diễn tập khôi phục định kỳ; đưa chi phí bảo mật vào ngân sách dự án và rà soát luật dữ liệu, thuế, bản quyền đa quốc gia.',
        },
      ],
      callout: {
        label: 'Chi đầu tư tài sản dài hạn 2025',
        value: '5.097.919 triệu đồng (+55,6% YoY)',
        accent: 'blue',
      },
    },
    speakerNotes: [
      'Nêu rõ các nguyên tắc thẩm định dự án đầu tư chuẩn mực trong tài chính doanh nghiệp (mục 5.5): dòng tiền tăng thêm sau thuế, loại trừ chi phí chìm và tránh tính trùng chi phí lãi vay.',
      'Nhấn mạnh an ninh mạng là rủi ro sống còn với nhà cung cấp dịch vụ CNTT toàn cầu: chi phí bảo mật phải được hạch toán sẵn trong ngân sách dự án.',
    ],
  },

  // SLIDE 52: 5.6 BẢNG 5.1 — KIỂM TRA ĐỘ NHẠY TÀI CHÍNH 2025 (LIGHT)
  {
    id: 52,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'data-chart',
    theme: 'light',
    kicker: '5.6. Lượng hóa tình huống rủi ro tài chính · Bảng 5.1',
    title: 'Kiểm tra Độ nhạy 2025: Biên Gộp (−1 đ.%) Tác động Gấp 3,3 lần Lãi suất (+1 đ.%)',
    subtitle: 'Các cú sốc độc lập tính trước thuế trên BCTC 2025 (không cộng cơ học); nhờ vị thế tiền ròng, lãi suất tăng +1 đ.% lại tạo tác động ròng +109.949 triệu đồng.',
    chart: {
      config: {
        kind: 'horizontal-bar',
        labels: [
          'CFO giảm 10% (FCF còn 4.024.521)',
          'Kỳ thu tiền tăng 5 ngày (VLĐ tăng)',
          'Biên gộp giảm 1 đ.% (−5,38% LNTT)',
          'Capex vượt kế hoạch 10% (FCF giảm)',
          'Lãi suất tăng 1 đ.% (riêng chi phí vay)',
          'Lãi suất tăng 1 đ.% (tác động ròng)',
        ],
        yAxisUnit: 'triệu đồng',
        decimals: 0,
        series: [
          {
            name: 'Tác động ước tính (triệu đồng)',
            color: '#F37021',
            values: [-1013604, -960450, -701128, -509792, -210735, 109949],
            unit: 'triệu đồng',
          },
        ],
        footnote:
          'Nguồn: Bảng 5.1 — Tính toán từ BCTC hợp nhất FPT 2025 (cơ sở tính: DT 70.112.825; Vay 21.073.488; Capex 5.097.919; CFO 10.136.044 triệu đồng).',
      },
      insights: [
        {
          label: 'Nhạy nhất với LNTT: Biên gộp −1 đ.%',
          value: '−701.128 triệu đồng',
          text: 'Tương đương −5,38% LNTT (DT × 1%), lớn gấp 3,3 lần cú sốc chi phí lãi vay tăng +1 đ.% (−210.735; −1,62% LNTT).',
          accent: 'orange',
        },
        {
          label: 'Tác động ròng Lãi suất +1 đ.%',
          value: '+109.949 triệu đồng',
          text: 'Thu nhập lãi tiền gửi + TĐT tăng +320.683 trừ chi phí lãi vay tăng 210.735 ⇒ LNTT tăng ròng +0,84% nhờ vị thế tiền ròng.',
          accent: 'green',
        },
        {
          label: 'Cú sốc Dòng tiền & Vốn lưu động',
          value: '−1.013.604 & −960.450',
          text: 'CFO −10% giảm −1.013.604 (FCF còn 4.024.521); DSO +5 ngày hút thêm 960.450; Capex +10% giảm FCF −509.792 triệu đồng.',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Toàn bộ 6 kịch bản Bảng 5.1 hiển thị chính xác đến từng triệu đồng với biểu đồ cột ngang âm–dương sắc nét.',
      'Khuyến nghị Ban tài chính kiểm tra độ nhạy kết hợp định kỳ; nếu dự báo tiền xuống dưới ngưỡng dự trữ tối thiểu thì ưu tiên giải ngân theo tiến độ, đàm phán kỳ hạn tín dụng và tăng tốc nghiệm thu.',
    ],
  },

  // SLIDE 53: 5.7 BẢNG 5.2 — MỤC TIÊU QUẢN TRỊ RỦI RO ĐỀ XUẤT (MUTED)
  {
    id: 53,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'ecosystem-matrix',
    theme: 'muted',
    kicker: '5.7. Mục tiêu quản trị và hành động ưu tiên · Bảng 5.2',
    title: '5 Mục tiêu Quản trị Rủi ro Đo lường được cho Giai đoạn Tới',
    subtitle: 'Chuyển hóa kết quả kiểm tra độ nhạy thành ngưỡng mục tiêu định lượng rõ ràng, trong đó rút DSO dưới 55 ngày giải phóng ~1.069.941 triệu đồng VLĐ.',
    matrix: {
      table: {
        headers: ['Nhóm rủi ro trọng yếu', 'Mục tiêu đề xuất (So với nền 2025)', 'Hành động quản trị ưu tiên'],
        rows: [
          ['Biên lợi nhuận gộp giảm', 'Khôi phục biên gộp về vùng 37%–38% (2025: 36,92%)', 'Tăng tỷ trọng AI, Cloud, CĐS & sản phẩm tự phát triển; ứng dụng AI lập trình/kiểm thử; mở rộng trung tâm phát triển tại địa phương chi phí thấp hơn.'],
          ['Vay ngắn hạn và lãi suất', 'Giảm tỷ trọng vay ngắn hạn trong tổng vay (2025: 90,97%)', 'Chuyển một phần sang vay trung–dài hạn lãi suất cố định; dùng tiền gửi đáo hạn giảm nợ khi lãi vay > lãi gửi; quản lý tiền tập trung toàn tập đoàn.'],
          ['Thu hồi công nợ chậm', 'Kỳ thu tiền khách hàng < 55 ngày (2025: 60,57 ngày) → giải phóng ~1.069.941 triệu đồng VLĐ', 'Thanh toán theo mốc nghiệm thu, tạm ứng dự án lớn; đưa chỉ tiêu thu hồi tiền vào KPI của bộ phận kinh doanh và quản lý dự án.'],
          ['Đầu tư lớn, dòng tiền giảm', 'CFO / LNST đạt tối thiểu 100% (2025: 90,24%)', 'Giải ngân trung tâm dữ liệu, hạ tầng AI bám sát hợp đồng khách hàng đã cam kết; cân đối hợp lý giữa cổ tức tiền mặt và cổ phiếu.'],
          ['Tỷ giá và đầu tư dài hạn', 'Hạn chế biến động LN do JPY, USD; thu hẹp khoản đầu tư kém hiệu quả (dự phòng 2025: 2.667.028 triệu đồng)', 'Khớp chi phí ngoại tệ với doanh thu cùng đồng tiền, dùng hợp đồng kỳ hạn; rà soát, tái cơ cấu hoặc thoái vốn khoản đầu tư có dự phòng lớn.'],
        ],
        highlightCol: 1,
        compact: true,
        footnote: 'Nguồn: Bảng 5.2 — Nhóm 5 đề xuất trên cơ sở kết quả phân tích và kiểm tra độ nhạy BCTC FPT 2025.',
      },
      summaryPoints: [
        'Tác động tiền mặt nhanh nhất: Đưa DSO từ 60,57 ngày về dưới 55 ngày giúp giải phóng ngay ~1.069.941 triệu đồng vốn lưu động.',
        'Đích chất lượng lợi nhuận: Khôi phục tỷ lệ CFO/LNST ≥ 100% và kéo biên gộp trở lại vùng 37%–38% bằng dịch vụ công nghệ giá trị cao.',
        'Kỷ luật vốn & bảng cân đối: Hạ tỷ trọng vay ngắn hạn (90,97%) và xử lý dứt điểm danh mục đầu tư dài hạn có dự phòng 2.667.028 triệu đồng.',
      ],
    },
    speakerNotes: [
      'Đầy đủ 5 mục tiêu đo lường được từ Bảng 5.2, bám sát từng con số nền 2025 và giá trị giải phóng vốn lưu động 1.069.941 triệu đồng.',
    ],
  },

  // SLIDE 54: 5.8 BẢNG 5.3 — TỔ CHỨC THỰC HIỆN & CƠ CHẾ GIÁM SÁT RỦI RO (LIGHT)
  {
    id: 54,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'ecosystem-matrix',
    theme: 'light',
    kicker: '5.8. Tổ chức thực hiện và giám sát rủi ro · Bảng 5.3',
    title: 'Cơ chế Giám sát Rủi ro Theo Chỉ tiêu (KRI) & Mô hình 3 Tuyến Phòng thủ',
    subtitle: 'Xác định ngưỡng cảnh báo theo mức chịu đựng rủi ro do HĐQT phê duyệt, gắn trách nhiệm rõ từng đơn vị chủ trì và thời hạn xử lý.',
    matrix: {
      table: {
        headers: ['Nhóm rủi ro', 'Chỉ tiêu giám sát và cơ chế xử lý', 'Đơn vị chủ trì'],
        rows: [
          ['Cạnh tranh và AI', 'Giá trị ký mới, tỷ lệ gia hạn, biên gộp, doanh thu/nhân viên; rà soát ngay khi thấp hơn kế hoạch.', 'Ban chiến lược, đơn vị kinh doanh'],
          ['Nhân lực và dự án', 'Tỷ lệ nghỉ việc nhân sự chủ chốt, mức sử dụng nhân sự, tiến độ nghiệm thu, vượt ngân sách dự án.', 'Nhân sự, giám đốc dự án'],
          ['Công nợ và thanh khoản', 'DSO, báo cáo tuổi nợ, CFO/LNST, lịch đáo hạn vay & tiền gửi; dự báo tiền 13 tuần.', 'Ban tài chính, đơn vị dự án'],
          ['Tỷ giá, lãi suất', 'Vị thế ngoại tệ ròng, tỷ lệ vay thả nổi, kỳ hạn vay và tiền gửi; kiểm tra độ nhạy định kỳ.', 'Kho quỹ, ban tài chính'],
          ['Đầu tư dài hạn', 'NPV, IRR, tỷ lệ giải ngân theo mốc, công suất khai thác thực tế và dòng tiền sau đầu tư.', 'Ban đầu tư, đơn vị sử dụng vốn'],
          ['An ninh và pháp lý', 'Số sự cố an ninh, thời gian khôi phục, tỷ lệ khắc phục lỗ hổng, kết quả kiểm tra tuân thủ.', 'An toàn thông tin, pháp chế'],
        ],
        highlightCol: 2,
        compact: true,
        footnote: 'Nguồn: Bảng 5.3 — Đề xuất của Nhóm 5 trên cơ sở kết quả phân tích và Báo cáo ESG FPT (2026c).',
      },
      summaryPoints: [
        'Tuyến 1 (Đơn vị kinh doanh): Chịu trách nhiệm trực tiếp quản trị rủi ro dự án, khách hàng, nghiệm thu và công nợ phát sinh hằng ngày.',
        'Tuyến 2 (Tài chính, Pháp chế, ATTT): Thiết lập khung phương pháp kiểm soát, ngưỡng cảnh báo và giám sát tuân thủ trên toàn tập đoàn.',
        'Tuyến 3 (Kiểm toán nội bộ) & Ưu tiên đầu kỳ: Đánh giá độc lập; giai đoạn đầu ưu tiên công nợ, nghiệm thu và thanh khoản song song công nghệ – nhân lực.',
      ],
    },
    speakerNotes: [
      'Đầy đủ 6 dòng Bảng 5.3 và cấu trúc quản trị rủi ro 3 tuyến phòng thủ theo đúng đoạn phân tích Mục 5.8.',
      'Nhấn mạnh thứ tự ưu tiên triển khai: giai đoạn đầu tập trung giải quyết công nợ, tiến độ nghiệm thu và cân đối thanh khoản do CFO/LNST 2025 giảm.',
    ],
  },

  // SLIDE 55: KẾT LUẬN CHUNG (LIGHT)
  {
    id: 55,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'quote',
    theme: 'light',
    kicker: 'KẾT LUẬN CHUNG · TỔNG HỢP BÁO CÁO NHÓM 5',
    title: 'Từ Tăng trưởng Quy mô sang Tăng trưởng Đi kèm Chất lượng Dòng tiền',
    quote: {
      statement:
        'Giai đoạn 2021–2025, FPT tăng trưởng nhanh và ổn định: doanh thu thuần gần gấp đôi (70.112.825 triệu đồng), LNST tăng hơn hai lần (11.232.339 triệu đồng), hệ số nợ giảm về ~50% và ROE duy trì trên 26% nhờ CNTT quốc tế, hạ tầng viễn thông và hệ sinh thái đào tạo.',
      attribution: 'Kết luận Báo cáo Phân tích BCTC Công ty Cổ phần FPT (2021–2025) · Nhóm 5, Đại học Văn Lang',
      pillars: [
        {
          title: '01. Bảo vệ Biên Lợi nhuận Dự án',
          detail: 'Biên gộp giảm 3 năm liên tiếp (39,01% → 36,92%) và cải thiện biên 2025 phụ thuộc lớn vào thu nhập tài chính; cần nâng giá trị dịch vụ trước áp lực giá, nhân lực và AI hai chiều.',
          accent: 'blue',
        },
        {
          title: '02. Kiểm soát Công nợ & Thanh khoản',
          detail: 'Kỳ thu tiền kéo dài (60,57 ngày) và CFO (10.136.044) thấp hơn LNST (11.232.339 triệu đồng); cần quản trị tuổi nợ, tiến độ nghiệm thu và cấu trúc vay ngắn hạn (90,97%).',
          accent: 'orange',
        },
        {
          title: '03. Giải ngân Đầu tư theo Nhu cầu Thực',
          detail: 'Chi đầu tư tài sản dài hạn tăng mạnh (+55,65% lên 5.097.919 triệu đồng); cần kỷ luật thẩm định NPV/IRR và gắn tiến độ giải ngân với hợp đồng đầu ra để tăng trưởng đi kèm dòng tiền.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Truyền tải trọn vẹn thông điệp mục KẾT LUẬN trong báo cáo gốc: ghi nhận nền tảng tăng trưởng xuất sắc 2021–2025 nhưng không chủ quan trước 4 tín hiệu chất lượng năm 2025.',
      'Chốt 3 trọng tâm hành động ngắn gọn, dễ nhớ cho nhà quản trị FPT.',
    ],
  },

  // SLIDE 56: TÀI LIỆU THAM KHẢO & CẢM ƠN (DARK)
  {
    id: 56,
    chapterNumber: 5,
    chapterTitle: 'Quản trị Rủi ro, Kết luận & Tài liệu',
    layout: 'closing-qa',
    theme: 'dark',
    kicker: 'TÀI LIỆU THAM KHẢO (17 NGUỒN) & TRÂN TRỌNG CẢM ƠN',
    title: 'Trân trọng Cảm ơn & Kính mời Trao đổi, Phản biện',
    subtitle: 'Toàn bộ số liệu, bảng biểu và lập luận được tổng hợp trung thực từ BCTC hợp nhất Tập đoàn FPT (2021–2025) và 17 nguồn tham khảo chính thức.',
    closing: {
      actionPillars: [
        {
          title: 'Khôi phục Biên Gộp 37%–38%',
          detail: 'Đẩy mạnh AI, Cloud, CĐS & sản phẩm tự phát triển; đo lường tiết kiệm ròng sau chi phí công nghệ.',
          accent: 'blue',
        },
        {
          title: 'Đưa DSO < 55 Ngày & CFO/LNST ≥ 100%',
          detail: 'Giải phóng ~1.069.941 triệu đồng VLĐ, kiểm soát tuổi nợ và dự báo dòng tiền 13 tuần.',
          accent: 'orange',
        },
        {
          title: 'Kỷ luật Đầu tư & Cơ cấu Kỳ hạn Nợ',
          detail: 'Giải ngân AI/IDC theo hợp đồng cam kết (NPV/IRR) và hạ tỷ trọng vay ngắn hạn (90,97%).',
          accent: 'green',
        },
      ],
      references: [
        'Báo điện tử Chính phủ. (2025, 19/6). Danh mục doanh nghiệp viễn thông có vị trí thống lĩnh thị trường.',
        'CafeF. (2026, 10/11). Doanh thu công nghiệp công nghệ số Việt Nam đạt hơn 250 tỷ USD.',
        'Công ty CP Chứng khoán BIDV (BSC). (n.d.). Báo cáo tài chính FPT.',
        'Công ty CP Chứng khoán FPT (FPTS). (2025). Báo cáo ngành viễn thông Việt Nam.',
        'Công ty Cổ phần FPT. (2022–2026). Báo cáo tài chính hợp nhất các năm 2021–2025.',
        'Công ty Cổ phần FPT. (2023). Doanh thu và lợi nhuận trước thuế của FPT tăng trưởng trên 20%.',
        'Công ty Cổ phần FPT. (2024). Năm 2023, doanh thu và lợi nhuận FPT tăng trưởng 19,6% và 20,1%.',
        'Công ty Cổ phần FPT. (2025). FPT tăng trưởng lợi nhuận trên 20% năm 2024.',
        'Công ty Cổ phần FPT. (2026a). Báo cáo thường niên 2025.',
        'Công ty Cổ phần FPT. (2026b, 18/3). CBTT về thay đổi phương pháp hợp nhất FPT Telecom.',
        'Công ty Cổ phần FPT. (2026c). Quản trị hướng đến phát triển bền vững (Báo cáo ESG 2025).',
        'Lê Phan Thanh Hòa. (2024). Kế toán và tài chính cho nhà quản lý. Trường Đại học Văn Lang.',
        'MBS Research. (2025, tháng 12). Báo cáo ngành trung tâm dữ liệu Việt Nam (dẫn số liệu CBRE).',
        'Stockbiz. (2026). CMG: Tập đoàn Công nghệ CMC đặt mục tiêu doanh thu năm 2026 đạt 11.403 tỷ đồng.',
        'TelecomLead. (2026). Viettel, VNPT and FPT step up fiber investments in Vietnam.',
        'VCCI. (2026, 10/1). Tập đoàn Viettel đạt doanh thu kỷ lục hơn 220 nghìn tỷ trong năm 2025.',
        'VnEconomy. (2026, tháng 11). 10 tháng, FPT báo lợi nhuận trước thuế tăng 16,8% (kèm đánh giá VCSC).',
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
      contactNote: 'Trường Đại học Văn Lang · Học phần 261_81FINA7053_01 · GVHD: TS. Lê Phan Thanh Hòa',
    },
    speakerNotes: [
      'Cảm ơn TS. Lê Phan Thanh Hòa và các anh chị học viên đã lắng nghe bài trình bày của Nhóm 5.',
      'Toàn bộ 17 tài liệu tham khảo từ trang 38–39 của báo cáo gốc được giữ nguyên đầy đủ; sẵn sàng trao đổi và giải đáp phản biện.',
    ],
  },
];
