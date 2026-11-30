import React from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Sparkles,
  BarChart3,
  Settings,
} from 'lucide-react';
import { NavigationTab, Language } from '../types';
import { getTranslation } from '../translations';

interface MobileNavProps {
  currentTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  language: Language;
  pendingTasksCount: number;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  currentTab,
  onTabChange,
  language,
  pendingTasksCount,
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
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFFFFF]/95 dark:bg-[#2C3230]/95 backdrop-blur-md border-t border-[#E8E0D2] dark:border-[#3A4340] px-2 py-1.5 transition-colors"
      aria-label="Mobile Navigation"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer min-w-[54px] min-h-[44px] ${
                isActive
                  ? 'text-[#B85C43] dark:text-[#E58C6D] font-bold'
                  : 'text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5]'
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive ? 'scale-110' : ''
                  }`}
                />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -end-2 w-4 h-4 rounded-full bg-[#B85C43] text-white text-[9px] font-black flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight whitespace-nowrap">
                {item.label}
              </span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-[#B85C43] dark:bg-[#E58C6D] mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
