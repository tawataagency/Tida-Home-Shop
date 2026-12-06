import type { CategoryId } from './categories';

import heroCeramicImg from '../assets/images/hero_ceramic_tableware_1796564599920.jpg';
import mugFloralImg from '../assets/images/product_ceramic_mug_floral_1796564601096.jpg';
import servingPlatterImg from '../assets/images/product_serving_platter_set_1796564600913.jpg';
import teapotSetImg from '../assets/images/product_teapot_kettle_set_1796564601027.jpg';
import breakfastBowlsImg from '../assets/images/product_breakfast_bowl_set_1796564601752.jpg';
import storageJarsImg from '../assets/images/product_glass_storage_jars_1796564602183.jpg';
import cakeStandSvg from '../assets/images/product_cake_stand_ceramic.svg';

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
    id: 'slide-ceramic-table',
    eyebrow: 'کلکسیون جدید تیدا هوم شاپ',
    title: 'ظروف سرامیکی و ماگ‌های رنگارنگ برای خانه',
    subtitle:
      'ترکیبی دلنشین از ماگ‌های دست‌ساز، ست‌های پذیرایی پاستلی و ظروف خاص جهیزیه با طراحی متفاوت',
    ctaLabel: 'مشاهده ماگ گل بابونه',
    targetProductId: 'tida-mug-floral-daisy',
    image: heroCeramicImg,
    gradientBg: 'from-[#3B2824] via-[#4E342E] to-[#6B4239]',
  },
  {
    id: 'slide-tea-ceremony',
    eyebrow: 'لحظه‌های گرم عصرانه',
    title: 'ست قوری دسته چوبی و فنجان‌های باغ بهار',
    subtitle:
      'ظروف چای‌خوری فانتزی با لعاب دست‌نقش که گرما و رنگ را به میز پذیرایی و کافی‌بار شما می‌آورند',
    ctaLabel: 'مشاهده ست چای‌خوری',
    targetProductId: 'tida-teapot-wood-handle',
    image: teapotSetImg,
    gradientBg: 'from-[#342622] via-[#543730] to-[#4E6E5D]',
  },
  {
    id: 'slide-serving-party',
    eyebrow: 'چیدمان شیک مهمانی و جهیزیه',
    title: 'ظروف پذیرایی لبه‌دالبر و کاسه‌های پاستلی',
    subtitle:
      'دیس‌های سرو، پیاله‌های اردو و ست‌های صبحانه سرامیکی با رنگ‌های هماهنگ و کاربردی',
    ctaLabel: 'مشاهده لوازم پذیرایی',
    targetCategory: 'serving',
    image: servingPlatterImg,
    gradientBg: 'from-[#2D1E1B] via-[#4B3630] to-[#6D473C]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-mugs',
    tag: 'محبوب‌ترین هدیه‌ها',
    title: 'ماگ و لیوان فانتزی',
    subtitle: 'طرح‌های گل‌دار و رنگین‌کمان',
    categoryId: 'mugs',
    image: mugFloralImg,
    surfaceGradient: 'from-[#4A2F2A] via-[#6E4036] to-[#964738]',
  },
  {
    id: 'quad-serving',
    tag: 'پذیرایی متفاوت',
    title: 'دیس، اردو و پایه کیک',
    subtitle: 'لبه‌دالبر و رنگ‌های پاستلی',
    categoryId: 'serving',
    image: cakeStandSvg,
    surfaceGradient: 'from-[#3B2E2B] via-[#58423C] to-[#7D5549]',
  },
  {
    id: 'quad-ceramics',
    tag: 'مناسب جهیزیه',
    title: 'کاسه و بشقاب سرامیکی',
    subtitle: 'لعاب نقطه‌دار و ست صبحانه',
    categoryId: 'ceramics',
    image: breakfastBowlsImg,
    surfaceGradient: 'from-[#2F3E36] via-[#40574B] to-[#4E6E5D]',
  },
  {
    id: 'quad-kitchen',
    tag: 'نظم و زیبایی',
    title: 'بانکه و نظم‌دهنده',
    subtitle: 'درب بامبو و جاادویه سرامیکی',
    categoryId: 'kitchen',
    image: storageJarsImg,
    surfaceGradient: 'from-[#3E2C27] via-[#5E433B] to-[#8C6255]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-boho', name: 'Boho Ceramic', subtitle: 'طراحی گرم و رنگین‌کمانی' },
  { id: 'c-floral', name: 'Floral Mug', subtitle: 'ماگ‌های طرح گل دست‌نقش' },
  { id: 'c-pastel', name: 'Pastel Table', subtitle: 'سرویس صبحانه پاستلی' },
  { id: 'c-scallop', name: 'Scallop Serve', subtitle: 'دیس و شیرینی‌خوری دالبر' },
  { id: 'c-cozytea', name: 'Cozy Tea', subtitle: 'ست قوری و فنجان عصرانه' },
  { id: 'c-giftbox', name: 'Gift Edition', subtitle: 'گزینه‌های جذاب هدیه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-bamboo', name: 'Bamboo Pantry', subtitle: 'بانکه شیشه‌ای درب چوبی' },
  { id: 'c-stoneware', name: 'Speckled Clay', subtitle: 'ظروف لعاب خال‌خالی' },
  { id: 'c-bride', name: 'Jehizieh Set', subtitle: 'انتخاب‌های شیک جهیزیه' },
  { id: 'c-walnut', name: 'Wood & Glaze', subtitle: 'سینی چوبی و پیاله اردو' },
  { id: 'c-rainbow', name: 'Tida Studio', subtitle: 'کلکسیون اختصاصی تیدا' },
  { id: 'c-spice', name: 'Spice Corner', subtitle: 'جاادویه و اکسسوری میز' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-mugs',
    title: 'ماگ‌های فانتزی و هدیه‌های خاص',
    subtitle: 'طرح‌های دست‌ساز، رنگین‌کمان و گل‌دار برای کافی‌بار',
    categoryId: 'mugs',
    image: mugFloralImg,
  },
  {
    id: 'spot-tea',
    title: 'ست‌های قوری و فنجان چای‌خوری',
    subtitle: 'عصرانه‌های دلچسب با ظروف سرامیکی و دسته چوبی',
    categoryId: 'tea',
    image: teapotSetImg,
  },
];
