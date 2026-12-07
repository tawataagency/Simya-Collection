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
  id: 'simia-collection',
  persianName: 'سیمیا کالکشن',
  latinName: 'SIMIA COLLECTION',
  domainTitle: 'فروش آنلاین انواع پوشاک زنانه',
  slogan: 'وقار و ظرافت، در هر دوخت',
  description:
    'پیش‌نمایش فروشگاه اینترنتی سیمیا کالکشن برای نمایش انواع پوشاک زنانه شامل مانتو، پالتو، کت و شلوار، پیراهن مجلسی، بافت و اکسسوری با تمرکز بر انتخاب شفاف رنگ، سایز و جنس پارچه.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط خرید نمونه هستند.',
  palette: {
    primary: '#9f1239',
    primaryHover: '#881337',
    primarySoft: 'rgba(159, 18, 57, 0.09)',
    secondary: '#0f766e',
    background: '#faf9f7',
    surface: '#ffffff',
    surfaceAlt: '#f4f1ed',
    text: '#1c1917',
    muted: '#78716c',
    border: '#e7e2dc',
    dark: '#1c1917',
    darkElevated: '#292524',
  },
  searchKeywords: [
    'پالتو و مانتو',
    'کت و شلوار لینن',
    'پیراهن ساتن',
    'بافت کشمیر',
    'شومیز ابریشمی',
    'کیف و شال',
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
