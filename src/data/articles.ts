import heroAtelierImg from '../assets/images/hero_simia_atelier_1796639066084.jpg';
import blazerSetImg from '../assets/images/simia_blazer_set_1796639066138.jpg';
import cashmereKnitImg from '../assets/images/simia_cashmere_knit_1796639067628.jpg';
import scarfBagImg from '../assets/images/simia_scarf_bag_1796639066849.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-capsule-wardrobe',
    title: 'اصول ساخت کمد کپسولی زنانه با رنگ‌های خنثی و دوخت ماندگار',
    excerpt:
      'چگونه با انتخاب ۶ تا ۸ قطعه اصلی شامل پالتو شتری، کت و شلوار لینن و شومیز ابریشمی ده‌ها ست متنوع بسازیم.',
    content: [
      'کمد کپسولی بر پایه لباس‌هایی شکل می‌گیرد که هم از نظر رنگ و هم از نظر فرم به‌سادگی با یکدیگر هماهنگ شوند. رنگ‌های شتری، شیری کرم، ذغالی و سبز زمردی مات پایه‌ای انعطاف‌پذیر می‌سازند.',
      'انتخاب پارچه‌های طبیعی مانند پشم مرینوس، لینن و ابریشم باعث می‌شود لباس حتی پس از استفاده‌های مکرر ایستایی و ظاهر مرتب خود را حفظ کند.',
      'افزودن یک اکسسوری شاخص مانند کیف چرم زرشکی یا شال ابریشم طرح‌دار، بدون شلوغ کردن استایل به ترکیب روزانه روح تازه‌ای می‌بخشد.',
    ],
    author: 'تحریریه مد سیمیا',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroAtelierImg,
    featured: true,
  },
  {
    id: 'art-cashmere-care',
    title: 'راهنمای شست‌وشو و نگهداری از لباس‌های کشمیر و پشم طبیعی',
    excerpt: 'نکات ساده برای جلوگیری از پرزدهی و حفظ نرمی بافت در فصل‌های سرد.',
    content: [
      'لباس‌های بافت کشمیر و پشم را با آب خنک و شوینده ملایم مخصوص پشم بشویید و هرگز برای خشک کردن آن‌ها را نچلانید.',
      'پس از آبکشی، لباس را روی حوله تمیز به‌صورت افقی پهن کنید تا فرم سرشانه و آستین‌ها تغییر نکند.',
    ],
    author: 'آتلیه دوخت سیمیا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: cashmereKnitImg,
  },
  {
    id: 'art-linen-tailoring',
    title: 'چرا ترکیب لینن و تنسل بهترین انتخاب برای کت و شلوارهای چهارفصل است؟',
    excerpt: 'آشنایی با تنفس‌پذیری پارچه لینن و نقش الیاف تنسل در کاهش چروک‌پذیری.',
    content: [
      'لینن خالص به دلیل جریان هوای عالی در روزهای گرم بسیار محبوب است، اما در ترکیب با ۳۵ درصد تنسل، نرمی بیشتری پیدا کرده و بسیار کمتر چروک می‌شود.',
      'این ترکیب پارچه برای ست‌های اداری و استفاده روزمره در محیط کار ایستایی مرتب‌تری ایجاد می‌کند.',
    ],
    author: 'تحریریه مد سیمیا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: blazerSetImg,
  },
  {
    id: 'art-silk-scarf-styling',
    title: 'انتخاب شال ابریشمی و کیف چرمی متناسب با پالتوهای پاییزی',
    excerpt: 'هماهنگی بافت‌های مات پشمی با درخشش ملایم ابریشم توییل و چرم طبیعی.',
    content: [
      'در استایل‌های پاییزی و زمستانی، کنار هم قرار دادن بافت‌های متضاد مانند پالتو فوتر مات در کنار کیف چرم و شال ابریشمی جلوه‌ای عمیق و ظریف می‌سازد.',
    ],
    author: 'تحریریه مد سیمیا',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: scarfBagImg,
  },
];
