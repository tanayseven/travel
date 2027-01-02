// Works out the times, distances and warnings for a plan of the reader's own.
import { minutesOf, timeOf, lengthOf } from './time.ts';
import type { Day, Plan, Rules, Stop, Trip } from './trips/types.ts';

/** Relaxed keeps the full visits. Packed has short ones, and more of them. */
export type Pace = 'relaxed' | 'packed';

/** Stop ids in visiting order, one list for each day. */
export type Choice = string[][];

export interface Report {
	/** When the last visit ends, and when you are back at the base. */
	end: number;
	back: number;
	rideKm: number;
	walkKm: number;
	warnings: string[];
}

export interface Scheduled {
	days: Day[];
	reports: Report[];
}

const PACES = {
	relaxed: { breakfast: 30, lunch: 45 },
	packed: { breakfast: 20, lunch: 30 }
};
/** Shorter hops than this are walked, even with a vehicle. In km. */
const HOP = 0.35;
/** Getting in, out and parked. */
const STOPPING = 2;
/** Waiting for a ferry and crossing. */
const CROSSING = 20;
/** The longest walk from a place without a road to the next stop, when a vehicle is waiting. In km. */
const LONG_WALK = 2;
/** More than this in a day is too much for most people. In km. */
const TIRING = 16;
/** The same for riding a bicycle. */
const TIRING_RIDE = 30;
/** Lunch starts between these times. */
const LUNCH = [12 * 60, 14 * 60];
/** How strongly new stops prefer a day that ends early, per minute. */
const BALANCE = 0.2;

interface Leg {
	minutes: number;
	walkKm: number;
	rideKm: number;
	/** Where the vehicle is afterwards: the stop that it is parked for. */
	parked: string;
	text: string[];
	/** Minutes from the start of the leg to boarding the ferry. */
	boards?: number;
}

const join = (a: Leg, b: Leg): Leg => ({
	minutes: a.minutes + b.minutes,
	walkKm: a.walkKm + b.walkKm,
	rideKm: a.rideKm + b.rideKm,
	parked: b.parked,
	text: [...a.text, ...b.text],
	boards: a.boards ?? (b.boards === undefined ? undefined : a.minutes + b.boards)
});

/** The rules for one trip and transport, with the ways to get from one place to another. */
class Router {
	rules: Rules;
	transport: string;
	index: Map<string, number>;

	constructor(rules: Rules, transport: string) {
		this.rules = rules;
		this.transport = transport;
		this.index = new Map(rules.routes.places.map((place, i) => [place, i]));
	}

	km(kind: 'walk' | 'road', from: string, to: string) {
		if (from === to) return 0;
		return this.rules.routes[kind][this.index.get(from)!]?.[this.index.get(to)!] ?? Infinity;
	}

	across(place: string) {
		return this.rules.stops[place]?.across ?? this.rules.ferries.some(({ far }) => far === place);
	}

	walk(from: string, to: string, parked: string): Leg {
		const km = this.km('walk', from, to);
		const minutes = (km / this.rules.speeds.foot) * 60;
		const text = km < 0.1 ? [] : [`${km.toFixed(1)} km on foot, ${Math.ceil(minutes)} min`];
		return { minutes, walkKm: km, rideKm: 0, parked, text };
	}

	/** Between a stop and the place where vehicles stop for it. */
	approach(stop: string, parked: string, leaving: boolean): Leg {
		const { from, shuttle } = this.rules.stops[stop] ?? {};
		if (shuttle) {
			const text = leaving ? [] : [`the shuttle, ${shuttle} min`];
			return { minutes: shuttle, walkKm: 0, rideKm: 0, parked, text };
		}
		return from ? this.walk(from, stop, parked) : this.walk(stop, stop, parked);
	}

	ride(from: string, to: string, parked: string): Leg {
		let start: Leg;
		// An auto comes to the nearest road. A bicycle or scooter is where you left it.
		const pickup = this.transport === 'auto' ? from : parked;
		if (this.roadPlace(pickup) === this.roadPlace(from)) start = this.approach(from, parked, true);
		else start = join(this.walk(from, pickup, parked), this.approach(pickup, parked, true));

		const km = this.km('road', pickup, to);
		const minutes = km && (km / this.rules.speeds[this.transport]) * 60 + STOPPING;
		const text = km < 0.05 ? [] : [`${km.toFixed(1)} km by ${this.transport}, ${Math.ceil(minutes)} min`];
		if (pickup !== parked && this.km('road', parked, pickup) > 1) {
			text.unshift(`arrange for the ${this.transport} to meet you here`);
		}
		const road: Leg = { minutes, walkKm: 0, rideKm: km, parked: to, text };
		return join(join(start, road), this.approach(to, to, false));
	}

