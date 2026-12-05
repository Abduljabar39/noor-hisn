export type NavTab = 'home' | 'categories' | 'bookmarks';

export type ThemeMode = 'light' | 'dark';

export type ArabicFontSize = 'sm' | 'md' | 'lg' | 'xl';

export interface Dua {
  id: string;
  categoryId: string;
  titleEn: string;
  titleUr: string;
  titleGu: string;
  arabic: string;
  urdu: string;
  gujaratiScript: string;
  reference: string;
  virtue?: string;
  repeatCount: number;
}

export interface DuaCategory {
  id: string;
  titleEn: string;
  titleUr: string;
  titleGu: string;
  description: string;
}
