export interface TripStop {
    id: string;
    countryCode: string;
    countryName: string;
    flagUrl: string;
    days: number;
    notes: string;
}

export interface Trip {
    id: string;
    title: string;
    startDate: string;
    endDate: string;
    budget: number;
    description: string;
    stops: TripStop[];
    createdAt: string;
}

export type CreateTripInput = Omit<Trip, 'id' | 'stops' | 'createdAt'>;
export type UpdateTripInput = Partial<CreateTripInput>;
export type AddTripStopInput = Omit<TripStop, 'id'>;