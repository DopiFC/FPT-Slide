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
  { number: 0, title: 'Mở đầu & Lộ trình', shortTitle: 'Mở đầu', accent: 'blue' },
  { number: 1, title: 'Chương 1: Tổng hợp thông tin BCTC', shortTitle: 'Ch. 1 · Tổng quan', accent: 'blue' },
  { number: 2, title: 'Chương 2: Tỷ trọng & Xu hướng', shortTitle: 'Ch. 2 · Xu hướng', accent: 'orange' },
  { number: 3, title: 'Chương 3: Năng lực Tài chính', shortTitle: 'Ch. 3 · Tài chính', accent: 'green' },
  { number: 4, title: 'Chương 4: Cạnh tranh & Cập nhật 2026', shortTitle: 'Ch. 4 · Cạnh tranh', accent: 'blue' },
  { number: 5, title: 'Chương 5: Quản trị Rủi ro & Hành động', shortTitle: 'Ch. 5 · Rủi ro', accent: 'orange' },
];

export const slidesData: SlideData[] = [
  ...slidesPart1,
  ...slidesPart2,
  ...slidesPart3,
];
