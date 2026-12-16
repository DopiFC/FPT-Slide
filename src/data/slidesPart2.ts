import type { SlideData } from '../types/presentation';

export const slidesPart2: SlideData[] = [
  // SLIDE 21: CHAPTER 3 DIVIDER (DARK)
  {
    id: 21,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'section-divider',
    theme: 'dark',
    durationMinutes: 1,
    kicker: 'Chương 03 · Câu 3 trong Báo cáo',
    title: 'Phân tích Năng lực Tài chính Doanh nghiệp',
    subtitle: 'Đánh giá toàn diện qua 6 nhóm chỉ tiêu: Thanh khoản, Cơ cấu vốn, Luân chuyển vốn, Sinh lời, Dòng tiền và Mô hình DuPont.',
    sectionMeta: {
      chapterIndex: '03',
      estimatedMinutes: 18.5,
      topics: [
        'Khả năng thanh khoản & Bộ đệm vốn lưu động ròng',
        'Cơ cấu nợ, vị thế tiền ròng & áp lực vay ngắn hạn 91%',
        'Hiệu quả luân chuyển vốn, DSO và Chu kỳ chuyển đổi tiền (CCC)',
        'Khả năng sinh lời (ROA, ROE, EPS), Chất lượng dòng tiền & DuPont',
      ],
    },
    speakerNotes: [
      'Chào mừng sang Chương 3 — phần cốt lõi về phân tích tỷ số tài chính quản trị.',
      'Chúng ta sẽ đi qua đủ 6 nhóm chỉ tiêu tài chính để chấm điểm khách quan điểm mạnh và rủi ro tiềm ẩn của FPT.',
    ],
  },

  // SLIDE 22: LIQUIDITY RATIOS & NET WORKING CAPITAL
  {
    id: 22,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'data-chart',
    theme: 'light',
    durationMinutes: 2,
    kicker: '3.1 Bảng 3.1 · Khả năng thanh khoản',
    title: 'Thanh khoản cải thiện liên tục, Vốn lưu động ròng gấp 3,1 lần',
    subtitle: 'Hệ số thanh toán hiện hành đạt 1,40 lần năm 2025; tiền và ĐTTC ngắn hạn bao phủ tới 97% tổng nợ ngắn hạn.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Số lần (x)',
        decimals: 2,
        series: [
          {
            name: 'Thanh toán hiện hành',
            color: '#0066B3',
            values: [1.18, 1.26, 1.24, 1.31, 1.40],
            unit: 'lần',
          },
          {
            name: 'Thanh toán nhanh',
            color: '#0DB14B',
            values: [1.13, 1.18, 1.18, 1.25, 1.35],
            unit: 'lần',
          },
          {
            name: '(Tiền + ĐTTC NH) / Nợ NH',
            color: '#F37021',
            values: [0.88, 0.79, 0.82, 0.89, 0.97],
            unit: 'lần',
          },
          {
            name: 'Thanh toán tức thời',
            color: '#64748B',
            values: [0.18, 0.26, 0.28, 0.27, 0.25],
            unit: 'lần',
          },
        ],
        footnote: 'Nguồn: Bảng 3.1 — Khả năng thanh khoản và vốn lưu động ròng (2021–2025).',
      },
      insights: [
        {
          label: 'Vốn lưu động ròng 2025',
          value: '16.613 tỷ đ',
          text: 'Tăng mạnh từ 5.357 tỷ (2021), bảo đảm một phần TSNH được tài trợ bằng nguồn vốn dài hạn.',
          accent: 'blue',
        },
        {
          label: 'Hệ số nhanh sát hiện hành',
          value: '1,35 vs 1,40x',
          text: 'Chênh lệch rất nhỏ vì hàng tồn kho chỉ chiếm tỷ trọng không đáng kể trong TSNH.',
          accent: 'green',
        },
        {
          label: 'Điểm lưu ý ở Tức thời',
          value: '0,25 lần',
          text: 'Tiền mặt sẵn có chỉ đáp ứng 25% nợ NH; cần quản lý khớp kỳ hạn tiền gửi và tiền tại công ty con.',
          accent: 'orange',
        },
      ],
    },
    speakerNotes: [
      'Phân biệt rõ hệ số thanh toán tức thời (0,25x — chỉ tính tiền & TĐT) với hệ số bao gồm cả ĐTTC ngắn hạn (0,97x).',
      'Khuyến nghị quản trị: cần lập lịch dòng tiền theo từng công ty con để tránh nghẽn dòng tiền cục bộ tại công ty mẹ.',
    ],
  },

  // SLIDE 23: CAPITAL STRUCTURE, NET CASH & SHORT-TERM DEBT RISK
  {
    id: 23,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'comparison-grid',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '3.2 Bảng 3.2 · Cơ cấu nguồn vốn & Mức độ bảo đảm nợ',
    title: 'Vị thế Tiền ròng +19.080 tỷ, nhưng Vay ngắn hạn chiếm 91% tổng vay',
    subtitle: 'FPT duy trì cấu trúc vốn an toàn ở cấp độ tổng thể song có quy mô đảo nợ ngắn hạn rất lớn hàng năm.',
    comparison: {
      columns: [
        {
          heading: 'Nền tảng Tự chủ Tài chính vững chắc',
          subheading: 'Cơ cấu vốn giai đoạn 2021 → 2025',
          accent: 'green',
          rows: [
            { label: 'Hệ số nợ / Tổng nguồn vốn', value: '50,37%', note: 'Giảm từ 60,11% (2021), ổn định 4 năm liền' },
            { label: 'Nợ phải trả / VCSH (DER)', value: '1,01 lần', note: 'Giảm mạnh từ 1,51 lần năm 2021' },
            { label: 'Vay & nợ thuê TC / VCSH', value: '0,48 lần', note: 'Giảm một nửa so với 0,94 lần năm 2021' },
            { label: 'Vị thế Tiền ròng (Tiền+ĐTTC−Vay)', value: '+19.080 tỷ đ', note: 'Dương cả 5 năm, tăng gấp 3,15 lần từ 6.053 tỷ' },
          ],
        },
        {
          heading: 'Rủi ro Kỳ hạn & Đảo nợ cần giám sát',
          subheading: 'Lưu chuyển vay năm 2025 (Bảng 3.2)',
          accent: 'orange',
          rows: [
            { label: 'Tổng vay & nợ thuê TC 2025', value: '21.073 tỷ đ', note: 'Tăng +41,0% so với 14.947 tỷ năm 2024' },
            { label: 'Tỷ trọng vay ngắn hạn / Tổng vay', value: '90,97%', note: 'Giai đoạn 2023–2024 từng đạt 98,5% và 96,6%' },
            { label: 'Tổng số vay mới trong năm 2025', value: '43.071 tỷ đ', note: 'Quy mô luân chuyển vốn vay cực lớn' },
            { label: 'Tổng trả nợ gốc trong năm 2025', value: '36.891 tỷ đ', note: 'Hệ số TIE không phản ánh áp lực trả nợ gốc' },
          ],
        },
      ],
      keyTakeaway:
        'Quy mô đảo nợ trên 36–43 nghìn tỷ đồng/năm đòi hỏi dự báo dòng tiền theo tuần/tháng, duy trì hạn mức tín dụng dự phòng và kiểm soát lệch kỳ hạn tiền gửi.',
    },
    speakerNotes: [
      'Nhấn mạnh con số gây bất ngờ: năm 2025 FPT đi vay mới 43.071 tỷ và trả nợ gốc 36.891 tỷ — đây là đặc trưng kinh doanh chênh lệch lãi suất tiền gửi / vay ngắn hạn.',
      'Chỉ ra điểm cộng năm 2025: nợ vay dài hạn tăng trở lại giúp giảm tỷ trọng vay ngắn hạn từ 98,5% (2023) về 90,97%.',
    ],
  },

  // SLIDE 24: INTEREST COVERAGE, BEP & LONG-TERM FINANCING (BIG KPI)
  {
    id: 24,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'big-kpi',
    theme: 'light',
    durationMinutes: 2,
    kicker: '3.2 Khả năng thanh toán lãi vay & Tài trợ dài hạn',
    title: 'Đòn bẩy Tài chính Tích cực: Sinh lời tài sản gấp 3,8 lần chi phí vay',
    subtitle: 'Tỷ suất sinh lời cơ bản BEP vượt xa chi phí lãi vay bình quân suốt cả 5 năm, xác nhận hiệu quả sử dụng đòn bẩy.',
    kpis: [
      {
        label: 'Khả năng trả lãi vay (TIE)',
        value: '17,11 lần',
        delta: '14,1x → 12,1x → 21,1x → 17,1x',
        detail: 'Lãi vay biến động 484→646→833 (đỉnh 2023)→552 (2024)→810 tỷ (+46,8% năm 2025); TIE vẫn rất cao.',
        accent: 'blue',
      },
      {
        label: 'Tỷ suất sinh lời cơ bản (BEP)',
        value: '17,30%',
        delta: '14,3% → 17,9% (2023) → 17,3%',
        detail: 'EBIT / Tổng tài sản bình quân duy trì mức cao bền bỉ, vượt xa chi phí vay ước tính suốt cả 5 năm.',
        accent: 'green',
      },
      {
        label: 'Chi phí lãi vay / Dư nợ BQ',
        value: '4,50%',
        delta: '2,95% → 6,30% (2023) → 4,50%',
        detail: 'Chênh lệch BEP − Lãi vay đạt +12,8 đ.%, khẳng định đòn bẩy tài chính tạo giá trị dương cho cổ đông.',
        accent: 'orange',
      },
      {
        label: 'Nguồn vốn dài hạn / TSDH',
        value: '1,55 lần',
        delta: 'Tăng đều: 1,29x → 1,55x',
        detail: 'Nguồn vốn dài hạn vượt TSDH 16.612,5 tỷ — đồng nhất VLĐ ròng, giảm áp lực thanh toán trước khi dự án tạo tiền.',
        accent: 'navy',
      },
    ],
    speakerNotes: [
      'So sánh BEP (17,30%) với chi phí lãi vay ước tính (4,50%): nguyên lý tài chính khẳng định khi BEP > lãi suất vay, nợ vay tạo giá trị dương cho cổ đông.',
      'Nhắc chi tiết trang 17–18 PDF: TIE không phản ánh áp lực trả nợ gốc (năm 2025 vay mới 43.071 tỷ, trả gốc 36.891 tỷ). Hệ số tài trợ dài hạn 1,55 lần giúp tài trợ an toàn mạng viễn thông & giáo dục.',
    ],
  },

  // SLIDE 25: WORKING CAPITAL EFFICIENCY & CCC
  {
    id: 25,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '3.3 Bảng 3.3 · Hiệu quả luân chuyển vốn & Chu kỳ tiền',
    title: 'Chu kỳ chuyển đổi tiền (CCC) tăng lên 43,2 ngày do Kỳ thu tiền kéo dài',
    subtitle: 'Tồn kho quay rất nhanh (16,7 ngày), nhưng kỳ thu tiền khách hàng tăng từ 56,9 lên 60,57 ngày năm 2025.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Số ngày',
        decimals: 1,
        series: [
          {
            name: 'Kỳ thu tiền KH (DSO)',
            color: '#F37021',
            values: [60.3, 58.9, 59.1, 56.9, 60.6],
            unit: 'ngày',
          },
          {
            name: 'Chu kỳ chuyển đổi tiền (CCC)',
            color: '#0066B3',
            values: [36.3, 41.2, 46.4, 40.2, 43.2],
            unit: 'ngày',
          },
          {
            name: 'Kỳ trả tiền người bán (DPO)',
            color: '#0DB14B',
            values: [47.2, 41.3, 32.8, 32.8, 34.1],
            unit: 'ngày',
          },
          {
            name: 'Số ngày lưu kho (DIO)',
            color: '#64748B',
            values: [23.2, 23.6, 20.1, 16.1, 16.7],
            unit: 'ngày',
          },
        ],
        footnote: 'Nguồn: Bảng 3.3 — Chu kỳ hoạt động đạt 77,29 ngày; Kỳ thu tiền tính trên tổng phải thu NH là 67,11 ngày năm 2025.',
      },
      insights: [
        {
          label: 'Vòng quay tồn kho',
          value: '21,84 vòng',
          text: 'Số ngày lưu kho giảm từ 23,18 xuống 16,72 ngày — kiểm soát tốt thiết bị và vật tư dự án.',
          accent: 'green',
        },
        {
          label: 'Áp lực DSO năm 2025',
          value: '60,57 ngày',
          text: 'Phải thu khách hàng tăng +20,9% trong khi doanh thu tăng +11,6%, kéo dài thêm +3,67 ngày.',
          accent: 'orange',
        },
        {
          label: 'Kỳ trả tiền người bán (DPO)',
          value: '34,09 ngày',
          text: 'Giảm so với 47,15 ngày (2021); lưu ý phần lớn giá vốn FPT là nhân công không tạo phải trả NCC.',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Giải thích công thức CCC = DIO (16,72) + DSO (60,57) - DPO (34,09) = 43,20 ngày.',
      'Nhấn mạnh sắc thái ngành dịch vụ CNTT: giá vốn chủ yếu là lương kỹ sư nên chỉ tiêu DPO chủ yếu dùng để so sánh xu hướng nội bộ qua các năm.',
    ],
  },

  // SLIDE 26: ASSET UTILIZATION & WORKING CAPITAL COST (SPLIT IMAGE - DIGITAL TRANSFORM)
  {
    id: 26,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'split-image',
    theme: 'light',
    durationMinutes: 2,
    kicker: '3.3 Bảng 3.4 · Hiệu suất sử dụng tài sản',
    title: 'Mỗi ngày chậm thu tiền tương ứng ~192,1 tỷ đồng vốn lưu động',
    subtitle: 'Vòng quay tổng tài sản giảm từ 0,95 xuống 0,88 vòng năm 2025 khi quy mô tài sản tài chính và công nợ phình to nhanh hơn doanh thu.',
    splitMedia: {
      imageKey: 'digitalTransform',
      imageCaption: 'Vận hành dự án CNTT toàn cầu — Nhấp vào ảnh để thay ảnh doanh nghiệp',
      imagePosition: 'left',
      bullets: [
        {
          heading: 'Vòng quay Tổng tài sản: 0,95 → 0,88 vòng',
          text: 'Tăng liên tục giai đoạn 2021–2024 (0,75 → 0,95), nhưng quay đầu giảm năm 2025 vì tài sản bình quân tăng nhanh hơn doanh thu.',
        },
        {
          heading: 'Vòng quay Tài sản cố định: 4,42 → 4,37 vòng',
          text: 'Hiệu suất khai thác hạ tầng ổn định cao, chỉ giảm nhẹ khi các dự án AI Factory & IDC mới giải ngân chưa đạt toàn tải.',
        },
        {
          heading: 'Tác động tiền gửi đến hiệu suất tài sản',
          text: 'Số dư đầu tư tài chính ngắn hạn lớn (29.631 tỷ) làm tăng mẫu số tài sản nhưng không trực tiếp tạo doanh thu bán hàng — cần tách riêng khi đánh giá.',
        },
      ],
      callout: {
        label: 'Quy mô doanh thu mỗi ngày (2025)',
        value: '192.090 triệu đồng / ngày',
        accent: 'blue',
      },
    },
    speakerNotes: [
      'Nhấn mạnh con số thực tiễn cho nhà quản trị: với doanh thu 70.113 tỷ / 365 ngày ≈ 192,1 tỷ đồng/ngày, mỗi ngày rút ngắn DSO giải phóng gần 200 tỷ tiền mặt.',
      'Giải thích rõ đây là chỉ báo quy mô vốn lưu động, không đồng nghĩa giá trị nợ xấu.',
    ],
  },

  // SLIDE 27: PROFITABILITY RATIOS (ROA, ROE, EPS)
  {
    id: 27,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '3.4 Bảng 3.5 · Khả năng sinh lời & EPS',
    title: 'Khả năng sinh lời đẳng cấp: ROE duy trì trên 26,7% suốt 5 năm',
    subtitle: 'ROA tăng lên 14,03%, ROE cổ đông công ty mẹ đạt 28,29% và EPS tăng gấp 2,2 lần từ 2.367 lên 5.216 đồng/cp.',
    chart: {
      config: {
        kind: 'line',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Tỷ suất (%)',
        decimals: 2,
        series: [
          {
            name: 'ROE hợp nhất (%)',
            color: '#0066B3',
            values: [26.73, 27.76, 28.17, 28.72, 28.27],
            unit: '%',
          },
          {
            name: 'ROE cổ đông mẹ (%)',
            color: '#F37021',
            values: [25.75, 27.24, 28.10, 28.69, 28.29],
            unit: '%',
          },
          {
            name: 'Tỷ suất cơ bản BEP (%)',
            color: '#0DB14B',
            values: [14.30, 15.77, 17.93, 17.57, 17.30],
            unit: '%',
          },
          {
            name: 'ROA (%)',
            color: '#061B3A',
            values: [11.21, 12.32, 13.92, 14.25, 14.03],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 3.5 — Các tỷ suất sinh lời giai đoạn 2021–2025. EPS tăng đều: 2.367 → 2.910 → 3.518 → 4.292 → 5.216 đồng/cp.',
      },
      insights: [
        {
          label: 'ROE vượt trội chuẩn thị trường',
          value: '26,7% – 28,7%',
          text: 'Duy trì trên 26% suốt 5 năm ngay cả khi giảm mạnh đòn bẩy tài chính từ 2022.',
          accent: 'blue',
        },
        {
          label: 'ROA điều chỉnh nhẹ 2025',
          value: '14,25% → 14,03%',
          text: 'Giảm nhẹ −0,22 đ.% do tài sản bình quân tăng nhanh hơn lợi nhuận.',
          accent: 'orange',
        },
        {
          label: 'EPS tăng trưởng kép',
          value: '+21,8%/năm',
          text: 'Tăng trưởng lợi nhuận trên mỗi cổ phiếu ổn định sau điều chỉnh số lượng cổ phiếu.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Khẳng định đây là điểm sáng hấp dẫn nhất của FPT với nhà đầu tư dài hạn: ROE ~28% và ROA ~14%.',
      'Gợi ý chuyển tiếp: ROE giảm nhẹ 0,45 đ.% năm 2025 (28,72% → 28,27%) đến từ yếu tố nào? Mô hình DuPont ở Slide 29 sẽ phân rã chính xác.',
    ],
  },

  // SLIDE 28: CASH FLOW QUALITY & CAPEX SURGE (CHART 3.1)
  {
    id: 28,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'data-chart',
    theme: 'light',
    durationMinutes: 2,
    kicker: '3.5 Biểu đồ 3.1 & Bảng 3.6 · Chất lượng dòng tiền',
    title: 'Biểu đồ 3.1: So sánh LNST và CFO cùng áp lực Capex tăng 55,6%',
    subtitle: 'Chi đầu tư TSCĐ & tài sản dài hạn vọt lên 5.098 tỷ đồng cho hạ tầng AI, IDC và cơ sở giáo dục khiến FCF thu hẹp.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Tỷ đồng',
        decimals: 0,
        series: [
          {
            name: 'Lợi nhuận sau thuế',
            color: '#0066B3',
            values: [5349, 6491, 7788, 9427, 11232],
            unit: 'tỷ đ',
          },
          {
            name: 'Dòng tiền kinh doanh (CFO)',
            color: '#F37021',
            values: [5840, 5054, 9517, 11704, 10136],
            unit: 'tỷ đ',
          },
          {
            name: 'Chi đầu tư TSCĐ (Capex)',
            color: '#0DB14B',
            values: [2911, 3215, 3978, 3275, 5098],
            unit: 'tỷ đ',
          },
        ],
        footnote: 'Nguồn: Bảng 3.6 & Biểu đồ 3.1 — FCF giản lược 2025 đạt 5.038 tỷ; FCF / Cổ tức giảm từ 2,56x (2024) còn 1,10x.',
      },
      insights: [
        {
          label: 'CFO / Chi đầu tư TSCĐ',
          value: '1,99 lần',
          text: 'Giảm từ 3,57 lần (2024) khi chi đầu tư dài hạn tăng mạnh +55,65% lên 5.098 tỷ.',
          accent: 'green',
        },
        {
          label: 'FCF / Cổ tức đã trả',
          value: '1,10 lần',
          text: 'Vẫn lớn hơn 1 nhưng biên an toàn hẹp hơn nhiều so với mức 2,56 lần năm 2024.',
          accent: 'orange',
        },
        {
          label: 'Nguyên tắc giải ngân mới',
          value: 'Gắn hợp đồng đầu ra',
          text: 'Lịch giải ngân AI Factory & IDC cần ưu tiên dòng tiền thực và công suất sử dụng.',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Chỉ vào năm 2023–2024: cột cam (CFO) cao vượt trội cột xanh (LNST), nhưng đến năm 2025 cột cam tụt xuống thấp hơn cột xanh.',
      'Nhấn mạnh khuyến nghị tài chính: ưu tiên dòng tiền hơn chỉ tiêu doanh thu khi điều chỉnh kế hoạch giải ngân dự án lớn.',
    ],
  },

  // SLIDE 29: DUPONT ANALYSIS & CHAIN SUBSTITUTION
  {
    id: 29,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'comparison-grid',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '3.6 Bảng 3.7 · Phân rã ROE theo Mô hình DuPont',
    title: 'Phân tích DuPont: Biên lợi nhuận kéo tăng (+1,95 đ.%), Vòng quay kéo giảm (−2,41 đ.%)',
    subtitle: 'ROE = Biên LNST (ROS) × Vòng quay tổng tài sản × Hệ số nhân vốn chủ sở hữu.',
    comparison: {
      columns: [
        {
          heading: '3 Nhân tố DuPont (2021 → 2025)',
          subheading: 'Chất lượng ROE cải thiện không nhờ vay nợ',
          accent: 'blue',
          rows: [
            { label: 'Biên LNST (ROS)', value: '15,00% → 16,02%', note: 'Đạt đỉnh năm 2025 (+1,02 đ.% so với 2024)' },
            { label: 'Vòng quay tổng tài sản', value: '0,75 → 0,88 vòng', note: 'Đạt đỉnh 0,95 vòng (2024), giảm mạnh năm 2025' },
            { label: 'Hệ số nhân VCSH BQ', value: '2,38 → 2,01 lần', note: 'Giảm đòn bẩy an toàn và ổn định 3 năm cuối' },
            { label: 'ROE theo DuPont', value: '26,73% → 28,27%', note: '2025: 16,02% × 0,876 × 2,01 = 28,27%' },
          ],
        },
        {
          heading: 'Thay thế liên hoàn ROE (2025 vs 2024)',
          subheading: 'Tổng biến động ROE: −0,45 điểm %',
          accent: 'orange',
          rows: [
            { label: 'Tác động từ Biên LNST (ROS)', value: '+1,95 đ.%', note: 'Động lực tích cực bù đắp phần lớn suy giảm' },
            { label: 'Tác động từ Vòng quay TS', value: '−2,41 đ.%', note: 'Nguyên nhân chính khiến ROE giảm nhẹ từ 28,72%' },
            { label: 'Tác động từ Đòn bẩy (EM)', value: '0,00 đ.%', note: 'Hệ số nhân vốn giữ nguyên quanh 2,01 lần' },
            { label: 'Giải pháp bảo vệ ROE', value: 'Nâng hiệu suất TS', note: 'Không tăng vay để đẩy ROE khi vòng quay suy giảm' },
          ],
        },
      ],
      keyTakeaway:
        'Giai đoạn 2022–2024, FPT nâng ROE dù giảm đòn bẩy nhờ vòng quay tài sản tăng. Năm 2025, muốn giữ ROE trên 28% cần tăng công suất khai thác tài sản mới và kiểm soát tiền gửi/công nợ.',
    },
    speakerNotes: [
      'Trình bày chậm phương pháp thay thế liên hoàn: +1,95 đ.% (ROS) − 2,41 đ.% (Vòng quay TS) + 0,00 đ.% (Đòn bẩy) = −0,45 đ.% (từ 28,72% về 28,27%).',
      'Khẳng định thông điệp quản trị sắc nét: tuyệt đối không dùng nợ vay để "trang điểm" ROE khi hiệu suất tài sản đang giảm.',
    ],
  },

  // SLIDE 30: CHAPTER 3 SUMMARY VERDICT (QUOTE)
  {
    id: 30,
    chapterNumber: 3,
    chapterTitle: 'Phân tích năng lực tài chính',
    layout: 'quote',
    theme: 'light',
    durationMinutes: 1.5,
    kicker: '3.7 Đánh giá chung năng lực tài chính',
    title: 'Nền tảng Tự chủ Tài chính Vững chắc nhưng xuất hiện 4 Cảnh báo 2025',
    quote: {
      statement:
        'Sức khỏe tài chính FPT thuộc nhóm dẫn đầu thị trường về sinh lời và tự chủ vốn, nhưng tốc độ chuyển hóa lợi nhuận thành tiền và hiệu suất tài sản năm 2025 đang cần được tái cân bằng.',
      attribution: 'Tổng kết Chương 3 · Năng lực Tài chính FPT 2021–2025',
      pillars: [
        {
          title: 'Điểm mạnh cốt lõi',
          detail: 'ROE 26,7%–28,7%, hệ số nợ ~50%, VLĐ ròng 16.613 tỷ, TIE 17,11x và vị thế tiền ròng +19.080 tỷ đồng.',
          accent: 'green',
        },
        {
          title: '4 điểm nóng năm 2025',
          detail: 'Biên gộp giảm năm thứ 3 (36,92%), vòng quay TS giảm (0,88), DSO kéo dài (60,57 ngày), CFO/LNST giảm còn 90,24%.',
          accent: 'orange',
        },
        {
          title: 'Cầu nối sang Chương 4',
          detail: 'Đâu là yếu tố ngành và sức ép đối thủ đứng sau sự thu hẹp biên gộp và làn sóng đầu tư AI của FPT?',
          accent: 'blue',
        },
      ],
    },
    speakerNotes: [
      'Tổng hợp cân bằng hai mặt mạnh – yếu của năng lực tài chính FPT sau 6 nhóm tỷ số.',
      'Mở đường sang Chương 4: nhìn ra ngoài bảng cân đối để phân tích ngành, đối thủ và cập nhật số liệu 10 tháng 2026.',
    ],
  },

  // SLIDE 31: CHAPTER 4 DIVIDER (DARK)
  {
    id: 31,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'section-divider',
    theme: 'dark',
    durationMinutes: 1,
    kicker: 'Chương 04 · Câu 4 trong Báo cáo',
    title: 'Lợi thế Ngành, Đối thủ Cạnh tranh & Cập nhật 10T/2026',
    subtitle: 'Phân tích từng khối kinh doanh, mô hình 5 áp lực Porter, cầu nối lợi nhuận 2024→2025 và thay đổi hợp nhất FPT Telecom năm 2026.',
    sectionMeta: {
      chapterIndex: '04',
      estimatedMinutes: 19,
      topics: [
        'Lợi thế 3 ngành (CNTT–AI, Viễn thông–IDC, Giáo dục) & Kết quả từng khối',
        'So sánh CNTT nước ngoài vs trong nước & Ma trận đối thủ cạnh tranh',
        'Mô hình 5 áp lực Porter, Cầu nối LNTT 2024→2025 & Tác động hai chiều AI',
        'Cập nhật đột phá 10T/2026: Tách hợp nhất FPT Telecom & Tăng trưởng AI +50,4%',
      ],
    },
    speakerNotes: [
      'Chương 4 dài 19 phút và chứa nhiều thông tin chiến lược nhất, bao gồm cả dữ liệu cập nhật nóng đến tháng 11/2026.',
      'Nhấn mạnh nguyên tắc phân tích: tách bạch "Lợi thế ngành" (mọi DN cùng hưởng) với "Lợi thế cạnh tranh" (năng lực riêng của FPT).',
    ],
  },

  // SLIDE 32: 3 INDUSTRY ADVANTAGES (INTERACTIVE TABS)
  {
    id: 32,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'interactive-tabs',
    theme: 'light',
    durationMinutes: 2,
    kicker: '4.1 Lợi thế ngành & Cơ hội phát triển · Tương tác theo ngành',
    title: 'Bức tranh Cơ hội và Giới hạn của 3 Ngành FPT tham gia',
    subtitle: 'Đánh giá độc lập từng thị trường thay vì nhận định chung cho cả tập đoàn.',
    tabs: [
      {
        id: 'it-ai',
        label: 'CNTT, Chuyển đổi số & AI',
        metricValue: '215 tỷ USD',
        metricLabel: 'Doanh thu công nghiệp công nghệ số VN 2025 (+36%)',
        summary: 'Dư địa tăng trưởng lớn nhờ làn sóng hiện đại hóa hệ thống, Cloud, dữ liệu, an ninh mạng và AI.',
        bullets: [
          'Thị trường thuê ngoài CNTT quốc tế tạo lợi thế cho DN Việt Nam nhờ nguồn nhân lực trẻ và chi phí cạnh tranh.',
          'Lưu ý phạm vi: 215 tỷ USD gồm cả phần cứng & điện tử, không phải toàn bộ thị trường mục tiêu của FPT.',
          'Thách thức thực tế: Nhu cầu cao không đồng nghĩa hợp đồng có lãi — phụ thuộc ngân sách khách, áp lực giá và tiến độ nghiệm thu.',
        ],
        accent: 'blue',
        imageKey: 'aiFactory',
      },
      {
        id: 'tel-idc',
        label: 'Viễn thông & Hạ tầng số IDC',
        metricValue: '104 MW IDC',
        metricLabel: 'Tổng công suất IDC vận hành VN (CBRE 12/2025)',
        summary: 'Thuê bao băng rộng đã tiệm cận bão hòa; động lực chuyển sang giữ khách, ARPU và trung tâm dữ liệu AI.',
        bullets: [
          'Cáp quang hộ gia đình VN cuối 2025 đạt ~87,6%; tăng trưởng thuê bao toàn ngành chậm lại còn 3–4%/năm (FPTS).',
          'Nguồn thu Internet định kỳ giúp ổn định dòng tiền, nhưng cạnh tranh gay gắt hơn về chất lượng và gói tích hợp.',
          'Nhu cầu AI và điện toán đám mây mở rộng nhu cầu Trung tâm dữ liệu (IDC) và dịch vụ quản trị hạ tầng.',
        ],
        accent: 'orange',
        imageKey: 'telecomDataCenter',
      },
      {
        id: 'edu-talent',
        label: 'Giáo dục & Nhân lực Công nghệ',
        metricValue: 'AI · Bán dẫn',
        metricLabel: 'Cơn khát kỹ sư công nghệ cao dài hạn',
        summary: 'Kết nối trực tiếp đào tạo với nhu cầu thực tế của doanh nghiệp, nhưng đòi hỏi vốn cơ sở vật chất lớn.',
        bullets: [
          'Nhu cầu kỹ sư AI, dữ liệu, bán dẫn và an ninh mạng tạo thị trường rộng mở cho đào tạo công nghệ.',
          'Hệ sinh thái FPT giúp sinh viên thực chiến dự án và cung ứng ngược lại nguồn nhân lực cho FPT Software.',
          'Rào cản: Thời gian hoàn vốn dài, chi phí cố định cao — hiệu quả phụ thuộc tuyển sinh và tỷ lệ khai thác cơ sở.',
        ],
        accent: 'green',
        imageKey: 'education',
      },
    ],
    speakerNotes: [
      'Click qua 3 tab để làm rõ bức tranh ngành năm 2025 theo số liệu Bộ KH&CN, CBRE/MBS và FPTS.',
      'Nhấn mạnh điểm phân tích chín chắn: phân biệt tổng quy mô ngành công nghệ số 215 tỷ USD (có phần cứng) với mảng dịch vụ phần mềm của FPT.',
    ],
  },

  // SLIDE 33: SEGMENT REVENUE & PBT 2025
  {
    id: 33,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '4.2.1 & 4.2.2 Bảng 4.1 · Kết quả theo khối & 3 Lợi thế cạnh tranh chủ yếu',
    title: 'Công nghệ dẫn đầu Doanh thu (63,4%), Viễn thông vượt trội về Biên LNTT (22,4%)',
    subtitle: 'Ba khối có vai trò tài chính bổ trợ lẫn nhau, được nâng đỡ bởi 3 lợi thế cạnh tranh: dự án quốc tế, dịch vụ đồng bộ và hệ sinh thái nhân lực.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['Công nghệ', 'Viễn thông', 'Giáo dục, ĐT & Khác'],
        yAxisUnit: 'Tỷ trọng (%) & Biên LNTT (%)',
        decimals: 1,
        series: [
          {
            name: 'Tỷ trọng Doanh thu (%)',
            color: '#0066B3',
            values: [63.4, 27.8, 8.8],
            unit: '%',
          },
          {
            name: 'Tỷ trọng LNTT (%)',
            color: '#F37021',
            values: [45.3, 33.5, 21.3],
            unit: '%',
          },
          {
            name: 'Biên LNTT (%)',
            color: '#0DB14B',
            values: [13.3, 22.4, 45.2],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 4.1 (FPT, 2026a). Doanh thu: Công nghệ 44.475 tỷ · Viễn thông 19.507 tỷ · GD, ĐT & Khác 6.132 tỷ. FPT Retail (liên kết) không hợp nhất doanh thu.',
      },
      insights: [
        {
          label: 'Khối Công nghệ & Dự án quốc tế',
          value: '5.907 tỷ LNTT',
          text: 'Ký mới CNTT nước ngoài đạt 40.636 tỷ (+23,2%), thắng 26 dự án >10 triệu USD; bán chéo dịch vụ quản trị trọn gói.',
          accent: 'blue',
        },
        {
          label: 'Khối Viễn thông (Biên 22,4%)',
          value: '4.364 tỷ LNTT',
          text: 'Tạo tới 33,5% LNTT toàn Tập đoàn dù chỉ chiếm 27,8% doanh thu — dòng tiền thuê bao định kỳ ổn định.',
          accent: 'orange',
        },
        {
          label: 'Giáo dục, Đầu tư & Hệ sinh thái',
          value: '2.773 tỷ LNTT',
          text: 'Liên kết đào tạo–công nghệ–hạ tầng cung ứng nhân lực; lưu ý biên 45,2% bao gồm kết quả đầu tư & công ty liên kết.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Trình bày kết hợp 4.2.1 (Bảng 4.1) và 4.2.2 (3 lợi thế cạnh tranh chủ yếu ở trang 24 PDF): (1) Năng lực thực hiện dự án quốc tế, (2) Danh mục dịch vụ đồng bộ & bán chéo, (3) Hệ sinh thái liên kết đào tạo – công nghệ – hạ tầng.',
      'Lưu ý quản trị: giá trị ký mới 40.636 tỷ chưa phải doanh thu đã ghi nhận, và lợi thế quy mô chỉ thành hiện thực nếu tỷ lệ sử dụng nhân sự & tài sản đủ cao.',
    ],
  },

  // SLIDE 34: SECTION 4.3 & 4.3.1 COMPETITOR MATRIX & GROUP BENCHMARK (TABLE 4.2 & 4.3)
  {
    id: 34,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'ecosystem-matrix',
    theme: 'light',
    durationMinutes: 2,
    kicker: '4.3 & 4.3.1 Bảng 4.2 & 4.3 · Đối thủ cạnh tranh trong nước và quốc tế',
    title: 'Bản đồ Đối thủ trên 6 Phân khúc & Đối chiếu Quy mô Tập đoàn',
    subtitle: 'Xác định đối thủ theo sự giao thoa sản phẩm–thị trường thay vì xếp hạng quy mô toàn tập đoàn.',
    matrix: {
      table: {
        headers: ['Phân khúc', 'Đối thủ tiêu biểu', 'Áp lực cạnh tranh & Hệ quả lợi nhuận'],
        rows: [
          ['CNTT trong nước', 'CMC, Viettel Solutions, VNPT-IT, TMA, MISA', 'Cạnh tranh đấu thầu, điều khoản nghiệm thu; ép biên hợp đồng'],
          ['CNTT quốc tế', 'TCS, Infosys, Accenture, NTT DATA, Cognizant', 'Quy mô tư vấn & mạng khách lớn; áp lực giá & năng suất nhân sự'],
          ['Internet cố định', 'Viettel Telecom, VNPT; CMC (khách hàng DN)', 'Cạnh tranh giá cước, vùng phủ; tác động ARPU & chi phí giữ khách'],
          ['Nội dung số / Smart Home', 'Viettel, VNPT, Netflix, nền tảng video/camera', 'Cạnh tranh thời gian sử dụng, bản quyền nội dung & giá thiết bị'],
          ['IDC / Cloud', 'IDC: Viettel, VNPT, CMC, VNG · Cloud: AWS, Azure, GCP', 'Công suất & tiêu chuẩn; Hyperscaler vừa cạnh tranh vừa là đối tác'],
          ['Giáo dục', 'RMIT, VinUni, ĐH CMC, trường công lập; Vinschool', 'Cạnh tranh tuyển sinh, học phí, giảng viên; ảnh hưởng tỷ lệ lấp đầy'],
        ],
      },
      summaryPoints: [
        'Đối chiếu cấp Tập đoàn (Bảng 4.3): Viettel doanh thu 220.400 tỷ (LNTT ước 56.800 tỷ · biên 25,8%) — ưu thế hạ tầng viễn thông.',
        'FPT doanh thu 70.113 tỷ (LNTT 13.044 tỷ · biên 18,6%) — cân bằng công nghệ xuất khẩu và viễn thông.',
        'CMC (CMG, niên độ 04/2025–03/2026) doanh thu 9.561 tỷ (LNTT 611 tỷ · biên 6,4%) — giao thoa gần ở dịch vụ CNTT & IDC.',
      ],
    },
    speakerNotes: [
      'Theo đúng trình tự mục 4.3 trong PDF: nhận diện đối thủ trước khi phân tích tác động đến lợi nhuận ở mục 4.4.',
      'Nhấn mạnh nguyên tắc phân biệt IDC (hạ tầng trung tâm dữ liệu) và Cloud (điện toán đám mây): AWS, Azure, Google Cloud vừa cạnh tranh vừa là đối tác tích hợp.',
    ],
  },

  // SLIDE 35: SECTION 4.3.2 BROADBAND & IDC MARKET SHARE (TABLE 4.4)
  {
    id: 35,
    chapterNumber: 4,
    chapterTitle: 'Lợi thế ngành, cạnh tranh & 2026',
    layout: 'data-chart',
    theme: 'muted',
    durationMinutes: 2,
    kicker: '4.3.2 Bảng 4.4 · Thị trường cạnh tranh Viễn thông & Trung tâm dữ liệu',
    title: 'Thị phần Băng rộng cố định đi ngang ở 17,5%; Viettel dẫn đầu cả Internet & IDC',
    subtitle: 'Viettel và VNPT giữ vị thế thống lĩnh thị trường truy nhập Internet cố định; mở rộng hạ tầng cần thận trọng trước khi có khách thuê.',
    chart: {
      config: {
        kind: 'grouped-bar',
        labels: ['2021', '2022', '2023', '2024', '2025'],
        yAxisUnit: 'Thị phần thuê bao (%)',
        decimals: 1,
        series: [
          {
            name: 'Viettel (+5,3 đ.%)',
            color: '#0DB14B',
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
            color: '#F37021',
            values: [16.0, 17.9, 17.0, 17.5, 17.5],
            unit: '%',
          },
        ],
        footnote: 'Nguồn: Bảng 4.4 (FPTS, 2025; TelecomLead, 2026). Tương quan IDC (MBS/CBRE 12/2025): Viettel 41%, VNPT 24%, CMC 12%, FPT 11%, VNG 9%.',
      },
      insights: [
        {
          label: 'FPT Telecom (Băng rộng)',
          value: '17,5% (+1,5 đ.%)',
          text: 'Cải thiện so với 2021 (16,0%) nhưng đi ngang năm 2025 trước đà mở rộng liên tục của Viettel.',
          accent: 'orange',
        },
        {
          label: 'Áp lực ARPU khi bão hòa',
          value: 'Tránh cuộc đua giá',
          text: 'Khi thuê bao mới tăng chậm (3–4%/năm), giảm giá giành khách sẽ bào mòn trực tiếp biên lợi nhuận.',
          accent: 'blue',
        },
        {
          label: 'Tương quan thị phần IDC',
          value: 'FPT 11% vs Viettel 41%',
          text: 'Mở rộng công suất trung tâm dữ liệu cần đi kèm cam kết khách thuê để tránh gánh nặng khấu hao.',
          accent: 'green',
        },
      ],
    },
    speakerNotes: [
      'Chỉ ra xu hướng 5 năm: Viettel tăng đều từ 39,2% lên 44,5% (+5,3 đ.%), VNPT giảm từ 39,7% về 35,8%, FPT giữ ổn định vùng 17,5%.',
      'Lưu ý trung thực dữ liệu như báo cáo nêu: nguồn MBS/CBRE không ghi rõ mẫu số biểu đồ IDC là doanh thu hay công suất, nên chỉ đọc ở mức tương quan thị phần.',
    ],
  },
];
