import { useState } from 'react';
import { Link } from 'react-router';
import { Calendar, DollarSign, MapPin, Plus, Trash2 } from 'lucide-react';
import { useCreateTrip, useDeleteTrip, useTrips } from '../hooks/useTrips';
import { TripForm } from '../components/TripForm';
import { Modal } from '../../../shared/components/Modal';
import {EmptyState, ErrorState, LoadingState} from '../../../shared/components/AsyncStates';

export default function TripsPage() {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [tripToDelete, setTripToDelete] = useState<string | null>(null);

    const { data: trips, isLoading, isError, refetch } = useTrips();
    const createMutation = useCreateTrip();
    const deleteMutation = useDeleteTrip();

    const handleDeleteConfirm = () => {
        if (!tripToDelete) return;
        deleteMutation.mutate(tripToDelete, {
            onSuccess: () => setTripToDelete(null),
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Мої маршрути</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Плануйте дати, бюджет та список країн для кожної подорожі.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => setIsCreateOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    Новий маршрут
                </button>
            </div>

            {isLoading && <LoadingState message="Завантаження маршрутів..." />}
            {isError && (
                <ErrorState
                    message="Не вдалося завантажити маршрути."
                    onRetry={() => refetch()}
                />
            )}

            {!isLoading && !isError && (!trips || trips.length === 0) && (
                <EmptyState
                    title="Маршрутів ще немає"
                    description="Створіть свій перший маршрут подорожі, щоб додавати туди обрані країни."
                />
            )}

            {!isLoading && !isError && trips && trips.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {trips.map((trip) => (
                        <div
                            key={trip.id}
                            className="flex flex-col p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <Link
                                    to={`/trips/${trip.id}`}
                                    className="text-lg font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                >
                                    {trip.title}
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setTripToDelete(trip.id)}
                                    aria-label="Видалити маршрут"
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>

                            {trip.description && (
                                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                                    {trip.description}
                                </p>
                            )}

                            <div className="mt-auto space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>
                    {trip.startDate} — {trip.endDate}
                  </span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <DollarSign className="w-3.5 h-3.5" />
                                    <span>Бюджет: ${trip.budget.toLocaleString('uk-UA')}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5" />
                                    <span>Зупинок: {trip.stops.length}</span>
                                </div>
                            </div>

                            <Link
                                to={`/trips/${trip.id}`}
                                className="block text-center py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-medium transition-colors"
                            >
                                Відкрити маршрут
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            <Modal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                title="Створити новий маршрут"
            >
                <TripForm
                    isPending={createMutation.isPending}
                    submitLabel="Створити"
                    onSubmit={(values) => {
                        createMutation.mutate(values, {
                            onSuccess: () => setIsCreateOpen(false),
                        });
                    }}
                />
            </Modal>

            <Modal
                isOpen={Boolean(tripToDelete)}
                onClose={() => setTripToDelete(null)}
                title="Видалити маршрут?"
            >
                <div className="space-y-4">
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Цю дію неможливо скасувати. Усі додані зупинки в цьому маршруті також будуть видалені.
                    </p>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setTripToDelete(null)}
                            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm cursor-pointer"
                        >
                            Скасувати
                        </button>
                        <button
                            type="button"
                            disabled={deleteMutation.isPending}
                            onClick={handleDeleteConfirm}
                            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-sm font-medium cursor-pointer"
                        >
                            {deleteMutation.isPending ? 'Видалення...' : 'Видалити'}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}