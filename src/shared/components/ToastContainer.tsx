import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import {useUiStore} from "../store/useUiStore.ts";

const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-500 shrink-0" />,
};

export function ToastContainer() {
    const toasts = useUiStore((s) => s.toasts);
    const removeToast = useUiStore((s) => s.removeToast);
    if (toasts.length === 0) return null;

    return (
        <div
            aria-live="polite"
            className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0"
        >
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    role="status"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg text-sm"
                >
                    {icons[toast.type]}
                    <span className="flex-1 text-slate-800 dark:text-slate-100">{toast.message}</span>
                    <button
                        type="button"
                        onClick={() => removeToast(toast.id)}
                        aria-label="Закрити сповіщення"
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}