import type { Day, PlacedStop, Trip } from './types.ts';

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

/** Every plan for the trip, shortest first. The last one is the full trip. */
export function plansFor(trip: Trip): Day[][] {
	const stops = new Map(trip.days.flatMap((day) => day.stops).map((stop) => [stop.id, stop]));

	const shorter = (trip.shorterPlans ?? []).map((plan) =>
		plan.map((entry): Day => {
			if (typeof entry === 'number') {
				const day = trip.days[entry - 1];
				if (!day) throw new Error(`${trip.slug}: a shorter plan uses missing day ${entry}`);
				return day;
			}
			return {
				...entry,
				stops: entry.stops.map(({ id, time }) => {
					const stop = stops.get(id);
					if (!stop) throw new Error(`${trip.slug}: a shorter plan uses unknown stop "${id}"`);
					return { ...stop, time };
				})
			};
		})
	);

	return [...shorter.sort((a, b) => a.length - b.length), trip.days];
}

export function placedStops(days: Day[]): PlacedStop[] {
	return days.flatMap((day, d) =>
		day.stops.map((stop, s) => ({ ...stop, day: d + 1, position: s + 1, color: day.color }))
	);
}
