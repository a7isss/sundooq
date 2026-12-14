import type { ComponentType } from 'react';

export type Lang = 'ar' | 'en';

export type ToolCategoryId =
  | 'arabic'
  | 'pdf'
  | 'image'
  | 'calculators'
  | 'dev';

export interface CategoryMeta {
  id: ToolCategoryId;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  accent: string;
}

export interface ToolMeta {
  id: string;
  category: ToolCategoryId;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  keywords: string[];
  icon: string;
  featured?: boolean;
  badgeAr?: string;
  badgeEn?: string;
  component: () => Promise<{ default: ComponentType }>;
}
