import { AlertTriangle, Inbox, Loader2, RefreshCw } from 'lucide-react';

export function LoadingState({ message = 'Завантаження...' }: { message?: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500 dark:text-slate-400 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
            <p className="text-sm">{message}</p>
        </div>
    );
}

interface ErrorStateProps {
    message?: string;
    onRetry?: () => void;
}

export function ErrorState({message = 'Не вдалося завантажити дані.', onRetry,}: ErrorStateProps) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center justify-center py-14 px-4 text-center rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 gap-3"
        >
            <AlertTriangle className="w-9 h-9 text-rose-500" />
            <p className="text-sm text-slate-700 dark:text-slate-300 max-w-md">{message}</p>
            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors cursor-pointer"
                >
                    <RefreshCw className="w-4 h-4" />
                    Спробувати ще раз
                </button>
            )}
        </div>
    );
}

export function EmptyState({title = 'Нічого не знайдено', description = 'Спробуйте змінити параметри пошуку або фільтри.',}: {
    title?: string;
    description?: string;
}) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 gap-2">
            <Inbox className="w-10 h-10 text-slate-400" />
            <h3 className="text-base font-medium text-slate-800 dark:text-slate-200">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">{description}</p>
        </div>
    );
}