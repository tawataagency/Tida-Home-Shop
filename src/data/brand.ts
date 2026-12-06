export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'tida-home-shop',
  persianName: 'تیدا هوم شاپ',
  latinName: 'Tida Home Shop',
  domainTitle: 'ظروف آشپزخانه، ماگ و لوازم پذیرایی',
  slogan: 'ظروفِ رنگی و خاص برای حالِ خوب خانه و آشپزخانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی تیدا هوم شاپ — عرضه مجموعه‌ای رنگارنگ و کاربردی از ماگ‌های خاص، ظروف سرامیکی فانتزی، ست‌های چای‌خوری، لوازم پذیرایی و نظم‌دهنده‌های آشپزخانه برای چیدمان منزل، هدیه و جهیزیه.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و موجودی نمایشی و نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/726838784_17920121532392086_799142532578331276_n_33dd828c.jpg`,
  palette: {
    primary: '#AD5747',
    primaryHover: '#964738',
    primarySoft: 'rgba(173, 87, 71, 0.11)',
    secondary: '#4E6E5D',
    background: '#FAF7F5',
    surface: '#FFFFFF',
    surfaceAlt: '#F4ECE7',
    text: '#2D1E1B',
    muted: '#7A635C',
    border: '#E8DDD6',
    dark: '#3B2824',
    darkElevated: '#4A342F',
  },
  searchKeywords: [
    'ماگ سرامیکی',
    'ظروف فانتزی',
    'ست پذیرایی',
    'قوری و فنجان',
    'کاسه صبحانه',
    'بانکه آشپزخانه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
