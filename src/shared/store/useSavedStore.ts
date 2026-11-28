import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SavedState {
    savedCodes: string[];
    toggleSaved: (code: string) => void;
    clearSaved: () => void;
}

export const useSavedStore = create<SavedState>()(
    persist(
        (set) => ({
            savedCodes: [],
            toggleSaved: (code) =>
                set((state) => {
                    const exists = state.savedCodes.includes(code);
                    return {
                        savedCodes: exists
                            ? state.savedCodes.filter((c) => c !== code)
                            : [...state.savedCodes, code],
                    };
                }),
            clearSaved: () => set({ savedCodes: [] }),
        }),
        {
            name: 'travel-planner-saved',
        }
    )
);