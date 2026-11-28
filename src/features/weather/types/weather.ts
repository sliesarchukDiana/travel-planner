export interface DailyForecast {
    date: string;
    maxTemp: number;
    minTemp: number;
    weatherCode: number;
}

export interface WeatherForecast {
    currentTemp: number;
    windSpeed: number;
    weatherCode: number;
    daily: DailyForecast[];
}

export function getWeatherLabel(code: number): string {
    if (code === 0) return 'Ясно';
    if (code <= 3) return 'Мінлива хмарність';
    if (code <= 48) return 'Туман';
    if (code <= 57) return 'Мряка';
    if (code <= 67) return 'Дощ';
    if (code <= 77) return 'Сніг';
    if (code <= 82) return 'Злива';
    if (code <= 99) return 'Гроза';
    return 'Невідомо';
}