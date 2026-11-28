import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { tripRepository } from '../api/tripRepository';
import type {
    AddTripStopInput,
    CreateTripInput,
    Trip,
    UpdateTripInput,
} from '../types/trip';
import { useUiStore } from '../../../shared/store/useUiStore.ts';

export const tripKeys = {
    all: ['trips'] as const,
    detail: (id: string) => ['trips', id] as const,
};

export function useTrips() {
    return useQuery({
        queryKey: tripKeys.all,
        queryFn: tripRepository.getAll,
    });
}

export function useTrip(id: string | undefined) {
    return useQuery({
        queryKey: tripKeys.detail(id ?? ''),
        queryFn: () => tripRepository.getById(id!),
        enabled: Boolean(id),
    });
}

export function useCreateTrip() {
    const queryClient = useQueryClient();
    const addToast = useUiStore((s) => s.addToast);

    return useMutation({
        mutationFn: (input: CreateTripInput) => tripRepository.create(input),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: tripKeys.all });
            addToast('Маршрут створено', 'success');
        },
        onError: (err: Error) => {
            addToast(err.message || 'Не вдалося створити маршрут', 'error');
        },
    });
}

export function useUpdateTrip(id: string) {
    const queryClient = useQueryClient();
    const addToast = useUiStore((s) => s.addToast);

    return useMutation({
        mutationFn: (input: UpdateTripInput) => tripRepository.update(id, input),
        onSuccess: (updated) => {
            queryClient.setQueryData(tripKeys.detail(id), updated);
            queryClient.invalidateQueries({ queryKey: tripKeys.all });
            addToast('Маршрут оновлено', 'success');
        },
        onError: (err: Error) => {
            addToast(err.message || 'Не вдалося оновити маршрут', 'error');
        },
    });
}

export function useDeleteTrip() {
    const queryClient = useQueryClient();
    const addToast = useUiStore((s) => s.addToast);

    return useMutation({
        mutationFn: (id: string) => tripRepository.remove(id),
        onSuccess: (_, id) => {
            queryClient.removeQueries({ queryKey: tripKeys.detail(id) });
            queryClient.invalidateQueries({ queryKey: tripKeys.all });
            addToast('Маршрут видалено', 'info');
        },
        onError: (err: Error) => {
            addToast(err.message || 'Не вдалося видалити маршрут', 'error');
        },
    });
}

export function useAddTripStop() {
    const queryClient = useQueryClient();
    const addToast = useUiStore((s) => s.addToast);

    return useMutation({
        mutationFn: ({tripId, stop,}: {
            tripId: string;
            stop: AddTripStopInput;
        }) => tripRepository.addStop(tripId, stop),
        onSuccess: (_, { tripId }) => {
            queryClient.invalidateQueries({ queryKey: tripKeys.detail(tripId) });
            queryClient.invalidateQueries({ queryKey: tripKeys.all });
            addToast('Напрямок додано до маршруту', 'success');
        },
        onError: (err: Error) => {
            addToast(err.message || 'Не вдалося додати зупинку', 'error');
        },
    });
}

export function useRemoveTripStop(tripId: string) {
    const queryClient = useQueryClient();
    const addToast = useUiStore((s) => s.addToast);

    return useMutation({
        mutationFn: (stopId: string) => tripRepository.removeStop(tripId, stopId),
        onMutate: async (stopId) => {
            await queryClient.cancelQueries({ queryKey: tripKeys.detail(tripId) });
            const previousTrip = queryClient.getQueryData<Trip>(tripKeys.detail(tripId));

            if (previousTrip) {
                queryClient.setQueryData<Trip>(tripKeys.detail(tripId), {
                    ...previousTrip,
                    stops: previousTrip.stops.filter((s) => s.id !== stopId),
                });
            }
            return { previousTrip };
        },
        onError: (err: Error, _, context) => {
            if (context?.previousTrip) {
                queryClient.setQueryData(tripKeys.detail(tripId), context.previousTrip);
            }
            addToast(err.message || 'Помилка видалення зупинки', 'error');
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: tripKeys.detail(tripId) });
            queryClient.invalidateQueries({ queryKey: tripKeys.all });
        },
        onSuccess: () => {
            addToast('Зупинку видалено з маршруту', 'info');
        },
    });
}