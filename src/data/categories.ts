export type CategoryId =
  | 'all'
  | 'mugs'
  | 'ceramics'
  | 'serving'
  | 'tea'
  | 'kitchen';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام ظروف فانتزی، ماگ‌ها و لوازم پذیرایی نمونه در تیدا هوم شاپ',
  },
  {
    id: 'mugs',
    title: 'ماگ و لیوان فانتزی',
    shortTitle: 'ماگ',
    description: 'ماگ‌های دست‌ساز، گل‌دار، خال‌خالی و طرح‌های فانتزی مناسب هدیه',
  },
  {
    id: 'ceramics',
    title: 'ظروف سرامیکی',
    shortTitle: 'سرامیکی',
    description: 'کاسه‌های صبحانه، پیش‌دستی و بشقاب‌های رنگی لعاب‌دار',
  },
  {
    id: 'serving',
    title: 'لوازم پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'دیس سرو، اردوخوری، سینی چوبی و پایه کیک پاستلی',
  },
  {
    id: 'tea',
    title: 'قوری و فنجان',
    shortTitle: 'چای‌خوری',
    description: 'قوری‌های سرامیکی دسته چوبی و ست‌های فنجان و نعلبکی نقاشی دست',
  },
  {
    id: 'kitchen',
    title: 'نظم‌دهنده آشپزخانه',
    shortTitle: 'آشپزخانه',
    description: 'بانکه‌های درب بامبو، جاادویه سرامیکی و اکسسوری رومیزی',
  },
];
