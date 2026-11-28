import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { tripFormSchema, type TripFormValues } from '../schemas/tripSchemas';

interface TripFormProps {
    defaultValues?: Partial<TripFormValues>;
    onSubmit: (values: TripFormValues) => void;
    isPending?: boolean;
    submitLabel?: string;
}

export function TripForm({
                             defaultValues,
                             onSubmit,
                             isPending = false,
                             submitLabel = 'Зберегти маршрут',
                         }: TripFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<TripFormValues>({
        resolver: zodResolver(tripFormSchema),
        defaultValues: {
            title: '',
            startDate: '',
            endDate: '',
            budget: 1000,
            description: '',
            ...defaultValues,
        },
    });

    const inputClass =
        'w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
                <label className="block text-sm font-medium mb-1">Назва маршруту</label>
                <input
                    type="text"
                    placeholder="Наприклад: Осіння Європа"
                    className={inputClass}
                    {...register('title')}
                />
                {errors.title && (
                    <p className="mt-1 text-xs text-rose-500">{errors.title.message}</p>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm font-medium mb-1">Дата початку</label>
                    <input type="date" className={inputClass} {...register('startDate')} />
                    {errors.startDate && (
                        <p className="mt-1 text-xs text-rose-500">{errors.startDate.message}</p>
                    )}
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Дата завершення</label>
                    <input type="date" className={inputClass} {...register('endDate')} />
                    {errors.endDate && (
                        <p className="mt-1 text-xs text-rose-500">{errors.endDate.message}</p>
                    )}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Бюджет (USD)</label>
                <input
                    type="number"
                    min={1}
                    className={inputClass}
                    {...register('budget', { valueAsNumber: true })}
                />
                {errors.budget && (
                    <p className="mt-1 text-xs text-rose-500">{errors.budget.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Опис (необов'язково)</label>
                <textarea
                    rows={3}
                    placeholder="Короткі нотатки щодо поїздки..."
                    className={inputClass}
                    {...register('description')}
                />
                {errors.description && (
                    <p className="mt-1 text-xs text-rose-500">{errors.description.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
            >
                {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                {submitLabel}
            </button>
        </form>
    );
}