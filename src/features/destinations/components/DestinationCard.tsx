import { Link } from 'react-router';
import { Bookmark, MapPin, Maximize2 } from 'lucide-react';
import type { Destination } from '../types/destination';
import { useSavedStore } from '../../../shared/store/useSavedStore';
import { useUiStore } from '../../../shared/store/useUiStore.ts';

interface DestinationCardProps {
    destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
    const isSaved = useSavedStore((s) => s.savedCodes.includes(destination.code));
    const toggleSaved = useSavedStore((s) => s.toggleSaved);
    const addToast = useUiStore((s) => s.addToast);
    const handleToggleSave = (e: React.MouseEvent) => {
        e.preventDefault();
        toggleSaved(destination.code);
        addToast(
            isSaved
                ? `${destination.name} видалено зі збережених`
                : `${destination.name} додано до збережених`,
            'info'
        );
    };

    return (
        <Link
            to={`/destinations/${destination.code}`}
            className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 shadow-xs hover:shadow-md transition-all"
        >
            <div className="relative aspect-16/10 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                    src={destination.flagUrl}
                    alt={destination.flagAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                    type="button"
                    onClick={handleToggleSave}
                    aria-label={isSaved ? 'Прибрати зі збережених' : 'Зберегти напрямок'}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                        isSaved
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900'
                    }`}
                >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <span className="absolute bottom-3 left-3 px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-900/70 text-white backdrop-blur-xs">
          {destination.region}
        </span>
            </div>

            <div className="p-4 flex flex-col flex-1 gap-2">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {destination.name}
                </h3>
                <div className="mt-auto space-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{destination.capital}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{destination.area.toLocaleString('uk-UA')} км²</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}