import type { CategoryId } from './categories';

import mugFloralImg from '../assets/images/product_ceramic_mug_floral_1796564601096.jpg';
import servingPlatterImg from '../assets/images/product_serving_platter_set_1796564600913.jpg';
import teapotSetImg from '../assets/images/product_teapot_kettle_set_1796564601027.jpg';
import breakfastBowlsImg from '../assets/images/product_breakfast_bowl_set_1796564601752.jpg';
import storageJarsImg from '../assets/images/product_glass_storage_jars_1796564602183.jpg';
import mugRainbowSvg from '../assets/images/product_mug_rainbow_boho.svg';
import woodenTraySvg from '../assets/images/product_wooden_serving_tray.svg';
import cakeStandSvg from '../assets/images/product_cake_stand_ceramic.svg';
import teacupPairSvg from '../assets/images/product_teacup_saucer_pair.svg';
import shakersDuoSvg from '../assets/images/product_salt_pepper_shakers.svg';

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
    id: 'tida-mug-floral-daisy',
    title: 'ماگ سرامیکی دست‌ساز طرح گل بابونه و خال‌خالی',
    englishModel: 'Tida Daisy Speckle Mug',
    brandName: 'Tida Home Shop',
    categoryId: 'mugs',
    categoryLabel: 'ماگ و لیوان فانتزی',
    image: mugFloralImg,
    gallery: [mugFloralImg, mugRainbowSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ماگ سرامیکی لعاب‌دار با نقش ظریف گل‌های پاستلی، دسته ارگونومیک و بدنه ضخیم نگهدارنده دما.',
    fullDescription:
      'این ماگ نمونه از مجموعه تیدا هوم شاپ با الهام از بافت سرامیک‌های دست‌ساز و طرح گل‌های مینیاتوری طراحی شده است. گزینه ای ایده‌آل برای سرو قهوه، دمنوش یا چیدمان شلف آشپزخانه و هدیه‌دادن (مشخصات و قیمت به‌عنوان داده نمونه پیش‌نمایش درج شده‌اند).',
    variants: [
      {
        id: 'mug-daisy-cream-320',
        label: 'کرم خال‌خالی · ۳۲۰ میلی‌لیتر',
        colorName: 'کرم خال‌خالی',
        colorHex: '#E8DDD0',
        optionGroupLabel: 'حجم و ابعاد',
        optionValue: '۳۲۰ میلی‌لیتر · ارتفاع ۹.۵ سانتی‌متر',
        price: 385000,
        originalPrice: 440000,
        stock: 14,
        image: mugFloralImg,
      },
      {
        id: 'mug-daisy-rose-320',
        label: 'گلبهی تراکوتا · ۳۲۰ میلی‌لیتر',
        colorName: 'گلبهی تراکوتا',
        colorHex: '#C87564',
        optionGroupLabel: 'حجم و ابعاد',
        optionValue: '۳۲۰ میلی‌لیتر · ارتفاع ۹.۵ سانتی‌متر',
        price: 395000,
        originalPrice: 440000,
        stock: 7,
        image: mugFloralImg,
      },
      {
        id: 'mug-daisy-sage-380',
        label: 'سبز مریم‌گلی · ۳۸۰ میلی‌لیتر',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#6F8B7B',
        optionGroupLabel: 'حجم و ابعاد',
        optionValue: '۳۸۰ میلی‌لیتر · ماگ بزرگ',
        price: 435000,
        stock: 0,
        image: mugFloralImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'سرامیک استون‌ویر پخته‌شده در دمای بالا (نمونه)' },
      { label: 'نوع لعاب', value: 'لعاب براق خال‌خالی مقاوم در برابر تغییر رنگ' },
      { label: 'کاربرد پیشنهادی', value: 'نوشیدنی گرم و سرد، هدیه و دکور کافی‌بار' },
      { label: 'نگهداری', value: 'مناسب شست‌وشوی ملایم دستی؛ بدون لب‌پریدگی آسان' },
    ],
    faqs: [
      {
        question: 'آیا طرح گل روی بدنه با شست‌وشو پاک می‌شود؟',
        answer: 'در طراحی نمونه، نقش گل‌ها زیر لعاب شفاف تثبیت شده تا در استفاده روزمره کدر یا پاک نشود.',
      },
      {
        question: 'این ماگ برای بسته‌بندی هدیه مناسب است؟',
        answer: 'بله، ابعاد ۳۲۰ میلی‌لیتری آن یکی از محبوب‌ترین اندازه‌ها برای پک‌های هدیه کافی‌بار و جهیزیه است.',
      },
    ],
  },
  {
    id: 'tida-platter-scallop-set',
    title: 'ست دیس سرو لبه‌دالبر و پیاله‌های سس سرامیکی (۴ تکه)',
    englishModel: 'Tida Scallop Serving Set',
    brandName: 'Tida Home Shop',
    categoryId: 'serving',
    categoryLabel: 'لوازم پذیرایی',
    image: servingPlatterImg,
    gallery: [servingPlatterImg, woodenTraySvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سرویس پذیرایی ۴ تکه شامل یک دیس بیضی لبه‌دالبر و سه پیاله دیپ در رنگ‌های پاستلی هماهنگ.',
    fullDescription:
      'ست پذیرایی لبه‌دالبر برای سرو فینگرفود، پنیر و زیتون، شیرینی و دورچین میز مهمانی طراحی شده است. ترکیب رنگ مریم‌گلی، گلبهی و کرم جلوه‌ای چشم‌نواز به میز پذیرایی می‌بخشد (اطلاعات به‌صورت نمونه پیش‌نمایش است).',
    variants: [
      {
        id: 'platter-sage-mix-4pc',
        label: 'ترکیب مریم‌گلی و گلبهی · ۴ تکه',
        colorName: 'مریم‌گلی و گلبهی',
        colorHex: '#7D9B8B',
        optionGroupLabel: 'ترکیب ست',
        optionValue: '۱ دیس ۳۲ سانت + ۳ پیاله ۱۰ سانت',
        price: 1280000,
        originalPrice: 1490000,
        stock: 9,
        image: servingPlatterImg,
      },
      {
        id: 'platter-rose-mix-6pc',
        label: 'ست مهمانی رز خاکی · ۶ تکه',
        colorName: 'رز خاکی و کرم',
        colorHex: '#C28A88',
        optionGroupLabel: 'ترکیب ست',
        optionValue: '۱ دیس ۳۲ سانت + ۵ پیاله ۱۰ سانت',
        price: 1620000,
        stock: 5,
        image: servingPlatterImg,
      },
    ],
    specs: [
      { label: 'تعداد اقلام', value: '۴ تکه یا ۶ تکه بسته به نسخه انتخابی' },
      { label: 'جنس', value: 'سرامیک لعاب‌دار با حاشیه کنگره‌ای دالبر' },
      { label: 'ابعاد دیس اصلی', value: '۳۲ × ۲۰ سانتی‌متر (تقریبی نمونه)' },
      { label: 'مناسب برای', value: 'میز عصرانه، سرو مزه، دسر و جهیزیه' },
    ],
    faqs: [
      {
        question: 'آیا پیاله‌های سس به‌صورت جداگانه روی میز چیده می‌شوند؟',
        answer: 'بله، هر پیاله پایه صاف مجزا دارد و می‌توانید در کنار دیس یا درون سینی‌های دیگر هم بچینید.',
      },
    ],
  },
  {
    id: 'tida-teapot-wood-handle',
    title: 'ست قوری سرامیکی دسته چوبی و دو فنجان طرح باغ بهار',
    englishModel: 'Tida Spring Teapot Trio',
    brandName: 'Tida Home Shop',
    categoryId: 'tea',
    categoryLabel: 'قوری و فنجان',
    image: teapotSetImg,
    gallery: [teapotSetImg, teacupPairSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'قوری سرامیکی دست‌نقش با دسته چوب طبیعی و دو فنجان ست، مناسب دم‌نوش و چای دونفره.',
    fullDescription:
      'این ست چای‌خوری با بدنه سفالی لعاب‌خورده پاستلی و دسته چوبی قوسی‌شکل، هم برای سرو روزانه چای و دمنوش و هم برای دکوراسیون آشپزخانه و ویترین بسیار محبوب است.',
    variants: [
      {
        id: 'teapot-pastel-750',
        label: 'پاستلی باغ بهار · ۷۵۰ میلی‌لیتر',
        colorName: 'پاستلی گل‌دار',
        colorHex: '#9BB5A6',
        optionGroupLabel: 'گنجایش قوری',
        optionValue: 'قوری ۷۵۰ میلی‌لیتر + ۲ فنجان',
        price: 1450000,
        originalPrice: 1680000,
        stock: 6,
        image: teapotSetImg,
      },
      {
        id: 'teapot-terracotta-950',
        label: 'تراکوتا گرم · ۹۵۰ میلی‌لیتر',
        colorName: 'تراکوتا و کرم',
        colorHex: '#C87564',
        optionGroupLabel: 'گنجایش قوری',
        optionValue: 'قوری ۹۵۰ میلی‌لیتر + ۲ فنجان',
        price: 1620000,
        stock: 4,
        image: teapotSetImg,
      },
    ],
    specs: [
      { label: 'اقلام بسته', value: '۱ عدد قوری درب‌دار + ۲ عدد فنجان هماهنگ' },
      { label: 'جنس بدنه و دسته', value: 'سرامیک لعاب‌دار + دسته قوسی چوب راش (نمونه)' },
      { label: 'نکته شست‌وشو', value: 'به دلیل دسته چوبی، شست‌وشوی دستی پیشنهاد می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا قوری را می‌توان مستقیم روی شعله گاز گذاشت؟',
        answer: 'خیر، قوری‌های سرامیکی برای دم‌کردن با آب جوش داخل قوری طراحی شده‌اند و مناسب حرارت مستقیم شعله نیستند.',
      },
    ],
  },
  {
    id: 'tida-bowls-pastel-6pc',
    title: 'ست ۶ تکه کاسه و پیش‌دستی صبحانه سرامیکی پاستلی',
    englishModel: 'Tida Pastel Breakfast Set',
    brandName: 'Tida Home Shop',
    categoryId: 'ceramics',
    categoryLabel: 'ظروف سرامیکی',
    image: breakfastBowlsImg,
    gallery: [breakfastBowlsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کاسه و بشقاب‌های قابل چیدمان روی هم با لعاب نقطه‌دار در طیف صورتی، کرم، مریم‌گلی و تراکوتا.',
    fullDescription:
      'این مجموعه رنگارنگ برای سرو گرانولا، سوپ، سالاد و صبحانه‌های آخر هفته طراحی شده و به دلیل رنگ‌های مکمل، چیدمان زیبایی روی اپن و داخل شلف آشپزخانه می‌سازد.',
    variants: [
      {
        id: 'bowls-mix-6pc',
        label: 'ست ترکیبی ۴ رنگ · ۶ تکه',
        colorName: 'ترکیبی پاستلی',
        colorHex: '#DFB1B1',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: '۳ کاسه + ۳ پیش‌دستی',
        price: 1380000,
        originalPrice: 1590000,
        stock: 11,
        image: breakfastBowlsImg,
      },
      {
        id: 'bowls-mix-12pc',
        label: 'ست جهیزیه ۶ نفره · ۱۲ تکه',
        colorName: 'ترکیبی پاستلی کامل',
        colorHex: '#C87564',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: '۶ کاسه + ۶ پیش‌دستی',
        price: 2590000,
        stock: 5,
        image: breakfastBowlsImg,
      },
    ],
    specs: [
      { label: 'قطر کاسه‌ها', value: '۱۵ سانتی‌متر · عمق ۶.۵ سانتی‌متر (نمونه)' },
      { label: 'قطر پیش‌دستی', value: '۱۹ سانتی‌متر' },
      { label: 'پوشش سطح', value: 'لعاب استون‌ویر مات و نیمه‌براق نقطه‌دار' },
    ],
    faqs: [
      {
        question: 'آیا امکان چیدن کاسه‌ها روی هم بدون اشغال فضا وجود دارد؟',
        answer: 'بله، فرم لبه‌ها طوری طراحی شده که تمام قطعات به‌صورت منظم روی هم قرار بگیرند.',
      },
    ],
  },
  {
    id: 'tida-jars-ribbed-bamboo',
    title: 'ست ۵ تکه بانکه شیشه‌ای شیاردار درب بامبو و جاادویه سرامیکی',
    englishModel: 'Tida Pantry Ribbed Set',
    brandName: 'Tida Home Shop',
    categoryId: 'kitchen',
    categoryLabel: 'نظم‌دهنده آشپزخانه',
    image: storageJarsImg,
    gallery: [storageJarsImg, shakersDuoSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'شامل سه بانکه شیشه بوروسیلیکات شیاردار با درب واشاردار بامبو به همراه دو جاادویه سرامیکی قاشق‌دار.',
    fullDescription:
      'نظم‌دهی زیبا به قفسه قهوه، چای، شکر و ادویه‌جات؛ درب‌های بامبو با واشر سیلیکونی از نفوذ رطوبت جلوگیری می‌کنند و جاادویه‌های پاستلی همراه با قاشق چوبی و سرامیکی عرضه می‌شوند.',
    variants: [
      {
        id: 'jars-5pc-std',
        label: 'ست کامل ۵ تکه (۳ بانکه + ۲ جاادویه)',
        colorName: 'شیشه‌ای و پاستلی',
        colorHex: '#8CA396',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۳ بانکه ۵۰۰ تا ۱۲۰۰ میلی‌لیتر + ۲ جاادویه',
        price: 1190000,
        originalPrice: 1390000,
        stock: 13,
        image: storageJarsImg,
      },
      {
        id: 'jars-3pc-glass',
        label: 'فقط ۳ عدد بانکه درب بامبو',
        colorName: 'شیشه‌ای شفاف و دودی',
        colorHex: '#B8A89E',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۳ سایز ۵۰۰ / ۸۰۰ / ۱۲۰۰ میلی‌لیتر',
        price: 890000,
        stock: 18,
        image: storageJarsImg,
      },
    ],
    specs: [
      { label: 'جنس بانکه‌ها', value: 'شیشه شیاردار سبک با درب بامبو طبیعی و واشر سیلیکونی' },
      { label: 'جنس جاادویه', value: 'سرامیک مات در دو رنگ رز و مریم‌گلی با قاشق' },
      { label: 'کاربرد', value: 'نگهداری قهوه، دمنوش، غلات، شکر و ادویه' },
    ],
    faqs: [
      {
        question: 'آیا برچسب روی بانکه‌ها قابل تعویض است؟',
        answer: 'در نسخه نمونه امکان استفاده از لیبل دلخواه روی شیشه وجود دارد تا محتوای هر بانکه مشخص باشد.',
      },
    ],
  },
  {
    id: 'tida-mug-rainbow-boho',
    title: 'ماگ فانتزی طرح رنگین‌کمان بوهو مناسب هدیه',
    englishModel: 'Tida Boho Rainbow Mug',
    brandName: 'Tida Home Shop',
    categoryId: 'mugs',
    categoryLabel: 'ماگ و لیوان فانتزی',
    image: mugRainbowSvg,
    gallery: [mugRainbowSvg, mugFloralImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ماگ سرامیکی خوش‌رنگ با نقش برجسته رنگین‌کمان تراکوتا و قلب کرم، هماهنگ با هویت تیدا هوم شاپ.',
    fullDescription:
      'اگر به دنبال یک ماگ خاص و دلنشین برای میز کار، هدیه تولد یا تکمیل کلکسیون ماگ‌های فانتزی هستید، طرح رنگین‌کمان بوهو با رنگ‌های گرم و آرامش‌بخش بهترین انتخاب است.',
    variants: [
      {
        id: 'mug-boho-rose',
        label: 'کرم با رنگین‌کمان تراکوتا · ۳۴۰ میلی‌لیتر',
        colorName: 'کرم و تراکوتا',
        colorHex: '#C87564',
        optionGroupLabel: 'حجم',
        optionValue: '۳۴۰ میلی‌لیتر',
        price: 345000,
        originalPrice: 390000,
        stock: 20,
        image: mugRainbowSvg,
      },
      {
        id: 'mug-boho-blush',
        label: 'صورتی گلبهی · ۳۴۰ میلی‌لیتر',
        colorName: 'صورتی گلبهی',
        colorHex: '#EED2C6',
        optionGroupLabel: 'حجم',
        optionValue: '۳۴۰ میلی‌لیتر',
        price: 355000,
        stock: 9,
        image: mugRainbowSvg,
      },
    ],
    specs: [
      { label: 'گنجایش', value: '۳۴۰ میلی‌لیتر' },
      { label: 'طراحی', value: 'نقش رنگین‌کمان و قلب کرم با نقاط ریز دست‌ساز' },
      { label: 'دسته', value: 'قوسی پهن و راحت برای در دست گرفتن' },
    ],
    faqs: [],
  },
  {
    id: 'tida-tray-walnut-dip',
    title: 'سینی پذیرایی چوبی گرد همراه سه پیاله سرامیکی اردو',
    englishModel: 'Tida Walnut & Ceramic Dip Tray',
    brandName: 'Tida Home Shop',
    categoryId: 'serving',
    categoryLabel: 'لوازم پذیرایی',
    image: woodenTraySvg,
    gallery: [woodenTraySvg, servingPlatterImg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'سینی گرد چوبی با سه پیاله سرامیکی در رنگ‌های مریم‌گلی، تراکوتا و کرم برای سرو تنقلات و اردو.',
    fullDescription:
      'ترکیب گرمای چوب طبیعی با لطافت سرامیک لعاب‌دار، این ست را به گزینه‌ای کاربردی برای میز مهمانی، سرو آجیل، شکلات و سس تبدیل کرده است.',
    variants: [
      {
        id: 'tray-walnut-std',
        label: 'سینی ۲۸ سانت + ۳ پیاله سرامیکی',
        colorName: 'چوب گردو و پاستلی',
        colorHex: '#B07D5C',
        optionGroupLabel: 'مشخصات ست',
        optionValue: 'سینی ۲۸ سانتی‌متری + ۳ پیاله',
        price: 980000,
        originalPrice: 1150000,
        stock: 10,
        image: woodenTraySvg,
      },
    ],
    specs: [
      { label: 'قطر سینی چوبی', value: '۲۸ سانتی‌متر با لبه کوتاه محافظ' },
      { label: 'تعداد پیاله', value: '۳ عدد پیاله سرامیکی جداشونده' },
      { label: 'نگهداری سینی', value: 'تمیزکاری با دستمال مرطوب و روغن گیاهی دوره‌ای' },
    ],
    faqs: [],
  },
  {
    id: 'tida-cake-stand-pastel',
    title: 'پایه کیک و شیرینی‌خوری سرامیکی لبه‌دالبر پاستلی',
    englishModel: 'Tida Scallop Cake Pedestal',
    brandName: 'Tida Home Shop',
    categoryId: 'serving',
    categoryLabel: 'لوازم پذیرایی',
    image: cakeStandSvg,
    gallery: [cakeStandSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'پایه کیک سرامیکی با حاشیه کنگره‌ای ظریف در رنگ‌های گلبهی و کرم مناسب میز عصرانه و دکور.',
    fullDescription:
      'شیرینی‌خوری پایه‌دار با ارتفاع متعادل و لبه موج‌دار برای نمایش کیک خانگی، کاپ‌کیک، رولت و شیرینی روی میز پذیرایی یا ویترین آشپزخانه.',
    variants: [
      {
        id: 'cake-stand-24-blush',
        label: 'قطر ۲۴ سانتی‌متر · گلبهی پاستلی',
        colorName: 'گلبهی پاستلی',
        colorHex: '#EED2C6',
        optionGroupLabel: 'سایز صفحه',
        optionValue: 'قطر ۲۴ سانتی‌متر · ارتفاع ۱۱ سانت',
        price: 840000,
        stock: 8,
        image: cakeStandSvg,
      },
      {
        id: 'cake-stand-28-cream',
        label: 'قطر ۲۸ سانتی‌متر · کرم و تراکوتا',
        colorName: 'کرم و تراکوتا',
        colorHex: '#C87564',
        optionGroupLabel: 'سایز صفحه',
        optionValue: 'قطر ۲۸ سانتی‌متر · ارتفاع ۱۲ سانت',
        price: 1050000,
        stock: 4,
        image: cakeStandSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'سرامیک یک‌تکه سنگین و پایدار' },
      { label: 'لبه‌ها', value: 'دالبر دست‌ساز با لعاب لطیف' },
      { label: 'کاربرد', value: 'کیک، شیرینی، فینگرفود و دکور میز' },
    ],
    faqs: [],
  },
  {
    id: 'tida-teacup-floral-pair',
    title: 'ست دو نفره فنجان و نعلبکی سرامیکی نقاشی دست',
    englishModel: 'Tida Floral Teacup Pair',
    brandName: 'Tida Home Shop',
    categoryId: 'tea',
    categoryLabel: 'قوری و فنجان',
    image: teacupPairSvg,
    gallery: [teacupPairSvg, teapotSetImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'دو فنجان و دو نعلبکی سرامیکی با نقاشی گل‌های بهاری برای سرو چای، لاته و دمنوش.',
    fullDescription:
      'ست ظریف دو نفره با لبه خوش‌فرم و نعلبکی گود که هم برای پذیرایی روزانه و هم به‌عنوان هدیه شیک و متفاوت برای علاقه‌مندان به ظروف خاص بسیار مناسب است.',
    variants: [
      {
        id: 'teacup-pair-std',
        label: 'ست ۴ تکه (۲ فنجان + ۲ نعلبکی)',
        colorName: 'کرم با گل پاستلی',
        colorHex: '#EED2C6',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۲ فنجان ۲۰۰ میلی‌لیتری + ۲ نعلبکی',
        price: 690000,
        originalPrice: 790000,
        stock: 15,
        image: teacupPairSvg,
      },
    ],
    specs: [
      { label: 'گنجایش هر فنجان', value: '۲۰۰ میلی‌لیتر' },
      { label: 'قطر نعلبکی', value: '۱۴.۵ سانتی‌متر' },
      { label: 'جنس', value: 'سرامیک لعاب‌دار با نقاشی زیرلعابی' },
    ],
    faqs: [],
  },
  {
    id: 'tida-dinner-plates-4pc',
    title: 'ست ۴ عددی بشقاب پلوخوری و پیش‌دستی سرامیکی رنگی',
    englishModel: 'Tida Everyday Ceramic Plates',
    brandName: 'Tida Home Shop',
    categoryId: 'ceramics',
    categoryLabel: 'ظروف سرامیکی',
    image: breakfastBowlsImg,
    gallery: [breakfastBowlsImg, servingPlatterImg],
    hasVariants: true,
    shortDescription:
      'بشقاب‌های تخت لبه برجسته در رنگ‌های گرم خاکی و پاستلی مناسب چیدمان مدرن میز غذا.',
    fullDescription:
      'مجموعه بشقاب‌های لعاب‌دار با لبه ملایم که از سرریزشدن سس جلوگیری می‌کند و در ترکیب رنگ‌های شاد و آرام برای مصرف روزانه و جهیزیه کاربردی است.',
    variants: [
      {
        id: 'plates-26cm-mix',
        label: 'بشقاب پلوخوری ۲۶ سانت · ۴ عددی',
        colorName: 'تراکوتا و مریم‌گلی',
        colorHex: '#AD5747',
        optionGroupLabel: 'قطر بشقاب',
        optionValue: '۲۶ سانتی‌متر (۴ عدد)',
        price: 1480000,
        stock: 7,
        image: breakfastBowlsImg,
      },
      {
        id: 'plates-21cm-mix',
        label: 'پیش‌دستی ۲۱ سانت · ۴ عددی',
        colorName: 'کرم و صورتی پاستلی',
        colorHex: '#DFB1B1',
        optionGroupLabel: 'قطر بشقاب',
        optionValue: '۲۱ سانتی‌متر (۴ عدد)',
        price: 1120000,
        stock: 10,
        image: breakfastBowlsImg,
      },
    ],
    specs: [
      { label: 'تعداد در پک', value: '۴ عدد بشقاب در رنگ‌های هماهنگ' },
      { label: 'فرم لبه', value: 'لبه بلند ۱.۸ سانتی‌متری ضدلغزش' },
      { label: 'جنس', value: 'استون‌ویر ضخیم مقاوم در برابر حرارت غذا' },
    ],
    faqs: [],
  },
  {
    id: 'tida-shakers-pastel-duo',
    title: 'جفت نمک‌پاش و فلفل‌پاش سرامیکی فانتزی مدل دوقلو',
    englishModel: 'Tida Pastel Spice Shakers',
    brandName: 'Tida Home Shop',
    categoryId: 'kitchen',
    categoryLabel: 'نظم‌دهنده آشپزخانه',
    image: shakersDuoSvg,
    gallery: [shakersDuoSvg, storageJarsImg],
    hasVariants: false,
    shortDescription:
      'نمک‌پاش و فلفل‌پاش سرامیکی با فرم مخروطی نرم در رنگ‌های تراکوتا و سبز مریم‌گلی.',
    fullDescription:
      'اکسسوری کوچک اما تاثیرگذار برای تکمیل میز ناهارخوری و کنار اجاق؛ با درپوش سیلیکونی زیرین برای پرکردن آسان.',
    variants: [
      {
        id: 'shakers-duo-std',
        label: 'جفت تراکوتا و مریم‌گلی',
        colorName: 'تراکوتا و مریم‌گلی',
        colorHex: '#C87564',
        optionGroupLabel: 'اقلام',
        optionValue: '۲ عدد (ارتفاع ۹ سانتی‌متر)',
        price: 295000,
        stock: 22,
        image: shakersDuoSvg,
      },
    ],
    specs: [
      { label: 'ارتفاع', value: '۹ سانتی‌متر' },
      { label: 'جنس', value: 'سرامیک لعاب مات با درپوش سیلیکونی زیرین' },
      { label: 'کاربرد', value: 'نمک، فلفل، سماق و ادویه‌های سرمیز' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
