import type { WeatherForecast } from '../types/weather';

interface OpenMeteoDto {
    current: {
        temperature_2m: number;
        wind_speed_10m: number;
        weather_code: number;
    };
    daily: {
        time: string[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        weather_code: number[];
    };
}

export const weatherRepository = {
    async getForecast(lat: number, lng: number): Promise<WeatherForecast> {
        const params = new URLSearchParams({
            latitude: String(lat),
            longitude: String(lng),
            current: 'temperature_2m,wind_speed_10m,weather_code',
            daily: 'weather_code,temperature_2m_max,temperature_2m_min',
            timezone: 'auto',
            forecast_days: '5',
        });

        const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
        if (!res.ok) {
            throw new Error(`Помилка завантаження погоди (${res.status})`);
        }
        const dto: OpenMeteoDto = await res.json();

        return {
            currentTemp: Math.round(dto.current.temperature_2m),
            windSpeed: Math.round(dto.current.wind_speed_10m),
            weatherCode: dto.current.weather_code,
            daily: dto.daily.time.map((date, idx) => ({
                date,
                maxTemp: Math.round(dto.daily.temperature_2m_max[idx]),
                minTemp: Math.round(dto.daily.temperature_2m_min[idx]),
                weatherCode: dto.daily.weather_code[idx],
            })),
        };
    },
};