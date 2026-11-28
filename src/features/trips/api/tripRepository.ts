import type {
    AddTripStopInput,
    CreateTripInput,
    Trip,
    TripStop,
    UpdateTripInput,
} from '../types/trip';

const STORAGE_KEY = 'travel-planner-trips';
const NETWORK_DELAY_MS = 250;

const delay = (ms = NETWORK_DELAY_MS) =>
    new Promise((resolve) => setTimeout(resolve, ms));

function readTrips(): Trip[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
        return JSON.parse(raw) as Trip[];
    } catch {
        return [];
    }
}

function writeTrips(trips: Trip[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
}

export const tripRepository = {
    async getAll(): Promise<Trip[]> {
        await delay();
        return readTrips().sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    },

    async getById(id: string): Promise<Trip> {
        await delay();
        const trip = readTrips().find((t) => t.id === id);
        if (!trip) {
            throw new Error(`Маршрут не знайдено`);
        }
        return trip;
    },

    async create(input: CreateTripInput): Promise<Trip> {
        await delay();
        const trips = readTrips();
        const newTrip: Trip = {
            ...input,
            id: crypto.randomUUID(),
            stops: [],
            createdAt: new Date().toISOString(),
        };
        writeTrips([newTrip, ...trips]);
        return newTrip;
    },

    async update(id: string, input: UpdateTripInput): Promise<Trip> {
        await delay();
        const trips = readTrips();
        const index = trips.findIndex((t) => t.id === id);
        if (index === -1) {
            throw new Error('Маршрут не знайдено');
        }
        const updated: Trip = { ...trips[index], ...input };
        trips[index] = updated;
        writeTrips(trips);
        return updated;
    },

    async remove(id: string): Promise<void> {
        await delay();
        const trips = readTrips();
        const filtered = trips.filter((t) => t.id !== id);
        writeTrips(filtered);
    },

    async addStop(tripId: string, input: AddTripStopInput): Promise<TripStop> {
        await delay();
        const trips = readTrips();
        const index = trips.findIndex((t) => t.id === tripId);
        if (index === -1) {
            throw new Error('Маршрут не знайдено');
        }
        const newStop: TripStop = {
            ...input,
            id: crypto.randomUUID(),
        };
        trips[index] = {
            ...trips[index],
            stops: [...trips[index].stops, newStop],
        };
        writeTrips(trips);
        return newStop;
    },

    async removeStop(tripId: string, stopId: string): Promise<void> {
        await delay();
        const trips = readTrips();
        const index = trips.findIndex((t) => t.id === tripId);
        if (index === -1) {
            throw new Error('Маршрут не знайдено');
        }
        trips[index] = {
            ...trips[index],
            stops: trips[index].stops.filter((s) => s.id !== stopId),
        };
        writeTrips(trips);
    },
};