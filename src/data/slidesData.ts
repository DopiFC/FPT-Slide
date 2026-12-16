import type { SlideData } from '../types/presentation';
import { slidesPart1 } from './slidesPart1';
import { slidesPart2 } from './slidesPart2';
import { slidesPart3 } from './slidesPart3';

export interface ChapterMeta {
  number: number;
  title: string;
  shortTitle: string;
  accent: 'blue' | 'orange' | 'green';
}

export const CHAPTERS: ChapterMeta[] = [
  { number: 0, title: 'Mở đầu & Danh sách Nhóm 5', shortTitle: 'Mở đầu', accent: 'blue' },
  { number: 1, title: 'Tổng hợp thông tin Báo cáo Tài chính', shortTitle: 'Câu 1 · Tổng hợp BCTC', accent: 'blue' },
  { number: 2, title: 'Phân tích Tỷ trọng & Xu hướng', shortTitle: 'Câu 2 · Tỷ trọng & Xu hướng', accent: 'orange' },
  { number: 3, title: 'Phân tích Năng lực Tài chính', shortTitle: 'Câu 3 · Năng lực TC', accent: 'green' },
  { number: 4, title: 'Lợi thế Ngành, Cạnh tranh & Cập nhật 2026', shortTitle: 'Câu 4 · Cạnh tranh & 2026', accent: 'blue' },
  { number: 5, title: 'Quản trị Rủi ro, Kết luận & Tài liệu', shortTitle: 'Câu 5 · Rủi ro & Kết luận', accent: 'orange' },
];

export const slidesData: SlideData[] = [
  ...slidesPart1,
  ...slidesPart2,
  ...slidesPart3,
];
