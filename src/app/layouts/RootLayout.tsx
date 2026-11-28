import { useEffect } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { Bookmark, Compass, Moon, Sun } from 'lucide-react';
import { useSavedStore } from '../../shared/store/useSavedStore';
import { ToastContainer } from '../../shared/components/ToastContainer';
import {useUiStore} from "../../shared/store/useUiStore.ts";

export function RootLayout() {
    const theme = useUiStore((s) => s.theme);
    const toggleTheme = useUiStore((s) => s.toggleTheme);
    const savedCount = useSavedStore((s) => s.savedCodes.length);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
            isActive
                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`;

    return (
        <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 font-bold text-lg tracking-tight text-indigo-600 dark:text-indigo-400"
                    >
                        <Compass className="w-6 h-6" />
                        <span>TravelPlanner</span>
                    </Link>

                    <nav className="flex items-center gap-1 sm:gap-2">
                        <NavLink to="/" end className={navLinkClass}>
                            Каталог
                        </NavLink>
                        <NavLink to="/trips" className={navLinkClass}>
                            Маршрути
                        </NavLink>
                        <NavLink to="/saved" className={navLinkClass}>
                            <Bookmark className="w-4 h-4 hidden sm:block" />
                            Збережене
                            {savedCount > 0 && (
                                <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-semibold rounded-full bg-indigo-600 text-white">
                  {savedCount}
                </span>
                            )}
                        </NavLink>

                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label="Перемкнути тему"
                            className="ml-1 p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            {theme === 'dark' ? (
                                <Sun className="w-5 h-5" />
                            ) : (
                                <Moon className="w-5 h-5" />
                            )}
                        </button>
                    </nav>
                </div>
            </header>

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <Outlet />
            </main>
            <ToastContainer />
        </div>
    );
}