import { useEffect } from 'react';
import { MdCheckCircle, MdError, MdInfo, MdClose } from 'react-icons/md';
import type { ToastMessage } from '../types';

interface Props {
  toasts: ToastMessage[];
  onRemove: (id: number) => void;
}

const iconMap = {
  success: <MdCheckCircle className="text-emerald-400 text-xl flex-shrink-0" />,
  error:   <MdError       className="text-red-400 text-xl flex-shrink-0" />,
  info:    <MdInfo        className="text-sky-400 text-xl flex-shrink-0" />,
};

const bgMap = {
  success: 'bg-slate-800 border-emerald-500/50',
  error:   'bg-slate-800 border-red-500/50',
  info:    'bg-slate-800 border-sky-500/50',
};

function ToastItem({ toast, onRemove }: { toast: ToastMessage; onRemove: (id: number) => void }) {
  useEffect(() => {
    const t = setTimeout(() => onRemove(toast.id), 3600);
    return () => clearTimeout(t);
  }, [toast.id, onRemove]);

  return (
    <div
      className={`animate-toastIn flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-2xl
        text-white text-sm w-full ${bgMap[toast.type]}`}
    >
      {iconMap[toast.type]}
      <span className="flex-1 leading-snug font-medium">{toast.text}</span>
      {/* 44×44 touch target for dismiss */}
      <button
        onClick={() => onRemove(toast.id)}
        className="flex-shrink-0 -mr-1 w-11 h-11 flex items-center justify-center
          opacity-60 hover:opacity-100 transition-opacity touch-manipulation"
        aria-label="Close"
      >
        <MdClose className="text-lg" />
      </button>
    </div>
  );
}

export default function Toast({ toasts, onRemove }: Props) {
  if (!toasts.length) return null;

  return (
    /* Sits just below the sticky header; full-width on narrow phones */
    <div className="fixed top-16 inset-x-0 z-50 flex flex-col gap-2 items-center px-4 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="w-full max-w-md pointer-events-auto">
          <ToastItem toast={t} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
}
