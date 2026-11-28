import { useQuery } from '@tanstack/react-query';
import { destinationRepository } from '../api/destinationRepository';

const COUNTRIES_STALE_TIME = 1000 * 60 * 30;

export const destinationKeys = {
    all: ['destinations'] as const,
    detail: (code: string) => ['destinations', code] as const,
    borders: (codes: string[]) => ['destinations', 'borders', codes.join(',')] as const,
};

export function useDestinations() {
    return useQuery({
        queryKey: destinationKeys.all,
        queryFn: destinationRepository.getAll,
        staleTime: COUNTRIES_STALE_TIME
    });
}

export function useDestination(code: string | undefined) {
    return useQuery({
        queryKey: destinationKeys.detail(code ?? ''),
        queryFn: () => destinationRepository.getByCode(code!),
        enabled: Boolean(code),
        staleTime: COUNTRIES_STALE_TIME
    });
}

export function useBorderDestinations(codes: string[]) {
    return useQuery({
        queryKey: destinationKeys.borders(codes),
        queryFn: () => destinationRepository.getByCodes(codes),
        enabled: codes.length > 0,
        staleTime: COUNTRIES_STALE_TIME
    });
}