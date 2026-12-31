import type { Day, PlacedStop, Plan, PlanDay, Trip } from './types.ts';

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

/** Every plan for the trip, shortest first. */
export function plansFor(trip: Trip): Plan[] {
	const stops = new Map(trip.days.flatMap((day) => day.stops).map((stop) => [stop.id, stop]));

	const toDay = (entry: number | PlanDay): Day => {
		if (typeof entry === 'number') {
			const day = trip.days[entry - 1];
			if (!day) throw new Error(`${trip.slug}: a plan uses missing day ${entry}`);
			return day;
		}
		return {
			...entry,
			stops: entry.stops.map(({ id, ...changes }) => {
				const stop = stops.get(id);
				if (!stop) throw new Error(`${trip.slug}: a plan uses unknown stop "${id}"`);
				return { ...stop, ...changes };
			})
		};
	};

	const plans = (trip.plans ?? []).map((entry): Plan => {
		const plan = Array.isArray(entry) ? { days: entry } : entry;
		return { ...plan, days: plan.days.map(toDay) };
	});

	if (!plans.some(({ days }) => days.length === trip.days.length)) plans.push({ days: trip.days });
	return plans.sort((a, b) => a.days.length - b.days.length);
}

export function placedStops(days: Day[]): PlacedStop[] {
	return days.flatMap((day, d) =>
		day.stops.map((stop, s) => ({ ...stop, day: d + 1, position: s + 1, color: day.color }))
	);
}
