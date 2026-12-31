import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addStop, choiceOf, schedule, startingChoice } from '../src/lib/schedule.ts';
import { clockOf } from '../src/lib/time.ts';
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

test('a packed day by auto has at least 18 stops', () => {
	assert.ok(startingChoice(hampi, planFor(1, 'auto'), 'packed').flat().length >= 18);
});

for (const by of ['scooter', 'auto']) {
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
	assert.match(warningsFor('auto', [vittala]), /opens at 8:30 am/);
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

test('empty days are allowed', () => {
	const { reports } = schedule(hampi, planFor(2, 'auto'), [[], [vittala]], 'relaxed');
	assert.deepEqual(reports[0].warnings, []);
});
