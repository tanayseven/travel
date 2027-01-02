import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addStop, choiceOf, putBack, schedule, startingChoice } from '../src/lib/schedule.ts';
import { clockOf, dateOf, dayName, weekdaysOf } from '../src/lib/time.ts';
import { plansFor } from '../src/lib/plans.ts';
import hampi from '../src/lib/trips/hampi.ts';

const plans = plansFor(hampi);
const planFor = (length, by) =>
	plans.find((plan) => plan.days.length === length && plan.transport.id === by);
const nameOf = (plan) => `${plan.days.length}-day plan, ${plan.transport.id}`;
const vittala = 'vittala-temple-and-the-stone-chariot';

test('every stop has facts and distances', () => {
	const ids = hampi.days.flatMap((day) => day.stops.map(({ id }) => id)).sort();
	assert.deepEqual(Object.keys(hampi.rules.stops).sort(), ids);
	for (const id of ids) assert.ok(hampi.rules.routes.places.includes(id), id);
});

for (const plan of plans) {
	test(`packed, ${nameOf(plan)}: fits, without repeats, and drops nothing`, () => {
		const choice = startingChoice(hampi, plan, 'packed');
		const ids = choice.flat();
		assert.equal(new Set(ids).size, ids.length);
		for (const id of choiceOf(plan).flat()) assert.ok(ids.includes(id), id);
		const { reports } = schedule(hampi, plan, choice, 'packed');
		assert.deepEqual(reports.flatMap(({ warnings }) => warnings), []);
	});
}

test('a packed day by auto has 22 stops and ends before dark', () => {
	const plan = planFor(1, 'auto');
	const choice = startingChoice(hampi, plan, 'packed');
	assert.equal(choice.flat().length, 22);
	assert.ok(schedule(hampi, plan, choice, 'packed').reports[0].end <= hampi.rules.sunset);
});

for (const by of ['bicycle', 'scooter', 'auto']) {
	test(`one relaxed day by ${by} is close to the prepared times`, () => {
		const plan = planFor(1, by);
		const { days, reports } = schedule(hampi, plan, choiceOf(plan), 'relaxed');
		assert.deepEqual(reports[0].warnings, []);
		days[0].stops.forEach((stop, i) => {
			const apart = Math.abs(clockOf(stop.time) - clockOf(plan.days[0].stops[i].time));
			assert.ok(apart <= 25, `${stop.id}: ${apart} min apart`);
		});
	});
}

test('adding a stop and removing it again restores the plan', () => {
	const plan = planFor(1, 'auto');
	const before = choiceOf(plan);
	const { choice, minutes } = addStop(hampi, plan, before, 'relaxed', 'pattabhirama-temple');
	assert.equal(choice.flat().length, before.flat().length + 1);
	assert.ok(minutes >= 30);
	assert.deepEqual(choice.map((ids) => ids.filter((id) => id !== 'pattabhirama-temple')), before);
});

test('a stop that is unticked and ticked again returns to its place', () => {
	const before = choiceOf(planFor(2, 'auto'));
	for (const id of before.flat()) {
		const without = before.map((ids) => ids.filter((other) => other !== id));
		assert.deepEqual(putBack(without, before, id), before);
	}
	// Still works when the stops around it have gone too.
	assert.deepEqual(putBack([['c']], [['a', 'b', 'c']], 'b'), [['b', 'c']]);
	assert.deepEqual(putBack([[]], [['a', 'b']], 'b'), [['b']]);
});

test('a plan can be emptied and started again', () => {
	const plan = planFor(1, 'auto');
	const { days, reports } = schedule(hampi, plan, [[]], 'packed');
	assert.deepEqual([days[0].stops, reports[0].warnings], [[], []]);
	const first = addStop(hampi, plan, [[]], 'packed', vittala).choice;
	assert.deepEqual(first, [[vittala]]);
	// The day starts when the first place opens.
	const report = schedule(hampi, plan, first, 'packed');
	assert.deepEqual([report.days[0].stops[0].time, report.reports[0].warnings], ['8:30 am', []]);
});

test('unknown stops are ignored', () => {
	const plan = planFor(1, 'auto');
	const { days } = schedule(hampi, plan, [['no-such-stop', vittala]], 'relaxed');
	assert.deepEqual(days[0].stops.map(({ id }) => id), [vittala]);
});

const warningsFor = (by, ids, pace = 'relaxed') =>
	schedule(hampi, planFor(1, by), [ids], pace).reports[0].warnings.join(' ');

test('warns about finishing after dark', () => {
	const everything = hampi.days.slice(0, 3).flatMap((day) => day.stops.map(({ id }) => id));
	assert.match(warningsFor('auto', everything), /after dark/);
});

test('warns about places that are closed', () => {
	assert.match(warningsFor('auto', ['sasivekalu-ganesha', vittala]), /opens at 8:30 am/);
	const fullDay = choiceOf(planFor(1, 'auto'))[0];
	assert.match(warningsFor('auto', [...fullDay, 'archaeological-museum-kamalapura']), /closes at/);
});

test('warns walkers about the last ferry, and about long walks', () => {
	const north = hampi.days[3].stops.map(({ id }) => id);
	const south = choiceOf(planFor(1, 'foot'))[0];
	const warnings = warningsFor('foot', [...south, ...north]);
	assert.match(warnings, /last ferry/);
	assert.match(warnings, /km on foot/);
});

test('the north bank can be added to one day by auto, by road', () => {
	const plan = planFor(1, 'auto');
	const { choice } = addStop(hampi, plan, choiceOf(plan), 'relaxed', 'anegundi-village');
	const { days, reports } = schedule(hampi, plan, choice, 'relaxed');
	assert.ok(reports[0].rideKm > 45, `${reports[0].rideKm} km`);
	assert.match(days[0].summary, /₹2,000–2,500/);
});

test('ways to get around are in the same order for every length', () => {
	for (const length of [1, 2, 3, 4]) {
		const ways = plans.filter((plan) => plan.days.length === length).map((plan) => plan.transport.id);
		assert.deepEqual(ways, ['foot', 'bicycle', 'scooter', 'auto']);
	}
});

test('prepared bicycle days have no warnings', () => {
	for (const length of [1, 2, 3, 4]) {
		const plan = planFor(length, 'bicycle');
		const { reports } = schedule(hampi, plan, choiceOf(plan), 'relaxed');
		assert.deepEqual(reports.flatMap(({ warnings }) => warnings), []);
	}
});

test('warns cyclists about long rides and riding back in the dark', () => {
	const north = hampi.days[3].stops.map(({ id }) => id);
	const warnings = warningsFor('bicycle', [...choiceOf(planFor(1, 'bicycle'))[0], ...north]);
	assert.match(warnings, /km by bicycle/);
	assert.match(warnings, /ride back until/);
});

test('empty days are allowed', () => {
	const { reports } = schedule(hampi, planFor(2, 'auto'), [[], [vittala]], 'relaxed');
	assert.deepEqual(reports[0].warnings, []);
});

test('dates follow the first day, across months', () => {
	assert.equal(dayName(dateOf('2027-01-15', 1)), 'Fri 15 Jan');
	assert.equal(dayName(dateOf('2027-01-30', 3)), 'Mon 1 Feb');
	assert.equal(dateOf('', 1), undefined);
	assert.equal(weekdaysOf([1, 5]), 'Mondays and Fridays');
});

test('only the museum has a closing day', () => {
	const closed = hampi.days.flatMap((day) => day.stops).filter((stop) => stop.closed);
	assert.deepEqual(closed.map(({ id, closed }) => [id, closed]), [['archaeological-museum-kamalapura', [5]]]);
});