	roadPlace(place: string) {
		return this.rules.stops[place]?.from ?? place;
	}

	ferry(from: string, to: string): Leg {
		const legs = this.rules.ferries.map(({ near, far, name }) => {
			const [board, land] = this.across(from) ? [far, near] : [near, far];
			const first = this.walk(from, board, land);
			const boat = { minutes: CROSSING, walkKm: 0, rideKm: 0, parked: land, text: [name], boards: 0 };
			const rest =
				this.transport === 'foot' || !this.across(to)
					? this.walk(land, to, land)
					: this.ride(land, to, land);
			return join(join(first, boat), rest);
		});
		return legs.reduce((a, b) => (b.minutes < a.minutes ? b : a));
	}

	/** `hireAcross`: the day is spent across the river, so the vehicle is hired there. */
	go(from: string, to: string, parked: string, hireAcross: boolean): Leg {
		if (this.across(from) !== this.across(to) && (this.transport === 'foot' || hireAcross)) {
			if (this.transport === 'foot' || !this.across(from)) return this.ferry(from, to);
			// Take the vehicle back to the ferry that it was hired at.
			const { far } = this.rules.ferries[0];
			return join(this.ride(from, far, parked), this.ferry(far, to));
		}
		const walk = this.walk(from, to, parked);
		if (this.transport === 'foot' || walk.walkKm <= HOP) return walk;
		const ride = this.ride(from, to, parked);
		// Neither place has a road: walking on may beat going back to the vehicle.
		const onFoot = this.rules.stops[from]?.from || this.rules.stops[to]?.from;
		return onFoot && walk.walkKm <= LONG_WALK && walk.minutes <= ride.minutes ? walk : ride;
	}
}

const roundUp = (minutes: number) => Math.ceil(minutes / 5) * 5;

interface Result {
	day: Day;
	report: Report;
	/** The positions that could have lunch before them. */
	hungry: number[];
}

/** Tries lunch at each point around midday, and keeps the day that works out best. */
function scheduleDay(router: Router, stops: Stop[], day: Day, pace: Pace): Result {
	const score = ({ report }: Result) => report.back + report.warnings.length * 1000;
	const without = timeDay(router, stops, day, pace);
	const options = without.hungry.map((position) => timeDay(router, stops, day, pace, position));
	return options.length ? options.reduce((a, b) => (score(b) < score(a) ? b : a)) : without;
}

