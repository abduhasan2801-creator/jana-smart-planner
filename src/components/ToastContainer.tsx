import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-6 start-4 end-4 sm:start-auto sm:end-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded-2xl shadow-md border backdrop-blur-md animate-in slide-in-from-bottom-2 duration-200 ${
              isSuccess
                ? 'bg-[#EFF4EF]/95 dark:bg-[#2C3230]/95 text-[#302C29] dark:text-[#F4EEE5] border-[#718C72]/40'
                : isError
                ? 'bg-[#F7EDE9]/95 dark:bg-[#2C3230]/95 text-[#B85C43] dark:text-[#E58C6D] border-[#B85C43]/40'
                : 'bg-[#FFFFFF]/95 dark:bg-[#2C3230]/95 text-[#302C29] dark:text-[#F4EEE5] border-[#E8E0D2] dark:border-[#3A4340]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isSuccess && <CheckCircle2 className="w-4 h-4 text-[#718C72] dark:text-[#A8C5A5] shrink-0" />}
              {isError && <AlertCircle className="w-4 h-4 text-[#B85C43] dark:text-[#E58C6D] shrink-0" />}
              {!isSuccess && !isError && <Info className="w-4 h-4 text-[#E0A044] shrink-0" />}
              <span className="text-xs sm:text-sm font-bold">{toast.message}</span>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5 opacity-60 hover:opacity-100" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
