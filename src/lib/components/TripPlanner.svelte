<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import { replaceState } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { placedStops } from '#lib/trips/index.ts';
	import type { PlacedStop, Trip } from '#lib/trips/types.ts';
	import { loadVisited, saveVisited } from '#lib/visited.ts';
	import StopCard from './StopCard.svelte';
	import TripMap from './TripMap.svelte';

	let { trip }: { trip: Trip } = $props();

	const stops = $derived(placedStops(trip));

	/** The day on show, counted from 1. 0 means all days. */
	let day = $state(1);
	let hiddenOnly = $state(false);
	let selected = $state<string | null>(null);
	const visited = new SvelteSet<string>();

	const current = $derived(day === 0 ? undefined : trip.days[day - 1]);
	const visible = $derived(
		stops.filter((stop) => (day === 0 || stop.day === day) && (!hiddenOnly || stop.hidden))
	);
	const done = $derived(stops.filter((stop) => visited.has(stop.id)).length);

	const hashFor = (d: number) => (d === 0 ? '#all' : `#day-${d}`);

	function readHash() {
		const next = [0, ...trip.days.map((_, i) => i + 1)].find((d) => hashFor(d) === location.hash);
		if (next === undefined || next === day) return;
		day = next;
		selected = null;
	}

	function toggleSelected(id: string) {
		selected = selected === id ? null : id;
	}

	async function pickOnMap(stop: PlacedStop) {
		if (day !== 0 && stop.day !== day) {
			day = stop.day;
			replaceState(hashFor(day), {});
		}
		// A faded pin can be one that the filter leaves out of the list.
		if (!stop.hidden) hiddenOnly = false;
		toggleSelected(stop.id);
		await tick();
		if (selected) {
			document.getElementById(`stop-${selected}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
		}
	}

	function toggleVisited(id: string) {
		if (!visited.delete(id)) visited.add(id);
		saveVisited(trip.slug, visited);
	}

	onMount(() => {
		readHash();
		loadVisited(trip.slug, visited);
	});
</script>

<svelte:window onhashchange={readHash} />

<header class="banner">
	<div class="wrap">
		<div>
			<a class="back" href={resolve('/')}>← All trips</a>
			<h1>{trip.name} trip planner</h1>
			<p>{trip.description} Pick a day, tap a stop for its story, and tick it off as you go.</p>
		</div>
		<div class="progress">
			<div><b>{done}</b> / {stops.length} visited</div>
			<div class="bar"><i style:width="{stops.length ? (done / stops.length) * 100 : 0}%"></i></div>
		</div>
	</div>
</header>

<nav aria-label="Days">
	<div class="wrap">
		<a href="#all" aria-current={day === 0 ? 'true' : undefined}>All days</a>
		{#each trip.days as { color }, i (i)}
			<a href={hashFor(i + 1)} aria-current={day === i + 1 ? 'true' : undefined}>
				<span style:background="light-dark({color.light}, {color.dark})"></span>Day {i + 1}
			</a>
		{/each}
	</div>
</nav>

<main class="wrap">
	<section class="mapbox" aria-label="Map">
		<div class="maphead">
			<h2>{day === 0 ? 'All days' : `Day ${day}`}</h2>
			<span>{visible.length} stops{hiddenOnly ? ' · hidden spots' : ''}</span>
		</div>
		<TripMap {stops} {visible} {day} {selected} onpick={pickOnMap} />
		<div class="mapnote">Pin positions are approximate. Click a pin to open the stop.</div>
	</section>

	<section aria-label="Stops">
		<div class="listhead">
			<div>
				<h2>{current ? `Day ${day}: ${current.title}` : 'All stops'}</h2>
				<p>{current ? current.summary : 'Every stop, coloured by day'}</p>
			</div>
			<label><input type="checkbox" bind:checked={hiddenOnly} /> Hidden spots only</label>
		</div>
		<ol>
			{#each visible as stop (stop.id)}
				<StopCard
					{stop}
					showDay={day === 0}
					open={selected === stop.id}
					visited={visited.has(stop.id)}
					ontoggle={() => toggleSelected(stop.id)}
					onvisit={() => toggleVisited(stop.id)}
				/>
			{:else}
				<li class="empty">{hiddenOnly ? 'No hidden spots here.' : 'No stops yet.'}</li>
			{/each}
		</ol>
	</section>
</main>

<section class="essentials">
	<div class="wrap">
		<h2>Before you go</h2>
		{#each trip.essentials as { title, items } (title)}
			<div>
				<h3>{title}</h3>
				<ul>
					{#each items as item (item)}<li>{item}</li>{/each}
				</ul>
			</div>
		{/each}
		<small>{trip.note} Your ticks are saved in this browser only.</small>
	</div>
</section>

<style>
	header .wrap {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 24px;
		align-items: flex-end;
		justify-content: space-between;
		padding-block: 16px;
	}
	.back {
		display: inline-block;
		margin-bottom: 8px;
		color: inherit;
		font-weight: 600;
	}
	.progress {
		text-align: right;
		font-weight: 600;
	}
	.progress b {
		font-size: 28px;
		color: var(--brown);
	}
	.bar {
		height: 8px;
		width: 180px;
		margin: 4px 0 0 auto;
		background: var(--land);
		border-radius: 4px;
		overflow: hidden;
	}
	.bar i {
		display: block;
		height: 100%;
		background: var(--brown);
		transition: width 0.3s;
	}

	nav {
		position: sticky;
		top: 0;
		/* Above Leaflet's own panes and controls. */
		z-index: 1001;
		background: var(--land);
		border-bottom: 1px solid var(--line);
	}
	nav .wrap {
		display: flex;
		gap: 8px;
		overflow-x: auto;
		padding-block: 10px;
	}
	nav a {
		flex: none;
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 0 16px;
		border: 2px solid var(--line);
		border-radius: 22px;
		background: var(--card);
		color: inherit;
		font-weight: 600;
		text-decoration: none;
	}
	nav a[aria-current] {
		background: var(--ink);
		color: var(--land);
		border-color: var(--ink);
	}
	nav span {
		width: 10px;
		height: 10px;
		margin-right: 8px;
		border-radius: 50%;
	}

	main {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		gap: 20px;
		padding-block: 20px;
	}
	.mapbox {
		position: sticky;
		top: 76px;
		align-self: start;
		border: 2px solid var(--brown);
		border-radius: 10px;
		overflow: hidden;
	}
	.maphead {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 8px;
		padding: 10px 14px;
		border-bottom: 1px solid var(--line);
		font-size: 14px;
	}
	.maphead h2 {
		font-size: 18px;
	}
	.mapnote {
		padding: 8px 14px;
		border-top: 1px solid var(--line);
		color: var(--soft);
		font-size: 13px;
	}
	@media (max-width: 860px) {
		main {
			grid-template-columns: minmax(0, 1fr);
		}
		.mapbox {
			position: static;
		}
	}

	.listhead {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
	}
	.listhead h2 {
		font-size: clamp(24px, 3vw, 32px);
	}
	.listhead p {
		margin: 4px 0 0;
		color: var(--soft);
	}
	label {
		display: flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		font-weight: 600;
		cursor: pointer;
	}
	input {
		width: 22px;
		height: 22px;
		accent-color: var(--mag);
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}
	.empty {
		padding: 20px 0;
		color: var(--soft);
	}

	.essentials {
		margin-top: 20px;
		background: var(--ink);
		color: var(--land);
	}
	.essentials .wrap {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
		gap: 24px;
		padding-block: 32px;
	}
	.essentials h2,
	small {
		grid-column: 1 / -1;
	}
	.essentials h2 {
		font-size: 28px;
	}
	.essentials h3 {
		margin-bottom: 8px;
		color: light-dark(#e6c9a8, #a8551b);
		font-size: 18px;
	}
	.essentials ul {
		margin: 0;
		padding-left: 18px;
	}
	.essentials li {
		margin-bottom: 6px;
	}
	small {
		opacity: 0.75;
		font-size: 13px;
	}
</style>
