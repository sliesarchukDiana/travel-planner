import type { Destination, RestCountryDto } from '../types/destination';

const BASE_URL = 'https://restcountries.com/v3.1';
const FIELDS =
    'cca3,name,capital,region,population,flags,latlng,borders,currencies,languages';

function mapDtoToDestination(dto: RestCountryDto): Destination {
    return {
        code: dto.cca3,
        name: dto.name.common,
        officialName: dto.name.official,
        capital: dto.capital?.[0] ?? 'Не вказано',
        region: dto.region,
        population: dto.population,
        flagUrl: dto.flags.svg || dto.flags.png,
        flagAlt: dto.flags.alt || `Прапор ${dto.name.common}`,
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

export const destinationRepository = {
    async getAll(): Promise<Destination[]> {
        const res = await fetch(`${BASE_URL}/all?fields=${FIELDS}`);
        if (!res.ok) {
            throw new Error(`Помилка завантаження напрямків (${res.status})`);
        }
        const data: RestCountryDto[] = await res.json();
        return data.map(mapDtoToDestination);
    },

    async getByCode(code: string): Promise<Destination> {
        const res = await fetch(`${BASE_URL}/alpha/${encodeURIComponent(code)}`);
        if (!res.ok) {
            throw new Error(`Напрямок "${code}" не знайдено (${res.status})`);
        }
        const data: RestCountryDto[] = await res.json();
        if (!data[0]) {
            throw new Error(`Напрямок "${code}" не знайдено`);
        }
        return mapDtoToDestination(data[0]);
    },

    async getByCodes(codes: string[]): Promise<Destination[]> {
        if (codes.length === 0) return [];
        const res = await fetch(
            `${BASE_URL}/alpha?codes=${codes.map(encodeURIComponent).join(',')}&fields=${FIELDS}`
        );
        if (!res.ok) {
            throw new Error(`Помилка завантаження сусідніх країн (${res.status})`);
        }
        const data: RestCountryDto[] = await res.json();
        return data.map(mapDtoToDestination);
    },
};