import React from 'react';
import { Sun, Moon, Plus, Sparkles, Star } from 'lucide-react';
import { NavigationTab, Language, Theme } from '../types';
import { getTranslation } from '../translations';
import { formatFullDate } from '../utils/date';

interface TopBarProps {
  currentTab: NavigationTab;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeToggle: () => void;
  onOpenAddTask: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentTab,
  language,
  onLanguageChange,
  theme,
  onThemeToggle,
  onOpenAddTask,
}) => {
  const t = getTranslation(language);
  const todayFormatted = formatFullDate(new Date(), language);

  const tabTitles: Record<NavigationTab, string> = {
    dashboard: t.navDashboard,
    tasks: t.navTasks,
    ai: t.navAI,
    analytics: t.navAnalytics,
    settings: t.navSettings,
  };

  return (
    <header className="sticky top-0 z-20 bg-[#F8F3EA]/90 dark:bg-[#202322]/90 backdrop-blur-md border-b border-[#E8E0D2] dark:border-[#3A4340] px-4 sm:px-8 py-3.5 transition-colors">
      <div className="flex items-center justify-between gap-4 max-w-6xl mx-auto">
        
        {/* Left: Tab Title / Mobile Brand */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          {/* Mobile brand icon */}
          <div className="lg:hidden w-8 h-8 rounded-lg bg-[#B85C43] dark:bg-[#E58C6D] text-white dark:text-[#202322] flex items-center justify-center font-bold shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>

          <div className="min-w-0">
            {/* Mobile Brand Name + Current Tab */}
            <div className="lg:hidden">
              <div
                dir={language === 'ar' ? 'rtl' : 'ltr'}
                lang={language}
                className="inline-flex items-center gap-1 text-base font-extrabold text-[#302C29] dark:text-[#F4EEE5] leading-tight"
                style={{ fontFamily: language === 'ar' ? 'var(--font-ar)' : 'var(--font-latin)' }}
              >
                <span>{t.appName}</span>
                <Star
                  className="w-3.5 h-3.5 text-[#E0A044] fill-[#E0A044] shrink-0"
                  aria-hidden="true"
                />
              </div>
              <div className="text-[11px] font-semibold text-[#B85C43] dark:text-[#E58C6D] leading-tight truncate">
                {tabTitles[currentTab]}
              </div>
            </div>

            {/* Desktop Tab Title & Date */}
            <div className="hidden lg:block">
              <h1 className="text-lg sm:text-xl font-extrabold text-[#302C29] dark:text-[#F4EEE5] tracking-tight">
                {tabTitles[currentTab]}
              </h1>
              <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
                {todayFormatted}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Actions, Language & Theme Switches */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Language Switcher */}
          <div className="flex items-center p-0.5 bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-xs font-bold shadow-xs">
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'ar'
                  ? 'bg-[#B85C43] text-white dark:bg-[#E58C6D] dark:text-[#202322] shadow-xs'
                  : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5]'
              }`}
              title="العربية"
            >
              عربي
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('tr')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                language === 'tr'
                  ? 'bg-[#B85C43] text-white dark:bg-[#E58C6D] dark:text-[#202322] shadow-xs'
                  : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5]'
              }`}
              title="Türkçe"
            >
              TR
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onThemeToggle}
            className="p-2 rounded-xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5] transition-colors cursor-pointer shadow-xs"
            title={theme === 'dark' ? t.themeLight : t.themeDark}
            aria-label={theme === 'dark' ? t.themeLight : t.themeDark}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#E0A044]" />
            ) : (
              <Moon className="w-4 h-4 text-[#302C29]" />
            )}
          </button>

          {/* New Task CTA (Mobile Header) */}
          <button
            type="button"
            onClick={onOpenAddTask}
            className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#B85C43] dark:bg-[#E58C6D] dark:text-[#202322] shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{t.addTask}</span>
          </button>

        </div>

      </div>
    </header>
  );
};
