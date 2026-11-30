import { Task, Language, Theme } from '../types';

const STORAGE_KEYS = {
  TASKS: 'smartday_tasks_v1',
  LANG: 'smartday_lang_v1',
  THEME: 'smartday_theme_v1',
};

const getInitialDate = (offsetDays = 0): string => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const defaultArabicTasks: Task[] = [
  {
    id: 'sample-ar-1',
    title: 'مذاكرة اللغة التركية لمدة ساعتين',
    description: 'التركيز على القواعد والمفردات الجديدة وحل التمارين اليومية.',
    priority: 'high',
    category: 'study',
    dueDate: getInitialDate(0),
    dueTime: '10:00',
    estimatedMinutes: 120,
    completed: false,
    createdAt: new Date().toISOString(),
    order: 1,
  },
  {
    id: 'sample-ar-2',
    title: 'إنجاز تسليم واجب الجامعة',
    description: 'مراجعة المراجع وتنسيق الملف النهائي قبل الموعد النهائي.',
    priority: 'high',
    category: 'study',
    dueDate: getInitialDate(0),
    dueTime: '14:30',
    estimatedMinutes: 90,
    completed: false,
    createdAt: new Date().toISOString(),
    order: 2,
  },
  {
    id: 'sample-ar-3',
    title: 'ممارسة التمارين الرياضية',
    description: 'نصف ساعة من الجري الخفيف وتمارين التمدد.',
    priority: 'medium',
    category: 'health',
    dueDate: getInitialDate(0),
    dueTime: '17:00',
    estimatedMinutes: 30,
    completed: true,
    completedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    order: 3,
  },
  {
    id: 'sample-ar-4',
    title: 'قراءة 20 صفحة من الكتاب',
    description: 'قراءة هادئة مسائية لتطوير المعرفة.',
    priority: 'low',
    category: 'personal',
    dueDate: getInitialDate(0),
    dueTime: '21:00',
    estimatedMinutes: 40,
    completed: false,
    createdAt: new Date().toISOString(),
    order: 4,
  },
];

export const defaultTurkishTasks: Task[] = [
  {
    id: 'sample-tr-1',
    title: '2 saat Türkçe dilbilgisi çalış',
    description: 'Yeni kelimeleri tekrarla ve günlük alıştırmaları tamamla.',
    priority: 'high',
    category: 'study',
    dueDate: getInitialDate(0),
    dueTime: '10:00',
    estimatedMinutes: 120,
    completed: false,
    createdAt: new Date().toISOString(),
    order: 1,
  },
  {
    id: 'sample-tr-2',
    title: 'Üniversite ödevini tamamla ve teslim et',
    description: 'Kaynakçayı kontrol et ve son raporu PDF olarak hazırla.',
    priority: 'high',
    category: 'study',
    dueDate: getInitialDate(0),
    dueTime: '14:30',
    estimatedMinutes: 90,
    completed: false,
    createdAt: new Date().toISOString(),
    order: 2,
  },
  {
    id: 'sample-tr-3',
    title: 'Yarım saat spor ve esneme egzersizi',
    description: 'Hafif tempolu koşu ve günün stresini atma.',
    priority: 'medium',
    category: 'health',
    dueDate: getInitialDate(0),
    dueTime: '17:00',
    estimatedMinutes: 30,
    completed: true,
    completedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    order: 3,
  },
  {
    id: 'sample-tr-4',
    title: 'Kitaptan 20 sayfa oku',
    description: 'Akşam sessizliğinde zihinsel dinlenme ve okuma.',
    priority: 'low',
    category: 'personal',
    dueDate: getInitialDate(0),
    dueTime: '21:00',
    estimatedMinutes: 40,
    completed: false,
    createdAt: new Date().toISOString(),
    order: 4,
  },
];

export const loadTasksFromStorage = (fallbackLang: Language): Task[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (!data) {
      const initial = fallbackLang === 'tr' ? defaultTurkishTasks : defaultArabicTasks;
      saveTasksToStorage(initial);
      return initial;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to load tasks from localStorage', e);
    return [];
  }
};

export const saveTasksToStorage = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks to localStorage', e);
  }
};

export const loadLanguageFromStorage = (): Language => {
  try {
    const lang = localStorage.getItem(STORAGE_KEYS.LANG) as Language;
    if (lang === 'ar' || lang === 'tr') return lang;
  } catch (e) {
    console.error('Failed to load language', e);
  }
  return 'ar'; // default Arabic
};

export const saveLanguageToStorage = (lang: Language): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  } catch (e) {
    console.error('Failed to save language', e);
  }
};

export const loadThemeFromStorage = (): Theme => {
  try {
    const theme = localStorage.getItem(STORAGE_KEYS.THEME) as Theme;
    if (theme === 'light' || theme === 'dark') return theme;
    // detect user's system preference as fallback
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch (e) {
    console.error('Failed to load theme', e);
  }
  return 'light';
};

export const saveThemeToStorage = (theme: Theme): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (e) {
    console.error('Failed to save theme', e);
  }
};
