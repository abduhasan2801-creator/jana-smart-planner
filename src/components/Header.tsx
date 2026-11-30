import React from 'react';
import { Sun, Moon, Sparkles, Plus, Calendar, Globe } from 'lucide-react';
import { Language, Theme } from '../types';
import { getTranslation } from '../translations';
import { formatFullDate, getTimeGreetingKey } from '../utils/date';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeToggle: () => void;
  onOpenAIAssistant: () => void;
  onOpenAddTask: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  theme,
  onThemeToggle,
  onOpenAIAssistant,
  onOpenAddTask,
}) => {
  const t = getTranslation(language);
  const today = new Date();
  const dateFormatted = formatFullDate(today, language);
  const greetingKey = getTimeGreetingKey(today);
  const greeting = t[greetingKey];

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-sky-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap block">
                {t.appName}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
                {t.appSubtitle}
              </span>
            </div>
          </div>

          {/* Zone 2: Contextual Date & Greeting */}
          <div className="hidden md:flex flex-col items-center text-center px-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <span>{greeting}</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-slate-600 dark:text-slate-300 font-normal">{t.welcomeBack}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>{dateFormatted}</span>
            </div>
          </div>

          {/* Zone 3: Actions & Toggles */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="relative inline-flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-semibold">
              <button
                onClick={() => onLanguageChange('ar')}
                className={`px-2.5 py-1.5 rounded-md transition-all ${
                  language === 'ar'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="العربية"
                aria-label="التبديل إلى العربية"
              >
                عربي
              </button>
              <button
                onClick={() => onLanguageChange('tr')}
                className={`px-2.5 py-1.5 rounded-md transition-all ${
                  language === 'tr'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Türkçe"
                aria-label="Türkçe diline geç"
              >
                TR
              </button>
            </div>

            {/* Dark / Light Toggle */}
            <button
              onClick={onThemeToggle}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={theme === 'dark' ? t.themeLight : t.themeDark}
              aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenAIAssistant}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="hidden sm:inline">{t.aiAssistantTitle}</span>
              <span className="sm:hidden">AI</span>
            </button>

            {/* Add Task Primary CTA */}
            <button
              onClick={onOpenAddTask}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 shadow-sm shadow-indigo-600/20 transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>{t.addTask}</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
