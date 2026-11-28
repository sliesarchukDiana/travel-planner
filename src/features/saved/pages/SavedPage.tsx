import { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useSavedStore } from '../../../shared/store/useSavedStore';
import { useUiStore } from '../../../shared/store/useUiStore';
import { useDestinations } from '../../destinations/hooks/useDestinations';
import { DestinationCard } from '../../destinations/components/DestinationCard';
import { Modal } from '../../../shared/components/Modal';
import { EmptyState, ErrorState, LoadingState } from '../../../shared/components/AsyncStates';

export default function SavedPage() {
    const [isClearOpen, setIsClearOpen] = useState(false);
    const savedCodes = useSavedStore((s) => s.savedCodes);
    const clearSaved = useSavedStore((s) => s.clearSaved);
    const addToast = useUiStore((s) => s.addToast);
    const { data: destinations, isLoading, isError, refetch } = useDestinations();

    const savedDestinations = useMemo(() => {
        if (!destinations) return [];
        const codeSet = new Set(savedCodes);
        return destinations.filter((d) => codeSet.has(d.code));
    }, [destinations, savedCodes]);

    const handleClearConfirm = () => {
        clearSaved();
        setIsClearOpen(false);
        addToast('Список збереженого очищено', 'info');
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Збережені напрямки</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Країни, які ви відклали для майбутніх поїздок ({savedCodes.length}).
                    </p>
                </div>

                {savedCodes.length > 0 && (
                    <button
                        type="button"
                        onClick={() => setIsClearOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:text-rose-500 text-sm cursor-pointer"
                    >
                        <Trash2 className="w-4 h-4" />
                        Очистити все
                    </button>
                )}
            </div>

            {isLoading && <LoadingState message="Завантаження збережених країн..." />}
            {isError && (
                <ErrorState
                    message="Не вдалося завантажити дані."
                    onRetry={() => refetch()}
                />
            )}

            {!isLoading && !isError && savedDestinations.length === 0 && (
                <EmptyState
                    title="Список збереженого порожній"
                    description="Натисніть іконку закладки на будь-якій країні в каталозі, щоб зберегти її тут."
                />
            )}

            {!isLoading && !isError && savedDestinations.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {savedDestinations.map((destination) => (
                        <DestinationCard key={destination.code} destination={destination} />
                    ))}
                </div>
            )}

            <Modal
                isOpen={isClearOpen}
                onClose={() => setIsClearOpen(false)}
                title="Очистити збережені напрямки?"
            >
                <div className="space-y-4">
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Усі збережені країни ({savedCodes.length}) буде видалено зі списку.
                    </p>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setIsClearOpen(false)}
                            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm cursor-pointer"
                        >
                            Скасувати
                        </button>
                        <button
                            type="button"
                            onClick={handleClearConfirm}
                            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium cursor-pointer"
                        >
                            Очистити
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}