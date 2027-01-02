<script lang="ts">
	import { addStop, putBack, type Addition, type Choice, type Pace } from '#lib/schedule.ts';
	import type { PlacedStop, Plan, Trip } from '#lib/trips/types.ts';

	interface Props {
		trip: Trip;
		/** The prepared plan that the choice started from. */
		plan: Plan;
		choice: Choice;
		pace: Pace;
		/** The chosen stops, with their times. */
		stops: PlacedStop[];
		onchange: (choice: Choice) => void;
		onremove: (id: string) => void;
		onmove: (id: string, day: number) => void;
	}

	let { trip, plan, choice, pace, stops, onchange, onremove, onmove }: Props = $props();

	const chosen = $derived(new Map(stops.map((stop) => [stop.id, stop])));
	/** Every stop, in an order that does not change as they are ticked. */
	const areas = $derived(
		trip.days.map(({ title, stops }) => ({
			title,
			stops: stops
				.filter(({ id }) => trip.rules!.stops[id])
				.map((stop) => {
					const placed = chosen.get(stop.id);
					return { stop, placed, addition: placed ? undefined : addStop(trip, plan, choice, pace, stop.id) };
				})
		}))
	);
	const total = $derived(areas.reduce((sum, area) => sum + area.stops.length, 0));

	/** The plan as it was before each stop was unticked, to put the stop back in its place. */
	const before = new Map<string, Choice>();

	function toggle(id: string, addition: Addition | undefined) {
		if (!addition) {
			before.set(id, choice);
			onremove(id);
			return;
		}
		const earlier = before.get(id);
		onchange(earlier?.length === choice.length ? putBack(choice, earlier, id) : addition.choice);
	}

	function costOf({ minutes, km, day }: Addition) {
		const hours = Math.floor(minutes / 60);
		const time = [hours && `${hours} hr`, (minutes % 60 || !hours) && `${minutes % 60} min`]
			.filter(Boolean)
			.join(' ');
		const distance = km >= 0.05 ? `, ${km.toFixed(1)} km` : '';
		return `Adds ${time}${distance}${choice.length > 1 ? ` to Day ${day + 1}` : ''}`;
	}
</script>

<div class="head">
	<p><b>{stops.length} of {total} stops.</b> Tick the ones you want. The times update as you go.</p>
	<button type="button" disabled={!stops.length} onclick={() => onchange(choice.map(() => []))}>
		Untick all
	</button>
</div>

{#each areas as area (area.title)}
	<fieldset>
		<legend>{area.title}</legend>
		<ul>
			{#each area.stops as { stop, placed, addition } (stop.id)}
				<li id="stop-{stop.id}" class={{ chosen: placed }}>
					<label>
						<input type="checkbox" checked={!!placed} onchange={() => toggle(stop.id, addition)} />
						<span>
							<strong>{stop.name}</strong>
							{#if placed}
								<small>{placed.time} · {placed.duration}</small>
							{:else if addition}
								<small>{costOf(addition)}</small>
								{#if addition.warns}<small class="tight">Makes the day too full</small>{/if}
							{/if}
						</span>
					</label>
					{#if placed && choice.length > 1}
						<select
							aria-label="Day for {stop.name}"
							value={placed.day}
							onchange={(event) => onmove(stop.id, Number(event.currentTarget.value))}
						>
							{#each choice, i (i)}<option value={i + 1}>Day {i + 1}</option>{/each}
						</select>
					{/if}
				</li>
			{/each}
		</ul>
	</fieldset>
{/each}

<style>
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px 16px;
		margin-bottom: 12px;
	}
	p {
		margin: 0;
	}
	button,
	select {
		min-height: 44px;
		padding: 0 14px;
		border: 2px solid var(--line);
		border-radius: 8px;
		background: var(--card);
		color: var(--ink);
		font: inherit;
		font-size: 14px;
		font-weight: 600;
	}
	button:disabled {
		opacity: 0.5;
	}
	fieldset {
		min-width: 0;
		margin: 0 0 18px;
		padding: 0;
		border: 0;
	}
	legend {
		margin-bottom: 6px;
		padding: 0;
		font-size: 18px;
		font-weight: 800;
	}
	ul {
		margin: 0;
		padding: 0;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--card);
		list-style: none;
	}
	li {
		display: flex;
		align-items: center;
		gap: 8px;
		padding-right: 12px;
		/* Clears the sticky day tabs when scrolled into view. */
		scroll-margin-block: 80px 16px;
	}
	li + li {
		border-top: 1px solid var(--line);
	}
	label {
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
		gap: 12px;
		min-height: 52px;
		padding: 8px 0 8px 12px;
		cursor: pointer;
	}
	input {
		flex: none;
		width: 22px;
		height: 22px;
		accent-color: var(--mag);
	}
	strong,
	small {
		display: block;
	}
	strong {
		font-weight: 600;
	}
	.chosen strong {
		font-weight: 800;
	}
	small {
		color: var(--soft);
		font-size: 14px;
	}
	small.tight {
		color: var(--mag);
		font-weight: 600;
	}
</style>
