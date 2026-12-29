import type { PlacedStop, Trip } from './types.ts';

// Every file in this folder that default-exports a Trip is picked up here.
// Files starting with an underscore are ignored.
const modules = import.meta.glob<Trip>(['./*.ts', '!./index.ts', '!./types.ts', '!./_*.ts'], {
	eager: true,
	import: 'default'
});

export const trips: Trip[] = Object.values(modules).sort((a, b) => a.name.localeCompare(b.name));

export function getTrip(slug: string): Trip | undefined {
	return trips.find((trip) => trip.slug === slug);
}

export function placedStops(trip: Trip): PlacedStop[] {
	return trip.days.flatMap((day, d) =>
		day.stops.map((stop, s) => ({ ...stop, day: d + 1, position: s + 1, color: day.color }))
	);
}
