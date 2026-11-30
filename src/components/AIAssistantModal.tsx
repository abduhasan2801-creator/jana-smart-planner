import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Loader2,
  CheckSquare,
  Square,
  Lightbulb,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Clock,
  Tag,
} from 'lucide-react';
import { Language, Priority, Category, AITaskSuggestion } from '../types';
import { getTranslation } from '../translations';

interface AIAssistantModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onAddTasks: (tasks: Array<{
    title: string;
    description?: string;
    priority: Priority;
    category: Category;
    dueTime?: string;
    estimatedMinutes?: number;
  }>) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  language,
  onClose,
  onAddTasks,
}) => {
  const t = getTranslation(language);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [productivityAdvice, setProductivityAdvice] = useState('');
  const [suggestedTasks, setSuggestedTasks] = useState<AITaskSuggestion[]>([]);

  if (!isOpen) return null;

  const handleOrganize = async () => {
    if (!inputText.trim()) {
      setError(
        language === 'tr'
          ? 'Lütfen yapmak istediklerinizi yazın.'
          : 'يرجى كتابة المهام أو الأنشطة التي تود تنظيمها.'
      );
      return;
    }

    setLoading(true);
    setError('');
    setProductivityAdvice('');
    setSuggestedTasks([]);

    try {
      const response = await fetch('/api/gemini/organize-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: inputText.trim(),
          language,
        }),
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        throw new Error(resData.error || t.aiServiceOffline);
      }

      const tasksList = resData.data?.tasks || [];
      const advice = resData.data?.productivityAdvice || '';

      if (tasksList.length === 0) {
        setError(t.aiNoTasksFound);
      } else {
        const formatted: AITaskSuggestion[] = tasksList.map((item: any, idx: number) => {
          const validPriorities: Priority[] = ['high', 'medium', 'low'];
          const priority: Priority = validPriorities.includes(item.priority) ? item.priority : 'medium';

          const validCategories: Category[] = ['study', 'work', 'health', 'personal', 'other'];
          const category: Category = validCategories.includes(item.category) ? item.category : 'other';

          return {
            id: `ai-sugg-${Date.now()}-${idx}`,
            title: item.title,
            description: item.description || '',
            priority,
            category,
            dueTime: item.dueTime || undefined,
            estimatedMinutes: item.estimatedMinutes && item.estimatedMinutes > 0 ? Number(item.estimatedMinutes) : undefined,
            selected: true,
          };
        });

        setSuggestedTasks(formatted);
        setProductivityAdvice(advice);
      }
    } catch (err: any) {
      console.error('Error organizing tasks with AI:', err);
      setError(err?.message || t.aiServiceOffline);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSuggestedTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, selected: !task.selected } : task))
    );
  };

  const handleApplyTasks = () => {
    const selected = suggestedTasks.filter((t) => t.selected);
    if (selected.length === 0) return;

    onAddTasks(
      selected.map((t) => ({
        title: t.title,
        description: t.description,
        priority: t.priority,
        category: t.category,
        dueTime: t.dueTime,
        estimatedMinutes: t.estimatedMinutes,
      }))
    );
    onClose();
  };

  const selectedCount = suggestedTasks.filter((t) => t.selected).length;

  const priorityLabels = {
    high: t.priorityHigh,
    medium: t.priorityMedium,
    low: t.priorityLow,
  };

  const priorityBadgeColors = {
    high: 'text-[#B85C43] dark:text-[#E58C6D] bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] border-[#B85C43]/30',
    medium: 'text-[#E0A044] bg-[#FBF4E6] dark:bg-[rgba(224,160,68,0.14)] border-[#E0A044]/30',
    low: 'text-[#718C72] dark:text-[#A8C5A5] bg-[#EFF4EF] dark:bg-[rgba(168,197,165,0.14)] border-[#718C72]/30',
  };

  const categoryLabels = {
    study: t.categoryStudy,
    work: t.categoryWork,
    health: t.categoryHealth,
    personal: t.categoryPersonal,
    other: t.categoryOther,
  };

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202322]/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div
        className="bg-[#FFFFFF] dark:bg-[#2C3230] rounded-2xl border border-[#E8E0D2] dark:border-[#3A4340] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E0D2] dark:border-[#3A4340] bg-[#F8F3EA]/50 dark:bg-[#202322]/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#B85C43] dark:bg-[#E58C6D] text-white dark:text-[#202322] flex items-center justify-center font-bold shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#302C29] dark:text-[#F4EEE5]">
                {t.aiAssistantTitle}
              </h2>
              <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
                {t.aiAssistantSubtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#79716B] hover:text-[#302C29] dark:hover:text-[#F4EEE5] rounded-xl hover:bg-[#F8F3EA] dark:hover:bg-[#202322] transition-colors"
            aria-label={t.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Input text prompt area */}
          <div>
            <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1.5">
              {t.aiInputLabel}
            </label>
            <textarea
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (error) setError('');
              }}
              rows={4}
              placeholder={t.aiInputPlaceholder}
              className="w-full p-4 text-sm bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] placeholder-[#9C948B] focus:outline-none focus:ring-2 focus:ring-[#B85C43] leading-relaxed"
            />
          </div>

          {/* Sample Prompts */}
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[#79716B] dark:text-[#A8A196]">
              {t.aiSamplePromptTitle}
            </span>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => setInputText(t.aiSample1)}
                className="text-start text-xs p-3 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] hover:bg-[#F7EDE9] dark:hover:bg-[rgba(229,140,109,0.14)] text-[#302C29] dark:text-[#F4EEE5] border border-[#E8E0D2] dark:border-[#3A4340] transition-colors cursor-pointer"
              >
                💡 &ldquo;{t.aiSample1}&rdquo;
              </button>
              <button
                type="button"
                onClick={() => setInputText(t.aiSample2)}
                className="text-start text-xs p-3 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] hover:bg-[#F7EDE9] dark:hover:bg-[rgba(229,140,109,0.14)] text-[#302C29] dark:text-[#F4EEE5] border border-[#E8E0D2] dark:border-[#3A4340] transition-colors cursor-pointer"
              >
                💡 &ldquo;{t.aiSample2}&rdquo;
              </button>
            </div>
          </div>

          {/* Action Button */}
          <div>
            <button
              type="button"
              onClick={handleOrganize}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-bold rounded-xl text-white bg-[#B85C43] hover:bg-[#A34E37] dark:bg-[#E58C6D] dark:hover:bg-[#F09E82] dark:text-[#202322] shadow-sm disabled:opacity-60 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.aiOrganizing}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{t.aiOrganizeBtn}</span>
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3.5 rounded-xl bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] border border-[#B85C43]/40 text-[#B85C43] dark:text-[#E58C6D] flex items-start gap-2.5 text-xs font-semibold">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* AI Productivity Advice */}
          {productivityAdvice && (
            <div className="p-4 rounded-xl bg-[#EFF4EF] dark:bg-[rgba(168,197,165,0.14)] border border-[#718C72]/40 text-[#302C29] dark:text-[#F4EEE5] space-y-1 animate-in fade-in">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#718C72] dark:text-[#A8C5A5]">
                <Lightbulb className="w-4 h-4 text-[#E0A044] shrink-0" />
                <span>{t.aiAdviceHeader}</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed font-medium">
                {productivityAdvice}
              </p>
            </div>
          )}

          {/* Suggested Tasks Checklist */}
          {suggestedTasks.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-[#E8E0D2] dark:border-[#3A4340]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-[#302C29] dark:text-[#F4EEE5]">
                    {t.aiSuggestedTasks}
                  </h3>
                  <p className="text-xs text-[#79716B] dark:text-[#A8A196]">
                    {t.aiSuggestedSubtitle}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#B85C43] dark:text-[#E58C6D] tabular-nums">
                  {t.aiSelectedCount.replace('{count}', String(selectedCount)).replace('{total}', String(suggestedTasks.length))}
                </span>
              </div>

              <div className="space-y-2">
                {suggestedTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleToggleSelect(task.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                      task.selected
                        ? 'border-[#B85C43] dark:border-[#E58C6D] bg-[#F8F3EA] dark:bg-[#202322]'
                        : 'border-[#E8E0D2] dark:border-[#3A4340] bg-[#FFFFFF] dark:bg-[#2C3230] opacity-60'
                    }`}
                  >
                    <button
                      type="button"
                      className="mt-0.5 text-[#B85C43] dark:text-[#E58C6D] shrink-0"
                    >
                      {task.selected ? (
                        <CheckSquare className="w-5 h-5 fill-[#B85C43] dark:fill-[#E58C6D] text-white dark:text-[#202322]" />
                      ) : (
                        <Square className="w-5 h-5 text-[#9C948B]" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#302C29] dark:text-[#F4EEE5]">
                          {task.title}
                        </span>
                        <span className={`text-[11px] px-2 py-0.5 rounded-md border font-bold ${priorityBadgeColors[task.priority]}`}>
                          {priorityLabels[task.priority]}
                        </span>
                      </div>
                      {task.description && (
                        <p className="text-xs text-[#79716B] dark:text-[#A8A196] mt-1">
                          {task.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2 text-xs text-[#79716B] dark:text-[#A8A196]">
                        <span className="flex items-center gap-1 font-medium">
                          <Tag className="w-3 h-3 text-[#9C948B]" />
                          <span>{categoryLabels[task.category]}</span>
                        </span>
                        {task.dueTime && (
                          <>
                            <span>·</span>
                            <span className="flex items-center gap-1 font-mono">
                              <Clock className="w-3 h-3 text-[#9C948B]" />
                              <span>{task.dueTime}</span>
                            </span>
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
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#E8E0D2] dark:border-[#3A4340] bg-[#F8F3EA]/50 dark:bg-[#202322]/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-[#79716B] dark:text-[#A8A196] hover:bg-[#E8E0D2]/50 dark:hover:bg-[#3A4340] rounded-xl transition-colors cursor-pointer"
          >
            {t.close}
          </button>

          {suggestedTasks.length > 0 && (
            <button
              type="button"
              onClick={handleApplyTasks}
              disabled={selectedCount === 0}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs sm:text-sm font-bold rounded-xl text-white bg-[#B85C43] hover:bg-[#A34E37] dark:bg-[#E58C6D] dark:hover:bg-[#F09E82] dark:text-[#202322] disabled:opacity-50 transition-colors shadow-xs cursor-pointer"
            >
              <span>{t.aiAddSelected} ({selectedCount})</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
