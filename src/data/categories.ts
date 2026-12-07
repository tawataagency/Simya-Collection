export type CategoryId =
  | 'all'
  | 'coats'
  | 'suits'
  | 'dresses'
  | 'knitwear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه پوشاک',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های پوشاک زنانه و اکسسوری در کالکشن سیمیا',
  },
  {
    id: 'coats',
    title: 'مانتو و پالتو',
    shortTitle: 'مانتو و پالتو',
    description: 'پالتوهای فوتر و کشمیر، ترنچ‌کت کلاسیک و مانتوهای لینن روزمره',
  },
  {
    id: 'suits',
    title: 'کت و شلوار',
    shortTitle: 'کت و شلوار',
    description: 'ست‌های دو تکه اداری و مجلسی با دوخت خوش‌فرم و تن‌خور آزاد',
  },
  {
    id: 'dresses',
    title: 'پیراهن و دامن',
    shortTitle: 'پیراهن و دامن',
    description: 'پیراهن‌های میدی ساتن ابریشمی و دامن‌های پلیسه خوش‌ایست',
  },
  {
    id: 'knitwear',
    title: 'بافت و شومیز',
    shortTitle: 'بافت و شومیز',
    description: 'پلیور و ژاکت‌های کشمیر، شومیزهای یقه کلاسیک و بالاتنه‌های چهارفصل',
  },
  {
    id: 'accessories',
    title: 'کیف، شال و اکسسوری',
    shortTitle: 'کیف و شال',
    description: 'کیف‌های چرمی روزمره و شال‌های ابریشمی هماهنگ با کالکشن',
  },
];
