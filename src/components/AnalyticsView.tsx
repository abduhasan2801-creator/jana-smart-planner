import React from 'react';
import {
  BarChart3,
  Clock,
  TrendingUp,
  Award,
  Sparkles,
} from 'lucide-react';
import { Task, Language, Category, Priority } from '../types';
import { getTranslation } from '../translations';

interface AnalyticsViewProps {
  tasks: Task[];
  language: Language;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tasks, language }) => {
  const t = getTranslation(language);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Priorities count
  const priorities: Record<Priority, number> = {
    high: tasks.filter((t) => t.priority === 'high').length,
    medium: tasks.filter((t) => t.priority === 'medium').length,
    low: tasks.filter((t) => t.priority === 'low').length,
  };

  // Categories count
  const categories: Record<Category, number> = {
    study: tasks.filter((t) => t.category === 'study').length,
    work: tasks.filter((t) => t.category === 'work').length,
    health: tasks.filter((t) => t.category === 'health').length,
    personal: tasks.filter((t) => t.category === 'personal').length,
    other: tasks.filter((t) => t.category === 'other').length,
  };

  // Total estimated focus minutes
  const totalMinutes = tasks.reduce((sum, t) => sum + (t.estimatedMinutes || 0), 0);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const categoryLabels: Record<Category, string> = {
    study: t.categoryStudy,
    work: t.categoryWork,
    health: t.categoryHealth,
    personal: t.categoryPersonal,
    other: t.categoryOther,
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header Overview Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#B85C43] dark:text-[#E58C6D] uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>{t.analyticsTitle}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#302C29] dark:text-[#F4EEE5]">
            {t.analyticsSubtitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#79716B] dark:text-[#A8A196] mt-1 max-w-xl">
            {t.productivityBalanceDesc}
          </p>
        </div>

        {/* Total Focus Hours Badge */}
        <div className="flex items-center gap-4 bg-[#F8F3EA] dark:bg-[#202322] p-4 rounded-2xl border border-[#E8E0D2] dark:border-[#3A4340] shrink-0">
          <div className="w-12 h-12 rounded-xl bg-[#E0A044] text-white flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#79716B] dark:text-[#A8A196]">
              {t.totalPlannedTime}
            </div>
            <div className="text-xl font-black text-[#302C29] dark:text-[#F4EEE5] tabular-nums">
              {hours > 0 ? `${hours} ${t.hoursUnit} ` : ''}
              {minutes > 0 ? `${minutes} ${t.minutesUnit}` : totalMinutes === 0 ? `0 ${t.minutesUnit}` : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Analytical Breakdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Priority Distribution */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#302C29] dark:text-[#F4EEE5]">
              {t.priorityDistribution}
            </h3>
            <TrendingUp className="w-4 h-4 text-[#B85C43] dark:text-[#E58C6D]" />
          </div>

          <div className="space-y-3 pt-2">
            {/* High Priority (Terracotta) */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#B85C43] dark:text-[#E58C6D] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B85C43] dark:bg-[#E58C6D]" />
                  <span>{t.priorityHigh}</span>
                </span>
                <span className="tabular-nums text-[#302C29] dark:text-[#F4EEE5]">
                  {priorities.high} ({total > 0 ? Math.round((priorities.high / total) * 100) : 0}%)
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#F8F3EA] dark:bg-[#202322] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#B85C43] dark:bg-[#E58C6D] rounded-full transition-all duration-500"
                  style={{ width: `${total > 0 ? (priorities.high / total) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Medium Priority (Warm Amber) */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#E0A044] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E0A044]" />
                  <span>{t.priorityMedium}</span>
                </span>
                <span className="tabular-nums text-[#302C29] dark:text-[#F4EEE5]">
                  {priorities.medium} ({total > 0 ? Math.round((priorities.medium / total) * 100) : 0}%)
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#F8F3EA] dark:bg-[#202322] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E0A044] rounded-full transition-all duration-500"
                  style={{ width: `${total > 0 ? (priorities.medium / total) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Low Priority (Sage Green) */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#718C72] dark:text-[#A8C5A5] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#718C72] dark:bg-[#A8C5A5]" />
                  <span>{t.priorityLow}</span>
                </span>
                <span className="tabular-nums text-[#302C29] dark:text-[#F4EEE5]">
                  {priorities.low} ({total > 0 ? Math.round((priorities.low / total) * 100) : 0}%)
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#F8F3EA] dark:bg-[#202322] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#718C72] dark:bg-[#A8C5A5] rounded-full transition-all duration-500"
                  style={{ width: `${total > 0 ? (priorities.low / total) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#302C29] dark:text-[#F4EEE5]">
              {t.categoryDistribution}
            </h3>
            <Award className="w-4 h-4 text-[#E0A044]" />
          </div>

          <div className="space-y-3 pt-2">
            {(['study', 'work', 'health', 'personal', 'other'] as Category[]).map((cat) => {
              const count = categories[cat];
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span className="text-[#302C29] dark:text-[#F4EEE5]">
                      {categoryLabels[cat]}
                    </span>
                    <span className="tabular-nums text-[#79716B] dark:text-[#A8A196]">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#F8F3EA] dark:bg-[#202322] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B85C43]/70 dark:bg-[#E58C6D]/70 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Completion Velocity Summary Banner */}
      <div className="p-6 rounded-2xl bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#718C72] dark:bg-[#A8C5A5] text-white dark:text-[#202322] flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#302C29] dark:text-[#F4EEE5]">
              {t.completedVsPending}
            </div>
            <div className="text-xs text-[#79716B] dark:text-[#A8A196]">
              {completed} {language === 'tr' ? 'tamamlandı' : 'منجز'} · {pending} {language === 'tr' ? 'beklemede' : 'قيد الانتظار'}
            </div>
          </div>
        </div>

        <div className="text-2xl font-black text-[#718C72] dark:text-[#A8C5A5] tabular-nums">
          {completionPercentage}%
        </div>
      </div>

    </div>
  );
};
