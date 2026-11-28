import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, Calendar, DollarSign, Pencil, Trash2 } from 'lucide-react';
import { useRemoveTripStop, useTrip, useUpdateTrip } from '../hooks/useTrips';
import { TripForm } from '../components/TripForm';
import { Modal } from '../../../shared/components/Modal';
import {EmptyState, ErrorState, LoadingState,} from '../../../shared/components/AsyncStates';

export default function TripDetailPage() {
    const { tripId } = useParams<{ tripId: string }>();
    const [isEditOpen, setIsEditOpen] = useState(false);

    const { data: trip, isLoading, isError, refetch } = useTrip(tripId);
    const updateMutation = useUpdateTrip(tripId ?? '');
    const removeStopMutation = useRemoveTripStop(tripId ?? '');

    if (isLoading) return <LoadingState message="Завантаження маршруту..." />;
    if (isError || !trip) {
        return (
            <ErrorState
                message="Маршрут не знайдено або сталася помилка."
                onRetry={() => refetch()}
            />
        );
    }

    const totalDays = trip.stops.reduce((sum, s) => sum + s.days, 0);

    return (
        <div className="space-y-6">
            <Link
                to="/trips"
                className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
                <ArrowLeft className="w-4 h-4" />
                До всіх маршрутів
            </Link>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">{trip.title}</h1>
                        {trip.description && (
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                {trip.description}
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsEditOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium cursor-pointer"
                    >
                        <Pencil className="w-4 h-4" />
                        Редагувати
                    </button>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-indigo-500" />
              {trip.startDate} — {trip.endDate}
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <DollarSign className="w-4 h-4 text-emerald-500" />
            Бюджет: ${trip.budget.toLocaleString('uk-UA')}
          </span>
                    <span>Заплановано днів по зупинках: {totalDays}</span>
                </div>
            </div>

            <section className="space-y-3">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Зупинки маршруту ({trip.stops.length})</h2>
                    <Link
                        to="/"
                        className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                        + Додати країну з каталогу
                    </Link>
                </div>

                {trip.stops.length === 0 ? (
                    <EmptyState
                        title="Зупинок ще немає"
                        description="Відкрийте будь-яку країну в каталозі та натисніть «Додати в маршрут»."
                    />
                ) : (
                    <div className="space-y-3">
                        {trip.stops.map((stop, index) => (
                            <div
                                key={stop.id}
                                className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                            >
                                <div className="flex items-center gap-4">
                  <span className="w-7 h-7 flex items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                    {index + 1}
                  </span>
                                    <img
                                        src={stop.flagUrl}
                                        alt={stop.countryName}
                                        className="w-12 h-8 object-cover rounded-md border border-slate-200 dark:border-slate-700"
                                    />
                                    <div>
                                        <Link
                                            to={`/destinations/${stop.countryCode}`}
                                            className="font-semibold hover:text-indigo-600 dark:hover:text-indigo-400"
                                        >
                                            {stop.countryName}
                                        </Link>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Тривалість: {stop.days} дн.
                                            {stop.notes ? ` • ${stop.notes}` : ''}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeStopMutation.mutate(stop.id)}
                                    aria-label="Видалити зупинку"
                                    className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <Modal
                isOpen={isEditOpen}
                onClose={() => setIsEditOpen(false)}
                title="Редагувати маршрут"
            >
                <TripForm
                    defaultValues={{
                        title: trip.title,
                        startDate: trip.startDate,
                        endDate: trip.endDate,
                        budget: trip.budget,
                        description: trip.description,
                    }}
                    isPending={updateMutation.isPending}
                    submitLabel="Зберегти зміни"
                    onSubmit={(values) => {
                        updateMutation.mutate(values, {
                            onSuccess: () => setIsEditOpen(false),
                        });
                    }}
                />
            </Modal>
        </div>
    );
}