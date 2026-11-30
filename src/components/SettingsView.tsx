import React, { useState } from 'react';
import {
  Globe,
  Sun,
  Moon,
  Trash2,
  RefreshCw,
  Info,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { Language, Theme } from '../types';
import { getTranslation } from '../translations';

interface SettingsViewProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeToggle: () => void;
  onResetDemo: () => void;
  onClearAll: () => void;
  tasksCount: number;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  language,
  onLanguageChange,
  theme,
  onThemeToggle,
  onResetDemo,
  onClearAll,
  tasksCount,
}) => {
  const t = getTranslation(language);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-200">
      
      {/* Page Header */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#302C29] dark:text-[#F4EEE5] tracking-tight">
          {t.settingsTitle}
        </h2>
        <p className="text-xs sm:text-sm text-[#79716B] dark:text-[#A8A196] mt-1">
          {t.settingsSubtitle}
        </p>
      </div>

      {/* 1. Language Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] text-[#B85C43] dark:text-[#E58C6D] flex items-center justify-center font-bold">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#302C29] dark:text-[#F4EEE5]">
              {t.languageSection}
            </h3>
            <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
              {t.languageDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Arabic Option */}
          <button
            type="button"
            onClick={() => onLanguageChange('ar')}
            className={`p-4 rounded-xl border text-start flex items-center justify-between transition-all cursor-pointer ${
              language === 'ar'
                ? 'border-[#B85C43] dark:border-[#E58C6D] bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)]'
                : 'border-[#E8E0D2] dark:border-[#3A4340] hover:bg-[#F8F3EA] dark:hover:bg-[#343C39]'
            }`}
          >
            <div>
              <div className="text-sm font-bold text-[#302C29] dark:text-[#F4EEE5]">
                العربية (Arabic)
              </div>
              <div className="text-xs text-[#79716B] dark:text-[#A8A196] mt-0.5">
                تخطيط كامل من اليمين إلى اليسار (RTL)
              </div>
            </div>
            {language === 'ar' && (
              <div className="w-6 h-6 rounded-full bg-[#B85C43] dark:bg-[#E58C6D] text-white dark:text-[#202322] flex items-center justify-center">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
          </button>

          {/* Turkish Option */}
          <button
            type="button"
            onClick={() => onLanguageChange('tr')}
            className={`p-4 rounded-xl border text-start flex items-center justify-between transition-all cursor-pointer ${
              language === 'tr'
                ? 'border-[#B85C43] dark:border-[#E58C6D] bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)]'
                : 'border-[#E8E0D2] dark:border-[#3A4340] hover:bg-[#F8F3EA] dark:hover:bg-[#343C39]'
            }`}
          >
            <div>
              <div className="text-sm font-bold text-[#302C29] dark:text-[#F4EEE5]">
                Türkçe (Turkish)
              </div>
              <div className="text-xs text-[#79716B] dark:text-[#A8A196] mt-0.5">
                Soldan sağa tam arayüz düzeni (LTR)
              </div>
            </div>
            {language === 'tr' && (
              <div className="w-6 h-6 rounded-full bg-[#B85C43] dark:bg-[#E58C6D] text-white dark:text-[#202322] flex items-center justify-center">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* 2. Theme Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] text-[#E0A044] flex items-center justify-center font-bold">
            {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="text-base font-bold text-[#302C29] dark:text-[#F4EEE5]">
              {t.themeSection}
            </h3>
            <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
              {t.themeDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Light Theme */}
          <button
            type="button"
            onClick={() => {
              if (theme !== 'light') onThemeToggle();
            }}
            className={`p-4 rounded-xl border text-start flex items-center justify-between transition-all cursor-pointer ${
              theme === 'light'
                ? 'border-[#B85C43] bg-[#F7EDE9]'
                : 'border-[#E8E0D2] dark:border-[#3A4340] hover:bg-[#F8F3EA] dark:hover:bg-[#343C39]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sun className="w-5 h-5 text-[#E0A044]" />
              <div>
                <div className="text-sm font-bold text-[#302C29] dark:text-[#F4EEE5]">
                  {t.themeLight}
                </div>
                <div className="text-xs text-[#79716B] dark:text-[#A8A196]">
                  Cream #F8F3EA & Terracotta
                </div>
              </div>
            </div>
            {theme === 'light' && (
              <div className="w-6 h-6 rounded-full bg-[#B85C43] text-white flex items-center justify-center">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
          </button>

          {/* Dark Theme */}
          <button
            type="button"
            onClick={() => {
              if (theme !== 'dark') onThemeToggle();
            }}
            className={`p-4 rounded-xl border text-start flex items-center justify-between transition-all cursor-pointer ${
              theme === 'dark'
                ? 'border-[#E58C6D] bg-[rgba(229,140,109,0.14)]'
                : 'border-[#E8E0D2] dark:border-[#3A4340] hover:bg-[#F8F3EA] dark:hover:bg-[#343C39]'
            }`}
          >
            <div className="flex items-center gap-3">
              <Moon className="w-5 h-5 text-[#E58C6D]" />
              <div>
                <div className="text-sm font-bold text-[#302C29] dark:text-[#F4EEE5]">
                  {t.themeDark}
                </div>
                <div className="text-xs text-[#79716B] dark:text-[#A8A196]">
                  Calm Slate #202322 & Warm Accent
                </div>
              </div>
            </div>
            {theme === 'dark' && (
              <div className="w-6 h-6 rounded-full bg-[#E58C6D] text-[#202322] flex items-center justify-center">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* 3. Data & Storage Card */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] text-[#718C72] dark:text-[#A8C5A5] flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#302C29] dark:text-[#F4EEE5]">
                {t.dataSection}
              </h3>
              <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
                {t.dataDesc} ({tasksCount} {language === 'tr' ? 'görev kayıtlı' : 'مهمة مسجلة'})
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {/* Reload Demo Tasks */}
          <button
            type="button"
            onClick={onResetDemo}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] text-[#302C29] dark:text-[#F4EEE5] hover:border-[#B85C43] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-[#E0A044]" />
            <span>{t.resetDemoTasks}</span>
          </button>

          {/* Clear All Tasks */}
          {!showClearConfirm ? (
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#B85C43] dark:text-[#E58C6D] hover:bg-[#F7EDE9] dark:hover:bg-[rgba(229,140,109,0.14)] transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.clearAllTasks}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 p-2 rounded-xl bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] border border-[#B85C43]/40">
              <span className="text-xs font-bold text-[#B85C43] dark:text-[#E58C6D]">
                {t.confirmClearAll}
              </span>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setShowClearConfirm(false);
                }}
                className="px-3 py-1 rounded-lg text-xs font-bold text-white bg-[#B85C43] hover:bg-[#A34E37] cursor-pointer"
              >
                {t.confirmDelete}
              </button>
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-2 py-1 text-xs text-[#79716B] hover:text-[#302C29] cursor-pointer"
              >
                {t.cancel}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4. About App */}
      <div className="p-5 rounded-2xl bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] flex items-start gap-3">
        <Info className="w-5 h-5 text-[#B85C43] dark:text-[#E58C6D] shrink-0 mt-0.5" />
        <div>
          <div className="text-xs font-bold text-[#302C29] dark:text-[#F4EEE5]">
            {t.aboutApp} · SmartDay AI
          </div>
          <div className="text-xs text-[#79716B] dark:text-[#A8A196] mt-0.5 leading-relaxed">
            {t.aboutAppDesc}
          </div>
        </div>
      </div>

    </div>
  );
};
