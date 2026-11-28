import { CloudSun, Wind } from 'lucide-react';
import { useWeather } from '../hooks/useWeather';
import { getWeatherLabel } from '../types/weather';
import { ErrorState, LoadingState } from '../../../shared/components/AsyncStates';

interface WeatherWidgetProps {
    latlng: [number, number] | null;
}

export function WeatherWidget({ latlng }: WeatherWidgetProps) {
    const { data, isLoading, isError, refetch } = useWeather(latlng);

    if (!latlng) {
        return (
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Координати для прогнозу погоди відсутні.
            </p>
        );
    }

    if (isLoading) return <LoadingState message="Завантаження прогнозу погоди..." />;
    if (isError || !data) {
        return (
            <ErrorState
                message="Не вдалося отримати прогноз погоди."
                onRetry={() => refetch()}
            />
        );
    }

    return (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                        <CloudSun className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold">{data.currentTemp}°C</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {getWeatherLabel(data.weatherCode)}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                    <Wind className="w-4 h-4" />
                    <span>Вітер: {data.windSpeed} км/год</span>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {data.daily.map((day) => (
                    <div
                        key={day.date}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-center space-y-1"
                    >
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {new Date(day.date).toLocaleDateString('uk-UA', {
                                weekday: 'short',
                                day: 'numeric',
                            })}
                        </p>
                        <p className="text-sm font-semibold">
                            {day.maxTemp}° / {day.minTemp}°
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {getWeatherLabel(day.weatherCode)}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}