import React, { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { Task, Language, Priority, Category } from '../types';
import { getTranslation } from '../translations';

interface TaskModalProps {
  isOpen: boolean;
  language: Language;
  taskToEdit?: Task | null;
  onClose: () => void;
  onSave: (taskData: Omit<Task, 'id' | 'createdAt' | 'order' | 'completed' | 'completedAt'> & { id?: string }) => void;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  language,
  taskToEdit,
  onClose,
  onSave,
}) => {
  const t = getTranslation(language);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('study');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [estimatedMinutes, setEstimatedMinutes] = useState<number | undefined>(undefined);
  const [error, setError] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
      setPriority(taskToEdit.priority);
      setCategory(taskToEdit.category);
      setDueDate(taskToEdit.dueDate || '');
      setDueTime(taskToEdit.dueTime || '');
      setEstimatedMinutes(taskToEdit.estimatedMinutes);
    } else {
      const todayStr = new Date().toISOString().split('T')[0];
      setTitle('');
      setDescription('');
      setPriority('medium');
      setCategory('study');
      setDueDate(todayStr);
      setDueTime('');
      setEstimatedMinutes(undefined);
    }
    setError('');
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(t.validationTitleRequired);
      return;
    }

    onSave({
      id: taskToEdit?.id,
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category,
      dueDate: dueDate || undefined,
      dueTime: dueTime || undefined,
      estimatedMinutes: estimatedMinutes ? Number(estimatedMinutes) : undefined,
    });
    onClose();
  };

  const priorityOptions: Array<{ id: Priority; label: string; activeClass: string }> = [
    {
      id: 'high',
      label: t.priorityHigh,
      activeClass: 'bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] text-[#B85C43] dark:text-[#E58C6D] border-[#B85C43] dark:border-[#E58C6D] font-bold shadow-xs',
    },
    {
      id: 'medium',
      label: t.priorityMedium,
      activeClass: 'bg-[#FBF4E6] dark:bg-[rgba(224,160,68,0.14)] text-[#E0A044] border-[#E0A044] font-bold shadow-xs',
    },
    {
      id: 'low',
      label: t.priorityLow,
      activeClass: 'bg-[#EFF4EF] dark:bg-[rgba(168,197,165,0.14)] text-[#718C72] dark:text-[#A8C5A5] border-[#718C72] dark:border-[#A8C5A5] font-bold shadow-xs',
    },
  ];

  const categoryOptions: Array<{ id: Category; label: string }> = [
    { id: 'study', label: t.categoryStudy },
    { id: 'work', label: t.categoryWork },
    { id: 'personal', label: t.categoryPersonal },
    { id: 'health', label: t.categoryHealth },
    { id: 'other', label: t.categoryOther },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202322]/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FFFFFF] dark:bg-[#2C3230] rounded-2xl border border-[#E8E0D2] dark:border-[#3A4340] shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E0D2] dark:border-[#3A4340]">
          <h2 className="text-lg font-bold text-[#302C29] dark:text-[#F4EEE5]">
            {taskToEdit ? t.editTask : t.newTask}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-[#79716B] hover:text-[#302C29] dark:hover:text-[#F4EEE5] rounded-xl hover:bg-[#F8F3EA] dark:hover:bg-[#202322] transition-colors"
            aria-label={t.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1">
              {t.taskTitle} <span className="text-[#B85C43] dark:text-[#E58C6D]">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.taskTitlePlaceholder}
              autoFocus
              className="w-full px-4 py-2.5 text-sm bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] placeholder-[#9C948B] focus:outline-none focus:ring-2 focus:ring-[#B85C43]"
            />
            {error && (
              <p className="flex items-center gap-1 text-xs text-[#B85C43] dark:text-[#E58C6D] mt-1 font-semibold">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{error}</span>
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1">
              {t.taskDescription}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.taskDescriptionPlaceholder}
              rows={2}
              className="w-full px-4 py-2 text-sm bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] placeholder-[#9C948B] focus:outline-none focus:ring-2 focus:ring-[#B85C43] resize-none"
            />
          </div>

          {/* Priority Picker */}
          <div>
            <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1.5">
              {t.priority}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {priorityOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPriority(opt.id)}
                  className={`py-2 px-3 text-xs rounded-xl border transition-all text-center cursor-pointer ${
                    priority === opt.id
                      ? opt.activeClass
                      : 'border-[#E8E0D2] dark:border-[#3A4340] text-[#79716B] dark:text-[#A8A196] hover:bg-[#F8F3EA] dark:hover:bg-[#202322]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Picker */}
          <div>
            <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1.5">
              {t.category}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {categoryOptions.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs rounded-xl border transition-all cursor-pointer ${
                    category === cat.id
                      ? 'bg-[#B85C43] dark:bg-[#E58C6D] text-white dark:text-[#202322] border-[#B85C43] dark:border-[#E58C6D] font-bold shadow-xs'
                      : 'border-[#E8E0D2] dark:border-[#3A4340] text-[#79716B] dark:text-[#A8A196] hover:bg-[#F8F3EA] dark:hover:bg-[#202322]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Date, Time & Estimated Minutes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {/* Date */}
            <div>
              <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1">
                {t.dueDate}
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] focus:outline-none focus:ring-2 focus:ring-[#B85C43] font-mono"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1">
                {t.dueTime}
              </label>
              <input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] focus:outline-none focus:ring-2 focus:ring-[#B85C43] font-mono"
              />
            </div>

            {/* Estimated Minutes */}
            <div>
              <label className="block text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] mb-1">
                {t.estimatedMinutes}
              </label>
              <input
                type="number"
                min="0"
                step="5"
                value={estimatedMinutes ?? ''}
                onChange={(e) => setEstimatedMinutes(e.target.value ? Number(e.target.value) : undefined)}
                placeholder="60"
                className="w-full px-3 py-1.5 text-xs bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340] rounded-xl text-[#302C29] dark:text-[#F4EEE5] focus:outline-none focus:ring-2 focus:ring-[#B85C43] font-mono tabular-nums"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E8E0D2] dark:border-[#3A4340]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-[#79716B] dark:text-[#A8A196] hover:bg-[#F8F3EA] dark:hover:bg-[#202322] rounded-xl transition-colors cursor-pointer"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-[#B85C43] hover:bg-[#A34E37] dark:bg-[#E58C6D] dark:hover:bg-[#F09E82] dark:text-[#202322] rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              {t.save}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
