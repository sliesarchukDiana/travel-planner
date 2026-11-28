import { useQuery } from '@tanstack/react-query';
import { destinationRepository } from '../api/destinationRepository';

export const destinationKeys = {
    all: ['destinations'] as const,
    detail: (code: string) => ['destinations', code] as const,
    borders: (codes: string[]) => ['destinations', 'borders', codes.join(',')] as const,
};

export function useDestinations() {
    return useQuery({
        queryKey: destinationKeys.all,
        queryFn: destinationRepository.getAll,
    });
}

export function useDestination(code: string | undefined) {
    return useQuery({
        queryKey: destinationKeys.detail(code ?? ''),
        queryFn: () => destinationRepository.getByCode(code!),
        enabled: Boolean(code),
    });
}

export function useBorderDestinations(codes: string[]) {
    return useQuery({
        queryKey: destinationKeys.borders(codes),
        queryFn: () => destinationRepository.getByCodes(codes),
        enabled: codes.length > 0,
    });
}