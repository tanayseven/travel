<script lang="ts">
	import { addStop, type Addition, type Choice, type Pace } from '#lib/schedule.ts';
	import { placedStops } from '#lib/trips/index.ts';
	import type { Plan, Trip } from '#lib/trips/types.ts';

	interface Props {
		trip: Trip;
		/** The prepared plan that the choice started from. */
		plan: Plan;
		choice: Choice;
		pace: Pace;
		onadd: (choice: Choice) => void;
	}

	let { trip, plan, choice, pace, onadd }: Props = $props();

	const others = $derived(
		placedStops(trip.days)
			.filter((stop) => trip.rules!.stops[stop.id] && !choice.flat().includes(stop.id))
			.map((stop) => ({ stop, addition: addStop(trip, plan, choice, pace, stop.id) }))
			.sort((a, b) => Number(a.addition.warns) - Number(b.addition.warns) || a.addition.minutes - b.addition.minutes)
	);

	function costOf({ minutes, km, day }: Addition) {
		const hours = Math.floor(minutes / 60);
		const time = [hours && `${hours} hr`, (minutes % 60 || !hours) && `${minutes % 60} min`]
			.filter(Boolean)
			.join(' ');
		const distance = km >= 0.05 ? `, ${km.toFixed(1)} km` : '';
		return `+${time}${distance}${choice.length > 1 ? ` · Day ${day + 1}` : ''}`;
	}
</script>

<section aria-labelledby="add-title">
	<h3 id="add-title">Add a stop</h3>
	{#if others.length}
		<p>Each stop goes where it adds the least time.</p>
		<ul>
			{#each others as { stop, addition } (stop.id)}
				<li>
					<div>
						<strong>{stop.name}</strong>
						<span>{costOf(addition)}</span>
						{#if addition.warns}<span class="tight">Makes the day too full</span>{/if}
					</div>
					<button
						type="button"
						aria-label="Add {stop.name}"
						onclick={() => onadd(addition.choice)}
					>
						Add
					</button>
				</li>
			{/each}
		</ul>
	{:else}
		<p>Your plan has every stop.</p>
	{/if}
</section>

<style>
	section {
		margin-top: 24px;
	}
	h3 {
		font-size: 20px;
	}
	p {
		margin: 4px 0 12px;
		color: var(--soft);
	}
	ul {
		display: grid;
		gap: 8px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 8px 12px;
		border: 1px dashed var(--line);
		border-radius: 8px;
	}
	span {
		display: block;
		color: var(--soft);
		font-size: 14px;
	}
	.tight {
		color: var(--mag);
		font-weight: 600;
	}
	button {
		flex: none;
		min-height: 44px;
		padding: 0 18px;
		border: 2px solid var(--ink);
		border-radius: 22px;
		background: none;
		color: var(--ink);
		font-weight: 600;
	}
</style>
