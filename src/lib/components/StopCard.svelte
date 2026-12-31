<script lang="ts">
	import { narrator } from '#lib/narrator.svelte.ts';
	import { dayName, weekdaysOf } from '#lib/time.ts';
	import type { PlacedStop } from '#lib/trips/types.ts';
	import StopGuide from './StopGuide.svelte';

	interface Props {
		tripSlug: string;
		stop: PlacedStop;
		/** Whether there is audio for the stop. */
		recorded: boolean;
		/** Number and label the stop by day instead of by its position in the day. */
		showDay: boolean;
		/** The date of the visit, if the reader gave one. */
		date?: Date;
		open: boolean;
		/** The highlight to point out, by name. */
		spotted?: string;
		visited: boolean;
		ontoggle: () => void;
		onvisit: () => void;
		onlisten: () => void;
		/** Set while the reader is choosing stops. */
		edit?: {
			/** The number of days that the stop could be on. */
			days: number;
			onremove: () => void;
			onmove: (day: number) => void;
		};
	}

	let { tripSlug, stop, recorded, showDay, date, open, spotted, visited, ontoggle, onvisit, onlisten, edit }: Props = $props();

	const listening = $derived(narrator.stopId === stop.id);
	const listenLabel = $derived(!listening || narrator.failed ? 'Listen' : narrator.playing ? 'Pause' : 'Resume');
	const shut = $derived(!!date && !!stop.closed?.includes(date.getUTCDay()));
	const mapsUrl = $derived(
		`https://www.google.com/maps/search/?api=1&query=${stop.lat},${stop.lng}`
	);
</script>

<li
	id="stop-{stop.id}"
	class={{ open, visited, shut }}
	style:--c="light-dark({stop.color.light}, {stop.color.dark})"
>
	<div class="row">
		<span class="number">{showDay ? stop.day : stop.position}</span>
		<div>
			<button type="button" class="title" aria-expanded={open} onclick={ontoggle}>
				<span class="name">{stop.name}{#if stop.hidden}<span class="tag">Hidden</span>{/if}{#if stop.closed}<span
							class="tag closed">{shut ? `Closed on ${dayName(date!)}` : `Closed on ${weekdaysOf(stop.closed)}`}</span>{/if}</span>
				<span class="meta">{showDay ? `Day ${stop.day} · ` : ''}{stop.time} · {stop.duration}</span>
				{#if stop.travel}<span class="meta travel">Getting there: {stop.travel}</span>{/if}
			</button>
			<div class="actions">
				{#if recorded}
					<button type="button" class="listen" aria-label="{listenLabel}: {stop.name}" onclick={onlisten}>
						<span aria-hidden="true">{listening && narrator.playing ? '❚❚' : '▶'}</span>
						{listenLabel}
					</button>
				{/if}
				<a href={mapsUrl} target="_blank" rel="noopener" aria-label="Open {stop.name} in Google Maps">
					Open in Google Maps ↗
				</a>
			</div>
		</div>
		<button
			type="button"
			class="check"
			aria-pressed={visited}
			aria-label="Mark {stop.name} visited"
			onclick={onvisit}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
		</button>
	</div>
	{#if edit}
		<div class="edit">
			<button type="button" aria-label="Remove {stop.name}" onclick={edit.onremove}>Remove</button>
			{#if edit.days > 1}
				<label>
					Day
					<select
						aria-label="Day for {stop.name}"
						value={stop.day}
						onchange={(event) => edit.onmove(Number(event.currentTarget.value))}
					>
						{#each { length: edit.days }, i (i)}<option value={i + 1}>{i + 1}</option>{/each}
					</select>
				</label>
			{/if}
		</div>
	{/if}
	{#if open}
		<StopGuide {tripSlug} {stop} {recorded} {spotted} />
	{/if}
</li>

<style>
	li {
		/* Clears the sticky day tabs when scrolled into view. */
		scroll-margin-block: 80px 16px;
		background: var(--card);
		border: 1px solid var(--line);
		border-left: 6px solid var(--c);
		border-radius: 8px;
	}
	li.open {
		box-shadow: 0 0 0 3px var(--c);
	}
	.row {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: 12px;
		align-items: center;
		padding: 10px 12px;
	}
	.number {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--c);
		color: var(--land);
		font-size: 14px;
		font-weight: 800;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 16px;
		margin-top: 4px;
	}
	.listen {
		min-height: 36px;
		padding: 0 14px;
		border: 2px solid var(--c);
		border-radius: 18px;
		background: none;
		font-size: 14px;
		font-weight: 600;
	}
	.listen span {
		font-size: 11px;
	}
	a {
		display: inline-block;
		padding: 6px 0;
		color: var(--c);
		font-size: 14px;
		font-weight: 600;
	}
	.title {
		display: block;
		width: 100%;
		min-height: 44px;
		padding: 0;
		border: 0;
		background: none;
		text-align: left;
	}
	.name {
		display: block;
		font-size: 17px;
		font-weight: 800;
		line-height: 1.25;
	}
	.visited .name {
		text-decoration: line-through;
		text-decoration-color: var(--c);
		opacity: 0.7;
	}
	.meta {
		color: var(--soft);
		font-size: 14px;
	}
	.travel {
		display: block;
	}
	.edit {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px 16px;
		padding: 0 12px 12px 56px;
		font-size: 14px;
		font-weight: 600;
	}
	.edit button,
	.edit select {
		min-height: 44px;
		padding: 0 14px;
		border: 2px solid var(--line);
		border-radius: 8px;
		background: var(--card);
		color: var(--ink);
		font: inherit;
	}
	.tag {
		display: inline-block;
		margin-left: 6px;
		padding: 1px 8px;
		border: 1px solid var(--mag);
		border-radius: 10px;
		color: var(--mag);
		font-size: 12px;
		font-weight: 700;
		vertical-align: 2px;
	}
	.closed {
		border-color: var(--soft);
		color: var(--soft);
	}
	.shut {
		border-color: var(--mag);
	}
	.shut .closed {
		border-color: var(--mag);
		background: var(--mag);
		color: var(--land);
	}
	.check {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		padding: 0;
		border: 2px solid var(--line);
		border-radius: 50%;
		background: none;
	}
	svg {
		width: 20px;
		height: 20px;
		fill: none;
		stroke: var(--c);
		stroke-width: 3;
		opacity: 0.15;
	}
	.visited .check {
		background: var(--c);
		border-color: var(--c);
	}
	.visited svg {
		stroke: var(--land);
		opacity: 1;
	}
</style>
