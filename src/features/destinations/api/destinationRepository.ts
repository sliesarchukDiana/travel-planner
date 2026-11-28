import type { Destination } from '../types/destination';

const COUNTRIES_URL = 'https://cdn.jsdelivr.net/npm/world-countries@5/countries.json';

let countriesPromise: Promise<Destination[]> | null = null;

interface WorldCountryDto {
    cca2: string;
    cca3: string;
    name: { common: string; official: string; };
    capital?: string[];
    region: string;
    area?: number;
    latlng?: [number, number];
    borders?: string[];
    currencies?: Record<string, { name: string; symbol?: string }>;
    languages?: Record<string, string>;
}

function mapDtoToDestination(dto: WorldCountryDto): Destination {
    const code2 = dto.cca2.toLowerCase();
    return {
        code: dto.cca3,
        name: dto.name.common,
        officialName: dto.name.official,
        capital: dto.capital?.[0] ?? 'Не вказано',
        region: dto.region,
        area: Math.round(dto.area ?? 0),
        flagUrl: `https://flagcdn.com/${code2}.svg`,
        flagAlt: `Прапор ${dto.name.common}`,
        latlng: dto.latlng?.length === 2 ? dto.latlng : null,
        borders: dto.borders ?? [],
        currencies: dto.currencies
            ? Object.values(dto.currencies).map((c) =>
                c.symbol ? `${c.name} (${c.symbol})` : c.name
            )
            : [],
        languages: dto.languages ? Object.values(dto.languages) : [],
    };
}

async function fetchAllCountries(): Promise<Destination[]> {
    if (!countriesPromise) {
        countriesPromise = fetch(COUNTRIES_URL)
            .then(async (res) => {
                if (!res.ok) {
                    throw new Error(`Помилка завантаження напрямків (${res.status})`);
                }
                const data: WorldCountryDto[] = await res.json();
                return data.map(mapDtoToDestination);
            })
            .catch((err) => {
                countriesPromise = null;
                throw err;
            });
    }
    return countriesPromise;
}

export const destinationRepository = {
    async getAll(): Promise<Destination[]> {
        return fetchAllCountries();
    },

    async getByCode(code: string): Promise<Destination> {
        const all = await fetchAllCountries();
        const found = all.find(
            (c) => c.code.toLowerCase() === code.toLowerCase()
        );
        if (!found) {
            throw new Error(`Напрямок "${code}" не знайдено`);
        }
        return found;
    },

    async getByCodes(codes: string[]): Promise<Destination[]> {
        if (codes.length === 0) return [];
        const all = await fetchAllCountries();
        const codeSet = new Set(codes.map((c) => c.toUpperCase()));
        return all.filter((c) => codeSet.has(c.code.toUpperCase()));
    },
};