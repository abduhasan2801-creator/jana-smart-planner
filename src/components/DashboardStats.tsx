import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Layers,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Flame,
  Check,
} from 'lucide-react';
import { Task, Language, NavigationTab } from '../types';
import { getTranslation } from '../translations';
import { formatFullDate, getTimeGreetingKey, formatShortDate } from '../utils/date';

interface DashboardStatsProps {
  tasks: Task[];
  language: Language;
  onNavigateTab: (tab: NavigationTab) => void;
  onToggleComplete: (id: string) => void;
  onOpenAddTask: () => void;
  onQuickAIOrganize: (text: string) => void;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  tasks,
  language,
  onNavigateTab,
  onToggleComplete,
  onOpenAddTask,
  onQuickAIOrganize,
}) => {
  const t = getTranslation(language);
  const [quickInput, setQuickInput] = useState('');

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const remaining = total - completed;
  const highPriority = tasks.filter((task) => task.priority === 'high' && !task.completed).length;
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const today = new Date();
  const dateFormatted = formatFullDate(today, language);
  const greetingKey = getTimeGreetingKey(today);
  const greeting = t[greetingKey];

  // Top focus tasks: active tasks sorted by priority (high -> medium -> low), then recently completed
  const focusTasks = [...tasks]
    .sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      const priorityWeights: Record<string, number> = { high: 1, medium: 2, low: 3 };
      const diff = (priorityWeights[a.priority] || 2) - (priorityWeights[b.priority] || 2);
      if (diff !== 0) return diff;
      return a.order - b.order;
    })
    .slice(0, 4);

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickInput.trim()) {
      onQuickAIOrganize(quickInput.trim());
      setQuickInput('');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Hero Greeting & Daily Progress Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-sm relative overflow-hidden transition-colors">
        
        {/* Soft background warm gradient blob */}
        <div className="absolute -top-16 -end-16 w-56 h-56 rounded-full bg-[#B85C43]/5 dark:bg-[#E58C6D]/5 blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#B85C43] dark:text-[#E58C6D] uppercase tracking-wider mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{dateFormatted}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#302C29] dark:text-[#F4EEE5] tracking-tight">
              {greeting} 👋
            </h2>
            <p className="text-sm text-[#79716B] dark:text-[#A8A196] mt-1 max-w-xl">
              {completionPercentage === 100
                ? t.progressExcellent
                : completionPercentage >= 60
                ? t.progressGood
                : completionPercentage > 0
                ? t.progressStarted
                : t.progressZero}
            </p>
          </div>

          {/* Circular/Numerical Completion Badge */}
          <div className="flex items-center gap-4 shrink-0 bg-[#F8F3EA] dark:bg-[#202322] p-4 rounded-2xl border border-[#E8E0D2] dark:border-[#3A4340]">
            <div className="w-12 h-12 rounded-xl bg-[#B85C43] dark:bg-[#E58C6D] text-white dark:text-[#202322] flex items-center justify-center font-black text-xl shadow-xs">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#79716B] dark:text-[#A8A196]">
                {t.completionRate}
              </div>
              <div className="text-2xl font-black text-[#302C29] dark:text-[#F4EEE5] tabular-nums">
                {completionPercentage}%
              </div>
            </div>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="mt-6 pt-6 border-t border-[#E8E0D2]/60 dark:border-[#3A4340]/60">
          <div className="flex items-center justify-between text-xs font-semibold text-[#79716B] dark:text-[#A8A196] mb-2">
            <span>
              {completed} {language === 'tr' ? 'görev tamamlandı' : 'مهام منجزة'}
            </span>
            <span>
              {remaining} {language === 'tr' ? 'kalan görev' : 'مهام متبقية'}
            </span>
          </div>
          <div className="w-full h-3 bg-[#F8F3EA] dark:bg-[#202322] rounded-full overflow-hidden p-0.5 border border-[#E8E0D2]/60 dark:border-[#3A4340]/60">
            <div
              className="h-full bg-gradient-to-r from-[#B85C43] via-[#E0A044] to-[#718C72] dark:from-[#E58C6D] dark:via-[#E0A044] dark:to-[#A8C5A5] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Four Coordinated Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Total Tasks */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs flex items-center gap-3.5 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] text-[#302C29] dark:text-[#F4EEE5] flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#79716B] dark:text-[#A8A196]">
              {t.totalTasks}
            </div>
            <div className="text-2xl font-black text-[#302C29] dark:text-[#F4EEE5] tabular-nums mt-0.5">
              {total}
            </div>
          </div>
        </div>

        {/* Completed Tasks (Sage Green) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs flex items-center gap-3.5 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-[#EFF4EF] dark:bg-[rgba(168,197,165,0.14)] text-[#718C72] dark:text-[#A8C5A5] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#79716B] dark:text-[#A8A196]">
              {t.completedTasks}
            </div>
            <div className="text-2xl font-black text-[#718C72] dark:text-[#A8C5A5] tabular-nums mt-0.5">
              {completed}
            </div>
          </div>
        </div>

        {/* Remaining Tasks (Warm Amber) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs flex items-center gap-3.5 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-[#FBF4E6] dark:bg-[rgba(224,160,68,0.14)] text-[#E0A044] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#79716B] dark:text-[#A8A196]">
              {t.remainingTasks}
            </div>
            <div className="text-2xl font-black text-[#E0A044] tabular-nums mt-0.5">
              {remaining}
            </div>
          </div>
        </div>

        {/* High Priority (Terracotta) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs flex items-center gap-3.5 transition-colors">
          <div className="w-11 h-11 rounded-xl bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] text-[#B85C43] dark:text-[#E58C6D] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#79716B] dark:text-[#A8A196]">
              {t.highPriority}
            </div>
            <div className="text-2xl font-black text-[#B85C43] dark:text-[#E58C6D] tabular-nums mt-0.5">
              {highPriority}
            </div>
          </div>
        </div>

      </div>

      {/* 3. Quick AI Input Bar (Instant Productivity Action) */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs space-y-3 transition-colors">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#E0A044]/15 text-[#E0A044] flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#302C29] dark:text-[#F4EEE5]">
              {t.quickAIInputTitle}
            </h3>
            <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
              {t.quickAIInputDesc}
            </p>
          </div>
        </div>

        <form onSubmit={handleQuickSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={quickInput}
            onChange={(e) => setQuickInput(e.target.value)}
            placeholder={t.quickAIPlaceholder}
            className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] placeholder-[#9C948B] focus:outline-none focus:ring-2 focus:ring-[#B85C43]"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#B85C43] hover:bg-[#A34E37] dark:bg-[#E58C6D] dark:hover:bg-[#F09E82] dark:text-[#202322] shadow-xs transition-colors shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.aiOrganizeBtn}</span>
          </button>
        </form>
      </div>

      {/* 4. Today's Top Focus Section */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2C3230] border border-[#E8E0D2] dark:border-[#3A4340] shadow-xs space-y-4 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-[#302C29] dark:text-[#F4EEE5]">
              {t.todayFocus}
            </h3>
            <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
              {t.todayFocusSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('tasks')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B85C43] dark:text-[#E58C6D] hover:underline cursor-pointer"
          >
            <span>{t.viewAllTasks}</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        {focusTasks.length > 0 ? (
          <div className="space-y-2.5">
            {focusTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] hover:border-[#B85C43]/40 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(task.id)}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                      task.completed
                        ? 'bg-[#718C72] dark:bg-[#A8C5A5] text-white dark:text-[#202322] shadow-xs ring-2 ring-[#718C72]/30'
                        : 'border-2 border-[#79716B]/50 hover:border-[#718C72] text-transparent hover:text-[#718C72]'
                    }`}
                    title={task.completed ? t.markIncomplete : t.markComplete}
                  >
                    <Check className={`w-3.5 h-3.5 stroke-[3] ${task.completed ? 'block' : 'opacity-0 hover:opacity-100'}`} />
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-bold truncate ${task.completed ? 'line-through text-[#79716B] dark:text-[#A8A196]' : 'text-[#302C29] dark:text-[#F4EEE5]'}`}>
                        {task.title}
                      </span>
                      {task.completed && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#EFF4EF] dark:bg-[rgba(168,197,165,0.18)] text-[#718C72] dark:text-[#A8C5A5] border border-[#718C72]/30 shrink-0">
                          {t.taskCompletedBadge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#79716B] dark:text-[#A8A196] mt-0.5">
                      <span className="font-semibold text-[#B85C43] dark:text-[#E58C6D]">
                        {task.priority === 'high' ? t.priorityHigh : task.priority === 'medium' ? t.priorityMedium : t.priorityLow}
                      </span>
                      {task.dueTime && (
                        <>
                          <span>·</span>
                          <span className="font-mono tabular-nums">{task.dueTime}</span>
                        </>
                      )}
                      {task.estimatedMinutes && (
                        <>
                          <span>·</span>
                          <span>{task.estimatedMinutes} {language === 'tr' ? 'dk' : 'دقيقة'}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateTab('tasks')}
                  className="text-xs font-semibold text-[#79716B] dark:text-[#A8A196] hover:text-[#302C29] dark:hover:text-[#F4EEE5] shrink-0 p-1"
                >
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 px-4 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] border border-dashed border-[#E8E0D2] dark:border-[#3A4340]">
            <p className="text-xs font-semibold text-[#79716B] dark:text-[#A8A196]">
              {completed > 0 ? t.progressExcellent : t.noTasksTitle}
            </p>
            <button
              type="button"
              onClick={onOpenAddTask}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-[#B85C43] dark:bg-[#E58C6D] dark:text-[#202322] cursor-pointer"
            >
              <span>{t.addTask}</span>
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
