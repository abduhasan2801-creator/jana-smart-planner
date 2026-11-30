import React from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Sparkles,
  BarChart3,
  Settings,
  Plus,
  Flame,
  Star,
} from 'lucide-react';
import { NavigationTab, Language } from '../types';
import { getTranslation } from '../translations';

interface SidebarProps {
  currentTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  language: Language;
  onOpenAddTask: () => void;
  pendingTasksCount: number;
  completionRate: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onTabChange,
  language,
  onOpenAddTask,
  pendingTasksCount,
  completionRate,
}) => {
  const t = getTranslation(language);

  const navItems = [
    {
      id: 'dashboard' as NavigationTab,
      label: t.navDashboard,
      icon: LayoutDashboard,
    },
    {
      id: 'tasks' as NavigationTab,
      label: t.navTasks,
      icon: CheckSquare,
      badge: pendingTasksCount > 0 ? pendingTasksCount : undefined,
    },
    {
      id: 'ai' as NavigationTab,
      label: t.navAI,
      icon: Sparkles,
      highlight: true,
    },
    {
      id: 'analytics' as NavigationTab,
      label: t.navAnalytics,
      icon: BarChart3,
    },
    {
      id: 'settings' as NavigationTab,
      label: t.navSettings,
      icon: Settings,
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0 bg-[#FFFFFF] dark:bg-[#2C3230] border-e border-[#E8E0D2] dark:border-[#3A4340] p-5 justify-between select-none z-30 transition-colors">
      
      {/* Top Section: Brand & Nav */}
      <div className="space-y-6">
        
        {/* Brand Lockup */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-10 h-10 rounded-xl bg-[#B85C43] dark:bg-[#E58C6D] text-white dark:text-[#202322] flex items-center justify-center shadow-sm font-black text-lg shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div
              dir={language === 'ar' ? 'rtl' : 'ltr'}
              lang={language}
              className="inline-flex items-center gap-1.5 text-lg font-extrabold tracking-tight text-[#302C29] dark:text-[#F4EEE5] leading-tight"
              style={{ fontFamily: language === 'ar' ? 'var(--font-ar)' : 'var(--font-latin)' }}
            >
              <span>{t.appName}</span>
              <Star
                className="w-4 h-4 text-[#E0A044] fill-[#E0A044] shrink-0"
                aria-hidden="true"
              />
            </div>
            <div className="text-[11px] font-semibold text-[#B85C43] dark:text-[#E58C6D]">
              {t.appSubtitle}
            </div>
          </div>
        </div>

        {/* Quick Add Task Button */}
        <button
          type="button"
          onClick={onOpenAddTask}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold text-white bg-[#B85C43] hover:bg-[#A34E37] dark:bg-[#E58C6D] dark:hover:bg-[#F09E82] dark:text-[#202322] shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>{t.addTask}</span>
        </button>

        {/* Nav Links */}
        <nav className="space-y-1.5" aria-label="Main Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] text-[#B85C43] dark:text-[#E58C6D]'
                    : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5] hover:bg-[#F8F3EA] dark:hover:bg-[#343C39]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive
                        ? 'text-[#B85C43] dark:text-[#E58C6D]'
                        : 'text-[#79716B] dark:text-[#A8A196]'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E8E0D2] dark:bg-[#3A4340] text-[#302C29] dark:text-[#F4EEE5] tabular-nums">
                    {item.badge}
                  </span>
                )}

                {item.highlight && !isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#E0A044]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Progress Mini Card */}
      <div className="p-4 rounded-2xl bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#302C29] dark:text-[#F4EEE5]">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-[#B85C43] dark:text-[#E58C6D]" />
            <span>{t.completionRate}</span>
          </div>
          <span className="tabular-nums font-black text-[#B85C43] dark:text-[#E58C6D]">
            {completionRate}%
          </span>
        </div>

        {/* Visual Bar */}
        <div className="w-full h-2 bg-[#E8E0D2] dark:bg-[#3A4340] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#B85C43] dark:bg-[#E58C6D] rounded-full transition-all duration-300"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <p className="text-[11px] text-[#79716B] dark:text-[#A8A196] leading-tight">
          {completionRate === 100
            ? t.progressExcellent
            : completionRate > 0
            ? t.progressStarted
            : t.progressZero}
        </p>
      </div>

    </aside>
  );
};
