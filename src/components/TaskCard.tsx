import React from 'react';
import { Check, Clock, Calendar, Pencil, Trash2, Tag, CheckCircle2 } from 'lucide-react';
import { Task, Language } from '../types';
import { getTranslation } from '../translations';
import { formatShortDate } from '../utils/date';

interface TaskCardProps {
  task: Task;
  language: Language;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  language,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const t = getTranslation(language);

  const priorityConfig = {
    high: {
      label: t.priorityHigh,
      textColor: 'text-[#B85C43] dark:text-[#E58C6D]',
      dotColor: 'bg-[#B85C43] dark:bg-[#E58C6D]',
      bgSubtle: 'bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)]',
    },
    medium: {
      label: t.priorityMedium,
      textColor: 'text-[#E0A044]',
      dotColor: 'bg-[#E0A044]',
      bgSubtle: 'bg-[#FBF4E6] dark:bg-[rgba(224,160,68,0.14)]',
    },
    low: {
      label: t.priorityLow,
      textColor: 'text-[#718C72] dark:text-[#A8C5A5]',
      dotColor: 'bg-[#718C72] dark:bg-[#A8C5A5]',
      bgSubtle: 'bg-[#EFF4EF] dark:bg-[rgba(168,197,165,0.14)]',
    },
  };

  const categoryLabels = {
    work: t.categoryWork,
    study: t.categoryStudy,
    personal: t.categoryPersonal,
    health: t.categoryHealth,
    other: t.categoryOther,
  };

  const priorityInfo = priorityConfig[task.priority];
  const shortDate = formatShortDate(task.dueDate, language);

  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-200 ${
        task.completed
          ? 'bg-[#EFF4EF]/40 dark:bg-[#202322]/80 border-[#718C72]/30 dark:border-[#A8C5A5]/30 border-s-4 border-s-[#718C72] dark:border-s-[#A8C5A5]'
          : 'bg-[#FFFFFF] dark:bg-[#2C3230] border-[#E8E0D2] dark:border-[#3A4340] hover:border-[#B85C43]/40 dark:hover:border-[#E58C6D]/40 shadow-xs hover:shadow-sm'
      }`}
    >
      <div className="p-4 sm:p-5 flex items-start gap-3.5">
        
        {/* Prominent Checkbox with Clear Checkmark */}
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          className={`mt-0.5 w-7 h-7 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer ${
            task.completed
              ? 'bg-[#718C72] dark:bg-[#A8C5A5] text-white dark:text-[#202322] shadow-sm ring-2 ring-[#718C72]/30 dark:ring-[#A8C5A5]/40 scale-105'
              : 'border-2 border-[#79716B]/40 hover:border-[#718C72] hover:bg-[#EFF4EF]/50 dark:hover:bg-[rgba(168,197,165,0.1)] text-transparent'
          }`}
          title={task.completed ? t.markIncomplete : t.markComplete}
          aria-label={task.completed ? t.markIncomplete : t.markComplete}
        >
          <Check className={`w-4 h-4 stroke-[3.5] ${task.completed ? 'block' : 'opacity-0 group-hover:opacity-40 group-hover:text-[#718C72]'}`} />
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={`text-base font-bold transition-all ${
                  task.completed
                    ? 'line-through text-[#79716B] dark:text-[#A8A196]'
                    : 'text-[#302C29] dark:text-[#F4EEE5]'
                }`}
              >
                {task.title}
              </h3>

              {/* Prominent Visible Completed Tag */}
              {task.completed && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-[#EFF4EF] dark:bg-[rgba(168,197,165,0.18)] text-[#718C72] dark:text-[#A8C5A5] border border-[#718C72]/30 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{t.taskCompletedBadge}</span>
                </span>
              )}
            </div>

            {/* Quick Actions (Edit / Delete) */}
            <div className="flex items-center gap-1 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
              <button
                type="button"
                onClick={() => onEdit(task)}
                className="p-1.5 text-[#79716B] hover:text-[#B85C43] dark:hover:text-[#E58C6D] hover:bg-[#F8F3EA] dark:hover:bg-[#202322] rounded-lg transition-colors cursor-pointer"
                title={t.editTask}
                aria-label={t.editTask}
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(task)}
                className="p-1.5 text-[#79716B] hover:text-[#B85C43] dark:hover:text-[#E58C6D] hover:bg-[#F8F3EA] dark:hover:bg-[#202322] rounded-lg transition-colors cursor-pointer"
                title={t.deleteTask}
                aria-label={t.deleteTask}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Task Description */}
          {task.description && (
            <p
              className={`text-xs sm:text-sm mt-1.5 leading-relaxed line-clamp-2 ${
                task.completed
                  ? 'text-[#79716B]/70 dark:text-[#A8A196]/70 line-through'
                  : 'text-[#79716B] dark:text-[#A8A196]'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Clean Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-3 text-xs text-[#79716B] dark:text-[#A8A196]">
            {/* Priority */}
            <span className={`font-bold flex items-center gap-1.5 ${priorityInfo.textColor}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${priorityInfo.dotColor}`} />
              <span>{priorityInfo.label}</span>
            </span>

            <span aria-hidden="true" className="text-[#E8E0D2] dark:text-[#3A4340]">·</span>

            {/* Category */}
            <span className="flex items-center gap-1 font-medium">
              <Tag className="w-3 h-3 text-[#9C948B]" />
              <span>{categoryLabels[task.category] || task.category}</span>
            </span>

            {/* Date if set */}
            {shortDate && (
              <>
                <span aria-hidden="true" className="text-[#E8E0D2] dark:text-[#3A4340]">·</span>
                <span className="flex items-center gap-1 font-medium">
                  <Calendar className="w-3 h-3 text-[#9C948B]" />
                  <span className="tabular-nums">{shortDate}</span>
                </span>
              </>
            )}

            {/* Time if set */}
            {task.dueTime && (
              <>
                <span aria-hidden="true" className="text-[#E8E0D2] dark:text-[#3A4340]">·</span>
                <span className="flex items-center gap-1 font-mono tabular-nums text-[#302C29] dark:text-[#F4EEE5] font-semibold">
                  <Clock className="w-3 h-3 text-[#9C948B]" />
                  <span>{task.dueTime}</span>
                </span>
              </>
            )}

            {/* Estimated Minutes */}
            {task.estimatedMinutes ? (
              <>
                <span aria-hidden="true" className="text-[#E8E0D2] dark:text-[#3A4340]">·</span>
                <span className="tabular-nums font-medium">
                  {task.estimatedMinutes} {language === 'tr' ? 'dk' : 'دقيقة'}
                </span>
              </>
            ) : null}
          </div>

        </div>

      </div>
    </div>
  );
};