function timeDay(router: Router, stops: Stop[], day: Day, pace: Pace, lunchBefore?: number): Result {
	const { rules, transport } = router;
	const meals = PACES[pace];
	const facts = (id: string) => rules.stops[id];
	const crossed = stops.filter(({ id }) => facts(id).across).length;
	const hireAcross = crossed === stops.length;
	const warnings: string[] = [];
	const placed: Stop[] = [];

	let place = rules.base;
	let parked = rules.base;
	let clock = 7 * 60;
	let hadBreakfast = false;
	const hungry: number[] = [];
	let rideKm = 0;
	let walkKm = 0;
	let firstRide = 0;
	let lastRide = 0;
	let lateFerry = false;

	/** Travels, waiting for the first ferry if it is too early. */
	function travel(leg: Leg) {
		let wait = 0;
		if (leg.boards !== undefined) {
			const board = clock + leg.boards;
			wait = Math.max(0, rules.ferryHours[0] - board);
			if (board > rules.ferryHours[1]) lateFerry = true;
		}
		clock += leg.minutes + wait;
		walkKm += leg.walkKm;
		rideKm += leg.rideKm;
		if (leg.rideKm > 0.05) {
			firstRide ||= clock - leg.minutes;
			lastRide = clock;
		}
		parked = leg.parked;
	}

	for (const [position, stop] of stops.entries()) {
		const { hours, sunrise } = facts(stop.id);
		const minutes = minutesOf(stop.duration);
		const notes: string[] = [];
		let leg = router.go(place, stop.id, parked, hireAcross);
		const text: string[] = [];

		if (!placed.length) {
			if (sunrise) clock = sunrise - leg.minutes;
			// Early risers need breakfast later on.
			else {
				hadBreakfast = true;
				if (hours) clock = Math.max(clock, hours[0] - leg.minutes);
			}
		} else if (!hadBreakfast && clock >= 7 * 60 + 45) {
			hadBreakfast = true;
			clock += meals.breakfast;
			const near = router.km('walk', place, rules.base) <= 0.8;
			notes.push(near ? `Breakfast in ${rules.baseName} first` : 'Eat the breakfast you brought first');
		}

		if (position && clock >= LUNCH[0] && clock <= LUNCH[1]) hungry.push(position);
		if (position === lunchBefore) {
			const detours = Object.keys(rules.food)
				.filter((food) => router.across(food) === router.across(place))
				.map((food) => {
					const there = router.go(place, food, parked, hireAcross);
					return { food, there, on: router.go(food, stop.id, there.parked, hireAcross) };
				});
			const extra = (d: (typeof detours)[number]) => d.there.minutes + d.on.minutes - leg.minutes;
			const best = detours.length ? detours.reduce((a, b) => (extra(b) < extra(a) ? b : a)) : undefined;
			if (best && extra(best) <= 25) {
				travel(best.there);
				text.push(...best.there.text, `lunch in ${rules.food[best.food]}`);
				leg = best.on;
			} else notes.push('Eat the lunch you brought first');
			clock += meals.lunch;
		}

		travel(leg);
		text.push(...leg.text);
		if (hours && clock < hours[0]) {
			// Waiting a little is fine. Longer means that the order is wrong.
			if (hours[0] - clock <= 30) clock = hours[0];
			else warnings.push(`${stop.name} opens at ${timeOf(hours[0])}, after you arrive.`);
		}
		clock = roundUp(clock);
		if (hours && clock + minutes > hours[1]) {
			warnings.push(`${stop.name} closes at about ${timeOf(hours[1])}, before you would finish.`);
		}
		const last = position === stops.length - 1;
		if (last && position && facts(stop.id).sunset && clock + minutes < rules.sunset - 60) {
			notes.push(`For the sunset, wait and arrive at about ${timeOf(rules.sunset - 30)}`);
		}
		placed.push({
			...stop,
			time: timeOf(clock),
			travel: [text.join('; then ') || 'next door', ...notes].join('. ')
		});
		clock += minutes;
		place = stop.id;
	}

	const end = clock;
	if (placed.length) travel(router.go(place, rules.base, parked, hireAcross));
	const dark = rules.sunset + (facts(place)?.sunset ? 45 : 0);
	if (end > dark) warnings.push(`The last visit ends at ${timeOf(end)}, after dark.`);
	// Scooters and autos have good lights.
	if ((transport === 'foot' || transport === 'bicycle') && clock > rules.sunset + 60) {
		const move = transport === 'foot' ? 'walk' : 'ride';
		warnings.push(`You would ${move} back until ${timeOf(roundUp(clock))}, in the dark.`);
	}
	if (walkKm > TIRING) warnings.push(`That is ${Math.round(walkKm)} km on foot, which is a lot in the heat.`);
	if (transport === 'bicycle' && rideKm > TIRING_RIDE) {
		warnings.push(`That is ${Math.round(rideKm)} km by bicycle, which is a lot in the heat.`);
	}
	if (lateFerry) warnings.push(`You would miss the last ferry, at about ${timeOf(rules.ferryHours[1])}.`);

	const costs = rules.costs[transport];
	let cost = 'no fare';
	if (costs && rideKm > 0.05) {
		if (hireAcross) cost = costs.across;
		else if (crossed) cost = costs.far;
		else cost = lastRide - firstRide < 5 * 60 ? costs.short : costs.day;
	} else if (crossed) cost = 'ferry about ₹20–50 each way';
	const distances = [
		rideKm > 0.05 && `${Math.round(rideKm)} km by ${transport}`,
		walkKm > 0.5 && `${Math.round(walkKm)} km on foot`
	].filter(Boolean);
	const summary = placed.length
		? `About ${distances.join(' and ')} · back in ${rules.baseName} by about ${timeOf(roundUp(clock))} · ${cost}`
		: 'No stops yet';

	return {
		day: { ...day, summary, stops: placed },
		report: { end, back: clock, rideKm, walkKm, warnings },
		hungry
	};
}

