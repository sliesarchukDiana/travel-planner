import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';
import { Loader2 } from 'lucide-react';
import { addStopFormSchema, type AddStopFormValues } from '../schemas/tripSchemas';
import { useAddTripStop, useTrips } from '../hooks/useTrips';
import type { Destination } from '../../destinations/types/destination';

interface AddStopFormProps {
    destination: Destination;
    onSuccess: () => void;
}

export function AddStopForm({ destination, onSuccess }: AddStopFormProps) {
    const { data: trips, isLoading } = useTrips();
    const addStopMutation = useAddTripStop();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AddStopFormValues>({
        resolver: zodResolver(addStopFormSchema),
        defaultValues: {
            tripId: '',
            days: 3,
            notes: '',
        },
    });

    const onSubmit = (values: AddStopFormValues) => {
        addStopMutation.mutate(
            {
                tripId: values.tripId,
                stop: {
                    countryCode: destination.code,
                    countryName: destination.name,
                    flagUrl: destination.flagUrl,
                    days: values.days,
                    notes: values.notes,
                },
            },
            { onSuccess }
        );
    };

    if (isLoading) {
        return <p className="text-sm text-slate-500">Завантаження маршрутів...</p>;
    }

    if (!trips || trips.length === 0) {
        return (
            <div className="space-y-3 text-sm">
                <p className="text-slate-600 dark:text-slate-300">
                    У вас ще немає жодного маршруту. Створіть перший маршрут, щоб додавати туди країни.
                </p>
                <Link
                    to="/trips"
                    className="inline-block px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700"
                >
                    Перейти до маршрутів
                </Link>
            </div>
        );
    }

    const inputClass =
        'w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
                <label className="block text-sm font-medium mb-1">Оберіть маршрут</label>
                <select className={inputClass} {...register('tripId')}>
                    <option value="">— Оберіть зі списку —</option>
                    {trips.map((trip) => (
                        <option key={trip.id} value={trip.id}>
                            {trip.title} ({trip.startDate})
                        </option>
                    ))}
                </select>
                {errors.tripId && (
                    <p className="mt-1 text-xs text-rose-500">{errors.tripId.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Кількість днів</label>
                <input
                    type="number"
                    min={1}
                    max={90}
                    className={inputClass}
                    {...register('days', { valueAsNumber: true })}
                />
                {errors.days && (
                    <p className="mt-1 text-xs text-rose-500">{errors.days.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Нотатки / план активностей</label>
                <textarea
                    rows={3}
                    placeholder="Що плануєте відвідати..."
                    className={inputClass}
                    {...register('notes')}
                />
                {errors.notes && (
                    <p className="mt-1 text-xs text-rose-500">{errors.notes.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={addStopMutation.isPending}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
            >
                {addStopMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                Додати {destination.name} до маршруту
            </button>
        </form>
    );
}