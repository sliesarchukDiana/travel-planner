import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SavedState {
    savedCodes: string[];
    toggleSaved: (code: string) => void;
    isSaved: (code: string) => boolean;
    clearSaved: () => void;
}

export const useSavedStore = create<SavedState>()(
    persist(
        (set, get) => ({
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
            isSaved: (code) => get().savedCodes.includes(code),
            clearSaved: () => set({ savedCodes: [] }),
        }),
        {
            name: 'travel-planner-saved',
        }
    )
);