import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, Bookmark, Plus } from 'lucide-react';
import { useBorderDestinations, useDestination } from '../hooks/useDestinations';
import { WeatherWidget } from '../../weather/components/WeatherWidget';
import { AddStopForm } from '../../trips/components/AddStopForm';
import { Modal } from '../../../shared/components/Modal';
import { ErrorState, LoadingState } from '../../../shared/components/AsyncStates';
import { useSavedStore } from '../../../shared/store/useSavedStore';
import { useUiStore } from '../../../shared/store/useUiStore.ts';

export default function DestinationDetailPage() {
    const { code } = useParams<{ code: string }>();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const { data: destination, isLoading, isError, refetch } = useDestination(code);
    const { data: borders } = useBorderDestinations(destination?.borders ?? []);

    const isSaved = useSavedStore((s) =>
        destination ? s.savedCodes.includes(destination.code) : false
    );

    const toggleSaved = useSavedStore((s) => s.toggleSaved);
    const addToast = useUiStore((s) => s.addToast);

    if (isLoading) return <LoadingState message="Завантаження деталей напрямку..." />;
    if (isError || !destination) {
        return (
            <ErrorState
                message="Не вдалося завантажити інформацію про напрямок."
                onRetry={() => refetch()}
            />
        );
    }

    const handleToggleSave = () => {
        toggleSaved(destination.code);
        addToast(
            isSaved
                ? `${destination.name} видалено зі збережених`
                : `${destination.name} додано до збережених`,
            'info'
        );
    };

    return (
        <div className="space-y-8">
            <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
                <ArrowLeft className="w-4 h-4" />
                Назад до каталогу
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <img
                        src={destination.flagUrl}
                        alt={destination.flagAlt}
                        className="w-full aspect-16/10 object-cover"
                    />
                </div>

                <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold">{destination.name}</h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {destination.officialName}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleToggleSave}
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                                    isSaved
                                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                            >
                                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                                {isSaved ? 'Збережено' : 'Зберегти'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsAddModalOpen(true)}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
                            >
                                <Plus className="w-4 h-4" />
                                Додати в маршрут
                            </button>
                        </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm">
                        <div>
                            <dt className="text-slate-500 dark:text-slate-400">Столиця</dt>
                            <dd className="font-medium mt-0.5">{destination.capital}</dd>
                        </div>
                        <div>
                            <dt className="text-slate-500 dark:text-slate-400">Регіон</dt>
                            <dd className="font-medium mt-0.5">{destination.region}</dd>
                        </div>
                        <div>
                            <dt className="text-slate-500 dark:text-slate-400">Площа</dt>
                            <dd className="font-medium mt-0.5">
                                {destination.area.toLocaleString('uk-UA')} км²
                            </dd>
                        </div>
                        <div>
                            <dt className="text-slate-500 dark:text-slate-400">Валюти</dt>
                            <dd className="font-medium mt-0.5">
                                {destination.currencies.join(', ') || 'Не вказано'}
                            </dd>
                        </div>
                        <div className="sm:col-span-2">
                            <dt className="text-slate-500 dark:text-slate-400">Мови</dt>
                            <dd className="font-medium mt-0.5">
                                {destination.languages.join(', ') || 'Не вказано'}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>

            <section className="space-y-3">
                <h2 className="text-xl font-semibold">Прогноз погоди</h2>
                <WeatherWidget latlng={destination.latlng} />
            </section>

            {borders && borders.length > 0 && (
                <section className="space-y-3">
                    <h2 className="text-xl font-semibold">Сусідні країни</h2>
                    <div className="flex flex-wrap gap-2">
                        {borders.map((border) => (
                            <Link
                                key={border.code}
                                to={`/destinations/${border.code}`}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 text-sm transition-colors"
                            >
                                <img
                                    src={border.flagUrl}
                                    alt={border.flagAlt}
                                    className="w-5 h-3.5 object-cover rounded-xs"
                                />
                                {border.name}
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title={`Додати ${destination.name} до маршруту`}
            >
                <AddStopForm
                    destination={destination}
                    onSuccess={() => setIsAddModalOpen(false)}
                />
            </Modal>
        </div>
    );
}