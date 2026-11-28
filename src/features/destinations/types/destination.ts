export interface Destination {
    code: string;
    name: string;
    officialName: string;
    capital: string;
    region: string;
    area: number;
    flagUrl: string;
    flagAlt: string;
    latlng: [number, number] | null;
    borders: string[];
    currencies: string[];
    languages: string[];
}