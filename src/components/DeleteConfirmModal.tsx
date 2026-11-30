import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Task, Language } from '../types';
import { getTranslation } from '../translations';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  task: Task | null;
  language: Language;
  onClose: () => void;
  onConfirm: (id: string) => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  task,
  language,
  onClose,
  onConfirm,
}) => {
  const t = getTranslation(language);

  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202322]/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="bg-[#FFFFFF] dark:bg-[#2C3230] rounded-2xl border border-[#E8E0D2] dark:border-[#3A4340] shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-150 p-6"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F7EDE9] dark:bg-[rgba(229,140,109,0.14)] text-[#B85C43] dark:text-[#E58C6D] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#79716B] hover:text-[#302C29] dark:hover:text-[#F4EEE5] rounded-xl hover:bg-[#F8F3EA] dark:hover:bg-[#202322]"
            aria-label={t.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4">
          <h3 className="text-base font-extrabold text-[#302C29] dark:text-[#F4EEE5]">
            {t.confirmDelete}
          </h3>
          <p className="text-xs sm:text-sm text-[#79716B] dark:text-[#A8A196] mt-1.5 leading-relaxed">
            {t.deleteWarning}
          </p>
          <div className="mt-3 p-3 rounded-xl bg-[#F8F3EA] dark:bg-[#202322] border border-[#E8E0D2] dark:border-[#3A4340]">
            <span className="text-xs font-bold text-[#302C29] dark:text-[#F4EEE5] line-clamp-2">
              &ldquo;{task.title}&rdquo;
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-[#79716B] dark:text-[#A8A196] hover:bg-[#F8F3EA] dark:hover:bg-[#202322] rounded-xl transition-colors cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm(task.id);
              onClose();
            }}
            className="px-4 py-2 text-xs font-bold text-white bg-[#B85C43] hover:bg-[#A34E37] dark:bg-[#E58C6D] dark:hover:bg-[#F09E82] dark:text-[#202322] rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            {t.deleteTask}
          </button>
        </div>
      </div>
    </div>
  );
};
