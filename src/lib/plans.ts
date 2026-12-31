import type { Day, PlacedStop, Plan, PlanDay, Trip } from './trips/types.ts';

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
