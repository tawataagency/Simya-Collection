import type { CategoryId } from './categories';

import camelCoatImg from '../assets/images/simia_coat_camel_1796639065669.jpg';
import blazerSetImg from '../assets/images/simia_blazer_set_1796639066138.jpg';
import silkDressImg from '../assets/images/simia_silk_dress_1796639066685.jpg';
import cashmereKnitImg from '../assets/images/simia_cashmere_knit_1796639067628.jpg';
import scarfBagImg from '../assets/images/simia_scarf_bag_1796639066849.jpg';
import silkBlouseSvg from '../assets/images/simia_silk_blouse.svg';
import pleatedSkirtSvg from '../assets/images/simia_pleated_skirt.svg';
import wideTrouserSvg from '../assets/images/simia_wide_trouser.svg';
import trenchCoatSvg from '../assets/images/simia_trench_coat.svg';
import linenMantoSvg from '../assets/images/simia_linen_manto.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'simia-camel-coat',
    title: 'پالتو فوتر کمربنددار سیمیا مدل برلین',
    englishModel: 'SIMIA Berlin Wool Coat',
    brandName: 'SIMIA',
    categoryId: 'coats',
    categoryLabel: 'مانتو و پالتو',
    image: camelCoatImg,
    gallery: [camelCoatImg, trenchCoatSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پالتو بلند زنانه با یقه انگلیسی دو ردیفه، کمربند هم‌جنس و آستر ساتن تنفس‌پذیر.',
    fullDescription:
      'پالتو مدل برلین از پارچه پشمی ترکیبی با تراکم بالا دوخته شده است تا ایستایی شیک و گرمابخشی متعادل در روزهای پاییز و زمستان داشته باشد. برش راسته همراه با کمربند قابل تنظیم، آزادی انتخاب بین استایل رسمی و روزمره را فراهم می‌کند.',
    variants: [
      {
        id: 'coat-camel-38',
        label: 'شتری کلاسیک · سایز ۳۸ (M)',
        colorName: 'شتری کلاسیک',
        colorHex: '#b48356',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۸ (M)',
        price: 7850000,
        originalPrice: 8900000,
        stock: 7,
        image: camelCoatImg,
      },
      {
        id: 'coat-camel-40',
        label: 'شتری کلاسیک · سایز ۴۰ (L)',
        colorName: 'شتری کلاسیک',
        colorHex: '#b48356',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۰ (L)',
        price: 7850000,
        originalPrice: 8900000,
        stock: 4,
        image: camelCoatImg,
      },
      {
        id: 'coat-espresso-38',
        label: 'قهوه‌ای اسپرسو · سایز ۳۸ (M)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#442b20',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۸ (M)',
        price: 7950000,
        stock: 5,
        image: camelCoatImg,
      },
      {
        id: 'coat-charcoal-42',
        label: 'ذغالی مات · سایز ۴۲ (XL)',
        colorName: 'ذغالی مات',
        colorHex: '#292524',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۲ (XL)',
        price: 8100000,
        stock: 0,
        image: camelCoatImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: '۷۰٪ پشم مرینوس · ۳۰٪ کشمیر و الیاف تثبیت‌کننده' },
      { label: 'آستر داخلی', value: 'ساتن ویسکوز ضدالکتریسیته ساکن' },
      { label: 'قواره و تن‌خور', value: 'راسته کلاسیک (Standard Tailored Fit)' },
      { label: 'قد پالتو', value: '۱۱۵ سانتی‌متر (از سرشانه)' },
      { label: 'شرایط نگهداری', value: 'خشکشویی تخصصی؛ اتوکشی با بخار ملایم' },
    ],
    faqs: [
      {
        question: 'آیا قواره این پالتو مناسب پوشیدن روی بافت ضخیم است؟',
        answer: 'بله، الگوی حلقه آستین و سرشانه با فضای راحت طراحی شده تا بدون کشیدگی روی شومیز یا بافت قرار بگیرد.',
      },
      {
        question: 'چطور سایز مناسب خود را انتخاب کنم؟',
        answer: 'سایز ۳۶ معادل S، سایز ۳۸ معادل M، سایز ۴۰ معادل L و سایز ۴۲ معادل XL با قواره استاندارد ایرانی است.',
      },
    ],
  },
  {
    id: 'simia-linen-suit',
    title: 'ست کت و شلوار لینن زنانه سیمیا مدل میلان',
    englishModel: 'SIMIA Milan Linen Suit',
    brandName: 'SIMIA',
    categoryId: 'suits',
    categoryLabel: 'کت و شلوار',
    image: blazerSetImg,
    gallery: [blazerSetImg, wideTrouserSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کت دو ردیفه آستردار همراه با شلوار دم‌پا گشاد کمر بلند از پارچه لینن خنک.',
    fullDescription:
      'ست دو تکه میلان با دوخت دقیق سرشانه و شلوار پیلی‌دار خوش‌فرم، انتخابی ایده‌آل برای قرارهای کاری، مهمانی‌های نیمه‌رسمی و استفاده چهارفصل است.',
    variants: [
      {
        id: 'suit-ivory-36',
        label: 'شیری کرم · سایز ۳۶ (S)',
        colorName: 'شیری کرم',
        colorHex: '#ede6da',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۳۶ (S)',
        price: 6450000,
        originalPrice: 7300000,
        stock: 8,
        image: blazerSetImg,
      },
      {
        id: 'suit-ivory-38',
        label: 'شیری کرم · سایز ۳۸ (M)',
        colorName: 'شیری کرم',
        colorHex: '#ede6da',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۳۸ (M)',
        price: 6450000,
        originalPrice: 7300000,
        stock: 6,
        image: blazerSetImg,
      },
      {
        id: 'suit-stone-40',
        label: 'طوسی شنی · سایز ۴۰ (L)',
        colorName: 'طوسی شنی',
        colorHex: '#a8a29e',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۴۰ (L)',
        price: 6600000,
        stock: 3,
        image: blazerSetImg,
      },
    ],
    specs: [
      { label: 'ترکیب پارچه', value: '۶۵٪ لینن طبیعی · ۳۵٪ تنسل ضدچروک' },
      { label: 'اقلام ست', value: 'کت دو دکمه + شلوار راسته واید' },
      { label: 'نوع جیب', value: 'دو جیب پاکتی کاربردی روی کت و دو جیب جانبی روی شلوار' },
      { label: 'قد شلوار', value: '۱۰۵ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا پارچه لینن بعد از شست‌وشو آبرفت دارد؟',
        answer: 'پارچه پیش از برش بخاردهی و تثبیت شده است و در صورت شست‌وشو با آب سرد و شوینده ملایم تغییر سایز نخواهد داشت.',
      },
    ],
  },
  {
    id: 'simia-silk-dress',
    title: 'پیراهن مجلسی میدی ساتن ابریشمی سیمیا مدل ویولا',
    englishModel: 'SIMIA Viola Satin Dress',
    brandName: 'SIMIA',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و دامن',
    image: silkDressImg,
    gallery: [silkDressImg, pleatedSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پیراهن میدی با یقه دراپه ظریف، آستین کلوش تا آرنج و کمربند گره‌ای هم‌رنگ.',
    fullDescription:
      'پیراهن ویولا با درخشش ملایم ساتن ابریشمی و برش اریب در دامن، حرکتی سیال و پوشیده را برای مهمانی‌ها و مراسم ویژه به ارمغان می‌آورد.',
    variants: [
      {
        id: 'dress-sage-38',
        label: 'سبز زمردی مات · سایز ۳۸ (M)',
        colorName: 'سبز زمردی مات',
        colorHex: '#3f6255',
        optionGroupLabel: 'سایز پیراهن',
        optionValue: 'سایز ۳۸ (M)',
        price: 5280000,
        originalPrice: 5950000,
        stock: 9,
        image: silkDressImg,
      },
      {
        id: 'dress-burgundy-40',
        label: 'زرشکی شرابی · سایز ۴۰ (L)',
        colorName: 'زرشکی شرابی',
        colorHex: '#881337',
        optionGroupLabel: 'سایز پیراهن',
        optionValue: 'سایز ۴۰ (L)',
        price: 5280000,
        originalPrice: 5950000,
        stock: 5,
        image: silkDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن ابریشم مات با وزن متوسط و آستر کامل' },
      { label: 'قد پیراهن', value: '۱۲۵ سانتی‌متر (میدی بلند)' },
      { label: 'بسته شدن', value: 'زیپ مخفی پشت لباس + بند تنظیم کمر' },
      { label: 'آستین', value: 'سه‌ربع با سرآستین آزاد' },
    ],
    faqs: [
      {
        question: 'آیا پارچه بدن‌نما است؟',
        answer: 'خیر، تمامی رنگ‌های این مدل دارای آستر هم‌رنگ لطیف و غیربدن‌نما هستند.',
      },
    ],
  },
  {
    id: 'simia-cashmere-knit',
    title: 'ست پلیور و ژاکت کشمیر کبریتی سیمیا مدل نرگس',
    englishModel: 'SIMIA Narges Cashmere Knit',
    brandName: 'SIMIA',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و شومیز',
    image: cashmereKnitImg,
    gallery: [cashmereKnitImg, silkBlouseSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'بافت ظریف کبریتی نرم و ضدپرز متشکل از پلیور یقه گرد و ژاکت دکمه‌دار روزمره.',
    fullDescription:
      'ست دو تکه نرگس با الیاف ترکیبی کشمیر و پشم نرم بافته شده تا بدون ایجاد حساسیت پوستی، گرمای دلپذیر و استایلی لایه‌ای و مرتب بسازد.',
    variants: [
      {
        id: 'knit-oatmeal-sm',
        label: 'نباتی جو‌دوسر · سایز S/M',
        colorName: 'نباتی جو‌دوسر',
        colorHex: '#d6cbb9',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'فری‌سایز ۱ (۳۶ تا ۴۰)',
        price: 3490000,
        originalPrice: 4100000,
        stock: 14,
        image: cashmereKnitImg,
      },
      {
        id: 'knit-rose-lxl',
        label: 'رز خاکی · سایز L/XL',
        colorName: 'رز خاکی',
        colorHex: '#c49b96',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'فری‌سایز ۲ (۴۰ تا ۴۴)',
        price: 3490000,
        stock: 8,
        image: cashmereKnitImg,
      },
    ],
    specs: [
      { label: 'الیاف', value: '۴۵٪ کشمیر · ۳۵٪ پشم لطیف · ۲۰٪ نخ پنبه' },
      { label: 'نوع بافت', value: 'کبریتی عمودی با کشسانی متعادل' },
      { label: 'جزئیات ژاکت', value: 'دکمه‌های صدفی طبیعی و دو جیب روکار' },
    ],
    faqs: [
      {
        question: 'آیا پلیور و ژاکت به‌صورت جداگانه هم قابل استفاده هستند؟',
        answer: 'بله، هر دو تکه طراحی مستقل دارند و می‌توانید ژاکت را روی شومیز و پلیور را زیر پالتو بپوشید.',
      },
    ],
  },
  {
    id: 'simia-scarf-bag-set',
    title: 'ست کیف چرم طبیعی و شال ابریشم سیمیا مدل مهرآوا',
    englishModel: 'SIMIA Mehrava Leather & Silk',
    brandName: 'SIMIA',
    categoryId: 'accessories',
    categoryLabel: 'کیف، شال و اکسسوری',
    image: scarfBagImg,
    gallery: [scarfBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دوشی ساختارمند از چرم گاوی طبیعی همراه با شال ابریشم توییل دست‌دوز.',
    fullDescription:
      'اکسسوری هماهنگ مهرآوا با ترکیب چرم دانه ریز زرشکی و شال ابریشم با نقوش اسلیمی مدرن، تکمیل‌کننده استایل‌های پاییزی و رسمی شماست.',
    variants: [
      {
        id: 'acc-burgundy',
        label: 'زرشکی تیره · ست کامل',
        colorName: 'زرشکی تیره',
        colorHex: '#6b1d2f',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'کیف + شال ابریشم جعبه کادویی',
        price: 4950000,
        originalPrice: 5600000,
        stock: 11,
        image: scarfBagImg,
      },
      {
        id: 'acc-espresso',
        label: 'قهوه‌ای تیره · کیف تک',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#3f2e26',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'کیف دوشی چرم طبیعی',
        price: 3850000,
        stock: 6,
        image: scarfBagImg,
      },
    ],
    specs: [
      { label: 'جنس کیف', value: 'چرم طبیعی گاوی دباغی‌شده با یراق طلایی مات' },
      { label: 'ابعاد کیف', value: '۲۶ × ۱۹ × ۱۰ سانتی‌متر با بند قابل تنظیم' },
      { label: 'جنس شال', value: '۱۰۰٪ ابریشم توییل با دور دست‌دوز (۷۰ × ۲۰۰ سانتی‌متر)' },
    ],
    faqs: [
      {
        question: 'آیا بند دوشی کیف قابل جدا شدن است؟',
        answer: 'بله، کیف هم به‌صورت دستی و هم با بند بلند دوشی قابل استفاده است.',
      },
    ],
  },
  {
    id: 'simia-silk-blouse',
    title: 'شومیز ابریشمی دکمه‌مخفی سیمیا مدل لاله',
    englishModel: 'SIMIA Laleh Silk Blouse',
    brandName: 'SIMIA',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و شومیز',
    image: silkBlouseSvg,
    gallery: [silkBlouseSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز لطیف با یقه هفت ظریف، سرآستین دکمه‌دار و ایستایی آزاد برای زیر کت یا مانتو.',
    fullDescription:
      'شومیز لاله از کرپ ابریشم مات دوخته شده تا بدون چروک‌پذیری زیاد در طول روز، لطافت و وقار استایل اداری و روزمره را حفظ کند.',
    variants: [
      {
        id: 'blouse-ivory-38',
        label: 'سفید شیری · سایز ۳۸ (M)',
        colorName: 'سفید شیری',
        colorHex: '#f5f0e8',
        optionGroupLabel: 'سایز شومیز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2180000,
        originalPrice: 2490000,
        stock: 15,
        image: silkBlouseSvg,
      },
      {
        id: 'blouse-blush-40',
        label: 'صورتی چرک · سایز ۴۰ (L)',
        colorName: 'صورتی چرک',
        colorHex: '#d6a4a4',
        optionGroupLabel: 'سایز شومیز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2180000,
        stock: 9,
        image: silkBlouseSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ ابریشم مات تنفس‌پذیر' },
      { label: 'قد شومیز', value: '۶۸ سانتی‌متر' },
      { label: 'شست‌وشو', value: 'شست‌وشوی دستی یا برنامه لباس حساس با آب ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا دکمه‌ها قابل مشاهده هستند؟',
        answer: 'در طراحی جلو از پل مخفی استفاده شده تا سطح شومیز یکدست و مینیمال دیده شود.',
      },
    ],
  },
  {
    id: 'simia-pleated-skirt',
    title: 'دامن پلیسه میدی کمربنددار سیمیا مدل صبا',
    englishModel: 'SIMIA Saba Pleated Skirt',
    brandName: 'SIMIA',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دامن میدی پلیسه ظریف با کمر کش‌دوزی‌شده راحت و آستر لطیف ضدچسبندگی.',
    fullDescription:
      'دامن صبا با پیلی‌های حرارتی ماندگار و کمربند متضاد زرشکی، به‌راحتی با بافت، شومیز و کت کوتاه ست می‌شود.',
    variants: [
      {
        id: 'skirt-sand-sm',
        label: 'شنی بژ · سایز S/M',
        colorName: 'شنی بژ',
        colorHex: '#dfd3c3',
        optionGroupLabel: 'سایز دامن',
        optionValue: 'مناسب سایز ۳۶ تا ۴۰',
        price: 2450000,
        originalPrice: 2850000,
        stock: 12,
        image: pleatedSkirtSvg,
      },
      {
        id: 'skirt-olive-lxl',
        label: 'زیتونی دودی · سایز L/XL',
        colorName: 'زیتونی دودی',
        colorHex: '#6b705c',
        optionGroupLabel: 'سایز دامن',
        optionValue: 'مناسب سایز ۴۰ تا ۴۴',
        price: 2450000,
        stock: 6,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ ژورژت پلیسه حرارتی با آستر کامل' },
      { label: 'قد دامن', value: '۸۴ سانتی‌متر' },
      { label: 'نوع کمر', value: 'کمری تخت جلو + کش مخفی در پشت' },
    ],
    faqs: [
      {
        question: 'آیا خط پیلی بعد از شست‌وشو باز می‌شود؟',
        answer: 'خیر، پیلی‌ها به‌صورت صنعتی و حرارتی تثبیت شده‌اند و پس از خشک شدن روی چوب‌لباسی کاملاً حفظ می‌شوند.',
      },
    ],
  },
  {
    id: 'simia-wide-trouser',
    title: 'شلوار پارچه‌ای واید پیلی‌دار سیمیا مدل تارا',
    englishModel: 'SIMIA Tara Wide Trouser',
    brandName: 'SIMIA',
    categoryId: 'suits',
    categoryLabel: 'کت و شلوار',
    image: wideTrouserSvg,
    gallery: [wideTrouserSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'شلوار کمر بلند با پیلی جلو و ایستایی لخت از پارچه فاستونی چهارفصل.',
    fullDescription:
      'شلوار تارا با خط اتوی دائم و فاق استاندارد، قد را کشیده‌تر نشان می‌دهد و برای ست کردن با کت، شومیز یا پالتو گزینه‌ای پایه در کمد لباس است.',
    variants: [
      {
        id: 'trouser-black-38',
        label: 'مشکی پرکلاغی · سایز ۳۸',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#1c1917',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'سایز ۳۸ (دور کمر ۷۲)',
        price: 2390000,
        stock: 10,
        image: wideTrouserSvg,
      },
      {
        id: 'trouser-taupe-40',
        label: 'موکا خاکستری · سایز ۴۰',
        colorName: 'موکا خاکستری',
        colorHex: '#78716c',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'سایز ۴۰ (دور کمر ۷۶)',
        price: 2390000,
        stock: 7,
        image: wideTrouserSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'فاستونی ظریف ترکیبی بدون پرزدهی' },
      { label: 'قد شلوار', value: '۱۰۶ سانتی‌متر با قابلیت تنظیم ۵ سانتی‌متر در پایین' },
      { label: 'جیب', value: 'دو جیب اریب استاندارد در طرفین' },
    ],
    faqs: [
      {
        question: 'آیا پارچه شلوار زانو می‌اندازد؟',
        answer: 'وجود درصد کنترل‌شده الاستین در بافت فاستونی مانع تغییر فرم در ناحیه زانو می‌شود.',
      },
    ],
  },
  {
    id: 'simia-trench-coat',
    title: 'ترنچ‌کت کلاسیک ضدآب سیمیا مدل پاریس',
    englishModel: 'SIMIA Paris Trench Coat',
    brandName: 'SIMIA',
    categoryId: 'coats',
    categoryLabel: 'مانتو و پالتو',
    image: trenchCoatSvg,
    gallery: [trenchCoatSvg, camelCoatImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'ترنچ‌کت بارانی با پارچه گاباردین ضدنفوذ قطرات آب، یقه بلیزر و سگک کمر.',
    fullDescription:
      'ترنچ‌کت پاریس برای روزهای بارانی پاییز و بهار طراحی شده است؛ پارچه گاباردین پنبه‌ای با روکش دفع آب و آستر چهارخانه سبک.',
    variants: [
      {
        id: 'trench-beige-38',
        label: 'بژ کلاسیک · سایز ۳۸ (M)',
        colorName: 'بژ کلاسیک',
        colorHex: '#d8c3a5',
        optionGroupLabel: 'سایز ترنچ‌کت',
        optionValue: 'سایز ۳۸ (M)',
        price: 5890000,
        originalPrice: 6600000,
        stock: 8,
        image: trenchCoatSvg,
      },
      {
        id: 'trench-navy-40',
        label: 'سرمه‌ای تیره · سایز ۴۰ (L)',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#1e293b',
        optionGroupLabel: 'سایز ترنچ‌کت',
        optionValue: 'سایز ۴۰ (L)',
        price: 5890000,
        stock: 5,
        image: trenchCoatSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'گاباردین کتان ضدآب تنفس‌پذیر' },
      { label: 'قد کار', value: '۱۱۰ سانتی‌متر' },
      { label: 'جزئیات', value: 'دکمه‌های شاخ‌نما، کمربند و مچ‌بند قابل تنظیم' },
    ],
    faqs: [],
  },
  {
    id: 'simia-linen-manto',
    title: 'مانتو لینن تابستانه سیمیا مدل سارا',
    englishModel: 'SIMIA Sara Linen Manto',
    brandName: 'SIMIA',
    categoryId: 'coats',
    categoryLabel: 'مانتو و پالتو',
    image: linenMantoSvg,
    gallery: [linenMantoSvg],
    hasVariants: true,
    shortDescription:
      'مانتو خنک و سبک با آستین رگلان، دکمه‌های چوبی و کمربند ظریف گره‌ای.',
    fullDescription:
      'مانتو سارا از لینن شسته‌شده لطیف برای فصل‌های گرم سال طراحی شده و در رنگ‌های خنثی و سبز نعنایی عرضه می‌شود.',
    variants: [
      {
        id: 'manto-sage-1',
        label: 'سبز نعنایی ملایم · سایز ۱',
        colorName: 'سبز نعنایی ملایم',
        colorHex: '#b8ccc0',
        optionGroupLabel: 'سایز مانتو',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 3150000,
        stock: 11,
        image: linenMantoSvg,
      },
      {
        id: 'manto-cream-2',
        label: 'کرم طبیعی · سایز ۲',
        colorName: 'کرم طبیعی',
        colorHex: '#ede6da',
        optionGroupLabel: 'سایز مانتو',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 3150000,
        stock: 7,
        image: linenMantoSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: '۱۰۰٪ لینن خنک تنفس‌پذیر' },
      { label: 'قد مانتو', value: '۱۰۸ سانتی‌متر' },
      { label: 'نحوه بسته شدن', value: 'دکمه مخفی + بند تنظیم کمر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
