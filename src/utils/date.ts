import { Language } from '../types';

export const formatFullDate = (date: Date, lang: Language): string => {
  const locale = lang === 'ar' ? 'ar-EG' : 'tr-TR';
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  return date.toLocaleDateString(locale, options);
};

export const formatShortDate = (dateString: string | undefined, lang: Language): string => {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;

  const date = new Date(year, month - 1, day);
  const locale = lang === 'ar' ? 'ar-EG' : 'tr-TR';
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
};

export const getTimeGreetingKey = (date: Date = new Date()): 'greetingMorning' | 'greetingAfternoon' | 'greetingEvening' | 'greetingNight' => {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) {
    return 'greetingMorning';
  } else if (hour >= 12 && hour < 17) {
    return 'greetingAfternoon';
  } else if (hour >= 17 && hour < 22) {
    return 'greetingEvening';
  } else {
    return 'greetingNight';
  }
};