/** Times a choice of stops. `plan` is the prepared plan that it started from. */
export function schedule(trip: Trip, plan: Plan, choice: Choice, pace: Pace): Scheduled {
	const rules = trip.rules!;
	const router = new Router(rules, plan.transport?.id ?? 'foot');
	const usual = new Map(trip.days.flatMap((day) => day.stops).map((stop) => [stop.id, stop]));
	// Visits keep the lengths of the prepared plan.
	const prepared = new Map(plan.days.flatMap((day) => day.stops).map((stop) => [stop.id, stop.duration]));

	const results = choice.map((ids, i) => {
		const stops = ids.flatMap((id) => {
			const stop = usual.get(id);
			if (!stop || !rules.stops[id]) return [];
			const duration =
				pace === 'packed' ? lengthOf(rules.stops[id].quick) : (prepared.get(id) ?? stop.duration);
			return [{ ...stop, duration }];
		});
		return scheduleDay(router, stops, plan.days[i], pace);
	});
	return { days: results.map(({ day }) => day), reports: results.map(({ report }) => report) };
}

export interface Addition {
	choice: Choice;
	/** Counted from 0. */
	day: number;
	/** What the stop adds to that day. */
	minutes: number;
	km: number;
	/** Whether it causes a warning, or makes one worse. */
	warns: boolean;
}

/** Puts a stop where it adds the least time, without reordering the others. */
export function addStop(
	trip: Trip,
	plan: Plan,
	choice: Choice,
	pace: Pace,
	id: string,
	onlyDay?: number
): Addition {
	const only = (day: number, ids: string[]) =>
		schedule(trip, { ...plan, days: [plan.days[day]] }, [ids], pace).reports[0];
	const km = (report: Report) => report.rideKm + report.walkKm;
	const { stops } = trip.rules!;

	let best: Addition | undefined;
	let lowest = Infinity;
	choice.forEach((ids, day) => {
		if (onlyDay !== undefined && day !== onlyDay) return;
		const before = only(day, ids);
		// A day that starts with a sunrise keeps it.
		const first = ids.length && stops[ids[0]].sunrise ? 1 : 0;
		for (let position = first; position <= ids.length; position++) {
			const next = ids.toSpliced(position, 0, id);
			const after = only(day, next);
			const minutes = after.back - before.back;
			const more = after.warnings.length - before.warnings.length;
			const cost = minutes + after.back * BALANCE + Math.max(0, more) * 10_000;
			if (cost >= lowest) continue;
			lowest = cost;
			best = {
				choice: choice.with(day, next),
				day,
				minutes: Math.max(0, Math.round(minutes)),
				km: Math.max(0, km(after) - km(before)),
				// Warnings give times, so one that gets worse counts as new.
				warns: after.warnings.some((warning) => !before.warnings.includes(warning))
			};
		}
	});
	return best!;
}

/** Returns a stop that was taken out to the place that it had in an earlier plan. */
export function putBack(choice: Choice, earlier: Choice, id: string): Choice {
	const day = earlier.findIndex((ids) => ids.includes(id));
	const ahead = earlier[day].slice(0, earlier[day].indexOf(id));
	const position = choice[day].findLastIndex((other) => ahead.includes(other)) + 1;
	return choice.with(day, choice[day].toSpliced(position, 0, id));
}

export const sameChoice = (a: Choice, b: Choice) =>
	a.length === b.length && a.every((ids, day) => ids.join() === b[day].join());

export const choiceOf = (plan: Plan): Choice => plan.days.map((day) => day.stops.map(({ id }) => id));

/** The stops for a pace, before the reader changes anything. */
export function startingChoice(trip: Trip, plan: Plan, pace: Pace): Choice {
	const prepared = choiceOf(plan);
	if (pace === 'relaxed') return prepared;
	const { fill, stops, packed } = trip.rules!;
	const ready = packed?.[plan.transport?.id ?? '']?.find((days) => days.length === prepared.length);
	if (ready) return ready;
	const crosses = prepared.flat().some((id) => stops[id].across);
	return fill.reduce((choice, id) => {
		if (choice.flat().includes(id) || (stops[id].across && !crosses)) return choice;
		const added = addStop(trip, plan, choice, pace, id);
		return added.warns ? choice : added.choice;
	}, prepared);
}
