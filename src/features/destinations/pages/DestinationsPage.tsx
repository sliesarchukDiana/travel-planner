import { useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useDestinations } from '../hooks/useDestinations';
import { DestinationCard } from '../components/DestinationCard';
import {EmptyState, ErrorState, LoadingState} from '../../../shared/components/AsyncStates';

const REGIONS = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];
const PAGE_SIZE = 12;

export default function DestinationsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { data: destinations, isLoading, isError, refetch } = useDestinations();

    const q = searchParams.get('q') ?? '';
    const region = searchParams.get('region') ?? 'All';
    const sort = searchParams.get('sort') ?? 'name-asc';
    const page = Math.max(1, Number(searchParams.get('page')) || 1);

    const updateParams = (updates: Record<string, string | null>) => {
        const next = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, value]) => {
            if (!value || value === 'All') {
                next.delete(key);
            } else {
                next.set(key, value);
            }
        });
        if (!('page' in updates)) {
            next.delete('page');
        }
        setSearchParams(next, { replace: true });
    };

    const filtered = useMemo(() => {
        if (!destinations) return [];
        const query = q.trim().toLowerCase();

        return destinations
            .filter((d) => {
                const matchesRegion = region === 'All' || d.region === region;
                const matchesQuery =
                    !query ||
                    d.name.toLowerCase().includes(query) ||
                    d.capital.toLowerCase().includes(query);
                return matchesRegion && matchesQuery;
            })
            .sort((a, b) => {
                switch (sort) {
                    case 'name-desc':
                        return b.name.localeCompare(a.name);
                    case 'pop-desc':
                        return b.population - a.population;
                    case 'pop-asc':
                        return a.population - b.population;
                    default:
                        return a.name.localeCompare(b.name);
                }
            });
    }, [destinations, q, region, sort]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice(
        (safePage - 1) * PAGE_SIZE,
        safePage * PAGE_SIZE
    );

    return (
        <div className="space-y-6">
            <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight">Каталог напрямків</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    Обирайте країни для майбутніх подорожей, перевіряйте погоду та додавайте їх до маршрутів.
                </p>
            </div>

            {/* Панель пошуку, фільтрації та сортування */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="relative md:col-span-5">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        value={q}
                        onChange={(e) => updateParams({ q: e.target.value || null })}
                        placeholder="Пошук за країною або столицею..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <select
                    aria-label="Фільтр за регіоном"
                    value={region}
                    onChange={(e) => updateParams({ region: e.target.value })}
                    className="md:col-span-3 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    {REGIONS.map((r) => (
                        <option key={r} value={r}>
                            {r === 'All' ? 'Усі регіони' : r}
                        </option>
                    ))}
                </select>

                <select
                    aria-label="Сортування"
                    value={sort}
                    onChange={(e) => updateParams({ sort: e.target.value })}
                    className="md:col-span-4 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <option value="name-asc">Назва (А → Я)</option>
                    <option value="name-desc">Назва (Я → А)</option>
                    <option value="pop-desc">Населення (за спаданням)</option>
                    <option value="pop-asc">Населення (за зростанням)</option>
                </select>
            </div>

            {isLoading && <LoadingState message="Завантаження країн..." />}

            {isError && (
                <ErrorState
                    message="Не вдалося завантажити список напрямків."
                    onRetry={() => refetch()}
                />
            )}

            {!isLoading && !isError && paginated.length === 0 && <EmptyState />}

            {!isLoading && !isError && paginated.length > 0 && (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {paginated.map((destination) => (
                            <DestinationCard key={destination.code} destination={destination} />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-3 pt-4">
                            <button
                                type="button"
                                disabled={safePage <= 1}
                                onClick={() => updateParams({ page: String(safePage - 1) })}
                                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="w-4 h-4" />
                                Назад
                            </button>
                            <span className="text-sm text-slate-600 dark:text-slate-400">
                Сторінка {safePage} з {totalPages}
              </span>
                            <button
                                type="button"
                                disabled={safePage >= totalPages}
                                onClick={() => updateParams({ page: String(safePage + 1) })}
                                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed"
                            >
                                Далі
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}