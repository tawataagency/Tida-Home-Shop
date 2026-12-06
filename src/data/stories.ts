import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coffee'
  | 'utensils'
  | 'gift'
  | 'sparkles'
  | 'flower'
  | 'package'
  | 'heart'
  | 'cup';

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
    id: 'story-daisy-mug',
    title: 'ماگ گل‌دار',
    icon: 'coffee',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ماگ سرامیکی طرح گل بابونه',
        caption: 'لعاب خال‌خالی گرم و نقاشی گل‌های پاستلی برای شروع دلچسب صبح یا هدیه‌دادن.',
        accentLabel: 'ماگ‌های دست‌ساز',
        targetProductId: 'tida-mug-floral-daisy',
        gradientClass: 'from-[#3B2824] via-[#6D4137] to-[#2D1E1B]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ کرم، گلبهی و مریم‌گلی',
        caption: 'در صفحه محصول می‌توانید رنگ و حجم دلخواه خود را بررسی و انتخاب کنید.',
        accentLabel: 'انتخاب رنگ و حجم',
        targetProductId: 'tida-mug-floral-daisy',
        gradientClass: 'from-[#4A342F] via-[#80483B] to-[#3B2824]',
      },
    ],
  },
  {
    id: 'story-serving',
    title: 'ست پذیرایی',
    icon: 'utensils',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'دیس و پیاله‌های لبه‌دالبر',
        caption: 'ظروف سرو سرامیکی با حاشیه موج‌دار برای چیدمان شیک فینگرفود و میز مهمانی.',
        accentLabel: 'لوازم پذیرایی',
        targetProductId: 'tida-platter-scallop-set',
        gradientClass: 'from-[#2F3E36] via-[#465E51] to-[#28342E]',
      },
    ],
  },
  {
    id: 'story-teapot',
    title: 'قوری و فنجان',
    icon: 'cup',
    slides: [
      {
        id: 'st-3-1',
        headline: 'عصرانه بهاری با قوری دسته چوبی',
        caption: 'ترکیب لطیف سرامیک پاستلی و چوب راش برای دم‌کردن چای و دمنوش دونفره.',
        accentLabel: 'ست چای‌خوری',
        targetProductId: 'tida-teapot-wood-handle',
        gradientClass: 'from-[#3E2C27] via-[#68453B] to-[#3B2824]',
      },
    ],
  },
  {
    id: 'story-boho-mug',
    title: 'پک هدیه',
    icon: 'gift',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ماگ فانتزی رنگین‌کمان بوهو',
        caption: 'یک هدیه دوست‌داشتنی و رنگارنگ با الهام از لوگو و حس‌وحال گرم تیدا هوم شاپ.',
        accentLabel: 'ایده هدیه',
        targetProductId: 'tida-mug-rainbow-boho',
        gradientClass: 'from-[#4F302A] via-[#964738] to-[#3B2824]',
      },
    ],
  },
  {
    id: 'story-breakfast',
    title: 'ست جهیزیه',
    icon: 'heart',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کاسه و پیش‌دستی صبحانه پاستلی',
        caption: 'رنگ‌های شاد و مکمل صورتی، مریم‌گلی و تراکوتا برای چیدمان آشپزخانه عروس.',
        accentLabel: 'چیدمان منزل',
        targetProductId: 'tida-bowls-pastel-6pc',
        gradientClass: 'from-[#4A3230] via-[#7A4B47] to-[#3B2824]',
      },
    ],
  },
  {
    id: 'story-pantry',
    title: 'بانکه بامبو',
    icon: 'package',
    slides: [
      {
        id: 'st-6-1',
        headline: 'نظم‌دهی کابینت و کافی‌بار',
        caption: 'بانکه‌های شیشه‌ای شیاردار با درب واشاردار بامبو و جاادویه سرامیکی قاشق‌دار.',
        accentLabel: 'نظم‌دهنده آشپزخانه',
        targetProductId: 'tida-jars-ribbed-bamboo',
        gradientClass: 'from-[#35302B] via-[#574C43] to-[#2D2824]',
      },
    ],
  },
  {
    id: 'story-cake-stand',
    title: 'پایه کیک',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'شیرینی‌خوری لبه‌دالبر پاستلی',
        caption: 'جلوه‌ای متفاوت برای سرو کیک، کاپ‌کیک و شیرینی روی میز عصرانه.',
        accentLabel: 'دکوراسیون میز',
        targetProductId: 'tida-cake-stand-pastel',
        gradientClass: 'from-[#4B322C] via-[#7B4B40] to-[#3B2824]',
      },
    ],
  },
  {
    id: 'story-teacup',
    title: 'فنجان گل‌دار',
    icon: 'flower',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست دو نفره فنجان و نعلبکی',
        caption: 'طراحی ظریف با نقاشی گل برای لحظه‌های آرامش‌بخش نوشیدن چای و قهوه.',
        accentLabel: 'ظروف خاص',
        targetProductId: 'tida-teacup-floral-pair',
        gradientClass: 'from-[#3C2B27] via-[#66463E] to-[#2D1E1B]',
      },
    ],
  },
];
