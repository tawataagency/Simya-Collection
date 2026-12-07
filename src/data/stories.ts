import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coat'
  | 'suit'
  | 'dress'
  | 'knit'
  | 'bag'
  | 'blouse'
  | 'skirt'
  | 'trench';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-coat',
    title: 'پالتو برلین',
    icon: 'coat',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پالتو فوتر کمربنددار برلین',
        caption: 'دوخته شده از ۷۰٪ پشم مرینوس و کشمیر با تن‌خور راسته و آستر ساتن لطیف.',
        accentLabel: 'کالکشن پاییز و زمستان',
        targetProductId: 'simia-camel-coat',
        gradientClass: 'from-stone-900 via-amber-950 to-stone-950',
      },
      {
        id: 'st-1-2',
        headline: 'رنگ‌بندی شتری، اسپرسو و ذغالی',
        caption: 'امکان بررسی دقیق موجودی هر سایز از ۳۸ تا ۴۲ پیش از ثبت سفارش در صفحه محصول.',
        accentLabel: 'انتخاب سایز و رنگ',
        targetProductId: 'simia-camel-coat',
        gradientClass: 'from-stone-950 via-rose-950 to-stone-900',
      },
    ],
  },
  {
    id: 'story-suit',
    title: 'ست میلان',
    icon: 'suit',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست کت و شلوار لینن میلان',
        caption: 'ترکیب لینن طبیعی و تنسل ضدچروک در رنگ‌های شیری کرم و طوسی شنی.',
        accentLabel: 'استایل رسمی و روزمره',
        targetProductId: 'simia-linen-suit',
        gradientClass: 'from-neutral-900 via-stone-800 to-neutral-950',
      },
    ],
  },
  {
    id: 'story-dress',
    title: 'پیراهن ویولا',
    icon: 'dress',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پیراهن میدی ساتن ابریشمی',
        caption: 'یقه دراپه ظریف و کمربند هم‌رنگ در دو رنگ سبز زمردی و زرشکی شرابی.',
        accentLabel: 'مجلسی و عصرانه',
        targetProductId: 'simia-silk-dress',
        gradientClass: 'from-stone-900 via-emerald-950 to-stone-950',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت کشمیر',
    icon: 'knit',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست پلیور و ژاکت نرگس',
        caption: 'بافت کبریتی ظریف بدون پرزدهی مناسب لایه‌سازی زیر پالتو و ترنچ‌کت.',
        accentLabel: 'لطافت کشمیر',
        targetProductId: 'simia-cashmere-knit',
        gradientClass: 'from-stone-900 via-rose-950 to-stone-900',
      },
    ],
  },
  {
    id: 'story-acc',
    title: 'کیف و شال',
    icon: 'bag',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست چرم طبیعی و شال ابریشم',
        caption: 'کیف ساختارمند زرشکی همراه با شال توییل دست‌دوز در بسته‌بندی هدیه.',
        accentLabel: 'اکسسوری سیمیا',
        targetProductId: 'simia-scarf-bag-set',
        gradientClass: 'from-neutral-900 via-rose-950 to-neutral-950',
      },
    ],
  },
  {
    id: 'story-blouse',
    title: 'شومیز لاله',
    icon: 'blouse',
    slides: [
      {
        id: 'st-6-1',
        headline: 'شومیز کرپ ابریشم دکمه‌مخفی',
        caption: 'انتخابی لطیف و مرتب برای زیر کت و استایل روزمره اداری.',
        accentLabel: 'چهارفصل',
        targetProductId: 'simia-silk-blouse',
        gradientClass: 'from-stone-900 via-slate-800 to-stone-950',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پلیسه',
    icon: 'skirt',
    slides: [
      {
        id: 'st-7-1',
        headline: 'دامن میدی پلیسه صبا',
        caption: 'پیلی‌های حرارتی ماندگار با کمری تخت و کش مخفی راحت.',
        accentLabel: 'استایل زنانه',
        targetProductId: 'simia-pleated-skirt',
        gradientClass: 'from-zinc-900 via-stone-800 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ پاریس',
    icon: 'trench',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ترنچ‌کت گاباردین ضدآب',
        caption: 'دوخت کلاسیک مناسب روزهای بارانی پاییز و بهار در رنگ بژ و سرمه‌ای.',
        accentLabel: 'کلاسیک ماندگار',
        targetProductId: 'simia-trench-coat',
        gradientClass: 'from-stone-900 via-amber-950 to-stone-950',
      },
    ],
  },
];
