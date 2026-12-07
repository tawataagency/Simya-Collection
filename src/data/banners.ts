import type { CategoryId } from './categories';

import heroAtelierImg from '../assets/images/hero_simia_atelier_1796639066084.jpg';
import camelCoatImg from '../assets/images/simia_coat_camel_1796639065669.jpg';
import blazerSetImg from '../assets/images/simia_blazer_set_1796639066138.jpg';
import silkDressImg from '../assets/images/simia_silk_dress_1796639066685.jpg';
import cashmereKnitImg from '../assets/images/simia_cashmere_knit_1796639067628.jpg';
import scarfBagImg from '../assets/images/simia_scarf_bag_1796639066849.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-atelier',
    eyebrow: 'کالکشن پاییز و زمستان سیمیا',
    title: 'وقار و ظرافت، در هر دوخت',
    subtitle: 'پالتوهای پشمی برلین و ست‌های کت و شلوار لینن با تن‌خور دقیق و پارچه‌های طبیعی',
    ctaLabel: 'مشاهده پالتو برلین',
    targetProductId: 'simia-camel-coat',
    image: heroAtelierImg,
    gradientBg: 'from-[#1c1917] via-[#292524] to-[#44403c]',
  },
  {
    id: 'slide-suits',
    eyebrow: 'دوخت سفارشی و استایل اداری',
    title: 'ست‌های کت و شلوار میلان',
    subtitle: 'ترکیب پارچه لینن و تنسل ضدچروک در رنگ‌های خنثی و کلاسیک برای استایل چهارفصل',
    ctaLabel: 'بررسی ست کت و شلوار',
    targetProductId: 'simia-linen-suit',
    image: blazerSetImg,
    gradientBg: 'from-[#1c1917] via-[#312428] to-[#1c1917]',
  },
  {
    id: 'slide-dresses',
    eyebrow: 'مجلسی و عصرانه',
    title: 'درخشش لطیف ساتن ابریشمی',
    subtitle: 'پیراهن‌های میدی با یقه دراپه و دامن‌های پلیسه خوش‌فرم مناسب مراسم و مهمانی‌ها',
    ctaLabel: 'مشاهده پیراهن و دامن',
    targetCategory: 'dresses',
    image: silkDressImg,
    gradientBg: 'from-[#1c1917] via-[#134e4a] to-[#1c1917]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-coats',
    tag: 'فصل سرما و پاییز',
    title: 'مانتو و پالتوهای فوتر',
    subtitle: 'برش راسته و گرمابخش',
    categoryId: 'coats',
    image: camelCoatImg,
    surfaceGradient: 'from-stone-900 via-stone-800 to-amber-950',
  },
  {
    id: 'quad-suits',
    tag: 'رسمی و اداری',
    title: 'ست کت و شلوار زنانه',
    subtitle: 'لینن و فاستونی چهارفصل',
    categoryId: 'suits',
    image: blazerSetImg,
    surfaceGradient: 'from-neutral-900 via-stone-800 to-rose-950',
  },
  {
    id: 'quad-dresses',
    tag: 'مجلسی و میدی',
    title: 'پیراهن و دامن ساتن',
    subtitle: 'جلوه ابریشمی و پوشیده',
    categoryId: 'dresses',
    image: silkDressImg,
    surfaceGradient: 'from-stone-900 via-emerald-950 to-stone-900',
  },
  {
    id: 'quad-knit',
    tag: 'گرم و لطیف',
    title: 'بافت کشمیر و اکسسوری',
    subtitle: 'هماهنگ برای استایل لایه‌ای',
    categoryId: 'knitwear',
    image: cashmereKnitImg,
    surfaceGradient: 'from-zinc-900 via-stone-800 to-rose-950',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'f-cashmere', name: 'Merino & Cashmere', subtitle: 'الیاف پشم و کشمیر طبیعی' },
  { id: 'f-linen', name: 'Belgian Linen', subtitle: 'لینن خنک و تنفس‌پذیر' },
  { id: 'f-silk', name: 'Mulberry Silk', subtitle: 'ساتن و ابریشم توییل' },
  { id: 'f-tencel', name: 'Tencel Lyocell', subtitle: 'الیاف لطیف ضدچروک' },
  { id: 'f-gabardine', name: 'Gabardine Weave', subtitle: 'پارچه مقاوم ترنچ‌کت' },
  { id: 'f-leather', name: 'Full-Grain Leather', subtitle: 'چرم طبیعی دباغی‌شده' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-tailoring', name: 'Atelier Pattern', subtitle: 'الگوسازی استاندارد زنانه' },
  { id: 'c-palette', name: 'Warm Neutrals', subtitle: 'پالت رنگ‌های خنثی و اصیل' },
  { id: 'c-capsule', name: 'Capsule Wardrobe', subtitle: 'ست‌پذیری آسان قطعات' },
  { id: 'c-lining', name: 'Viscose Lining', subtitle: 'آسترکشی لطیف و بادوام' },
  { id: 'c-buttons', name: 'Natural Mother-of-Pearl', subtitle: 'دکمه‌های صدفی طبیعی' },
  { id: 'c-care', name: 'Timeless Care', subtitle: 'کیفیت ماندگار در هر فصل' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-coats',
    title: 'پالتوها و مانتوهای کالکشن',
    subtitle: 'مدل‌های برلین، ترنچ پاریس و مانتوهای لینن',
    categoryId: 'coats',
    image: camelCoatImg,
  },
  {
    id: 'spot-acc',
    title: 'کیف چرمی و شال‌های ابریشمی',
    subtitle: 'اکسسوری‌های تکمیل‌کننده استایل روزمره و مجلسی',
    categoryId: 'accessories',
    image: scarfBagImg,
  },
];
