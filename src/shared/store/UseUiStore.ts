import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';
export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
    id: string;
    message: string;
    type: ToastType;
}

interface UiState {
    theme: Theme;
    toasts: Toast[];
    toggleTheme: () => void;
    addToast: (message: string, type?: ToastType) => void;
    removeToast: (id: string) => void;
}

export const useUiStore = create<UiState>()(
    persist(
        (set) => ({
            theme: 'light',
            toasts: [],
            toggleTheme: () =>
                set((state) => ({
                    theme: state.theme === 'light' ? 'dark' : 'light',
                })),
            addToast: (message, type = 'info') => {
                const id = crypto.randomUUID();
                set((state) => ({
                    toasts: [...state.toasts, { id, message, type }],
                }));
                setTimeout(() => {
                    set((state) => ({
                        toasts: state.toasts.filter((t) => t.id !== id),
                    }));
                }, 3500);
            },
            removeToast: (id) =>
                set((state) => ({
                    toasts: state.toasts.filter((t) => t.id !== id),
                })),
        }),
        {
            name: 'travel-planner-ui',
            partialize: (state) => ({ theme: state.theme }),
        }
    )
);