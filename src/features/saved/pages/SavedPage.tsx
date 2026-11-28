import { useMemo } from 'react';
import { Trash2 } from 'lucide-react';
import { useSavedStore } from '../../../shared/store/useSavedStore';
import { useDestinations } from '../../destinations/hooks/useDestinations';
import { DestinationCard } from '../../destinations/components/DestinationCard';
import {EmptyState, ErrorState, LoadingState,} from '../../../shared/components/AsyncStates';

export default function SavedPage() {
    const savedCodes = useSavedStore((s) => s.savedCodes);
    const clearSaved = useSavedStore((s) => s.clearSaved);
    const { data: destinations, isLoading, isError, refetch } = useDestinations();

    const savedDestinations = useMemo(() => {
        if (!destinations) return [];
        const codeSet = new Set(savedCodes);
        return destinations.filter((d) => codeSet.has(d.code));
    }, [destinations, savedCodes]);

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
                        onClick={clearSaved}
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
        </div>
    );
}