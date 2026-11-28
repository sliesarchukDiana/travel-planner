export interface Destination {
    code: string;
    name: string;
    officialName: string;
    capital: string;
    region: string;
    population: number;
    flagUrl: string;
    flagAlt: string;
    latlng: [number, number] | null;
    borders: string[];
    currencies: string[];
    languages: string[];
}

export interface RestCountryDto {
    cca3: string;
    name: {
        common: string;
        official: string;
    };
    capital?: string[];
    region: string;
    population: number;
    flags: {
        svg: string;
        png: string;
        alt?: string;
    };
    latlng?: [number, number];
    borders?: string[];
    currencies?: Record<string, { name: string; symbol?: string }>;
    languages?: Record<string, string>;
}