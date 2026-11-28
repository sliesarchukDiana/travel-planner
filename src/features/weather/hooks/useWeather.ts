import { useQuery } from '@tanstack/react-query';
import { weatherRepository } from '../api/weatherRepository';

export function useWeather(latlng: [number, number] | null | undefined) {
    const lat = latlng?.[0];
    const lng = latlng?.[1];

    return useQuery({
        queryKey: ['weather', lat, lng],
        queryFn: () => weatherRepository.getForecast(lat!, lng!),
        enabled: lat !== undefined && lng !== undefined,
        staleTime: 1000 * 60 * 15,
    });
}