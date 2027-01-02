<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import { replaceState } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { narrator } from '#lib/narrator.svelte.ts';
	import { placedStops, plansFor } from '#lib/trips/index.ts';
	import type { PlacedStop, Plan, Trip } from '#lib/trips/types.ts';
	import { addStop, choiceOf, sameChoice, schedule, startingChoice, type Choice, type Pace } from '#lib/schedule.ts';
	import { dateOf, dayName, weekdaysOf } from '#lib/time.ts';
	import {
		loadChoices,
		loadLength,
		loadPace,
		loadStart,
		loadTransport,
		loadVisited,
		saveChoices,
		saveLength,
		savePace,
		saveStart,
		saveTransport,
		saveVisited
	} from '#lib/storage.ts';
	import { recordingFor } from '#lib/recordings.ts';
	import { canRecognise } from '#lib/recogniser.ts';
	import PhotoFinder from './PhotoFinder.svelte';
	import PlanEditor from './PlanEditor.svelte';
	import StopCard from './StopCard.svelte';
	import TransportIcon from './TransportIcon.svelte';
	import TripMap from './TripMap.svelte';

	let { trip }: { trip: Trip } = $props();

	const plans = $derived(plansFor(trip));
	/** The chosen trip length in days. Unset means the full trip. */
	let length = $state<number>();
	/** The id of the chosen way to get around, for lengths that offer several. */
	let transport = $state<string>();
	const lengths = $derived([...new Set(plans.map((plan) => plan.days.length))]);
	const options = $derived(
		plans.filter((plan) => plan.days.length === (lengths.includes(length!) ? length : trip.days.length))
	);
	const plan = $derived(
		options.find((option) => option.transport?.id === transport) ??
			options.reduce((a, b) => (placedStops(b.days).length > placedStops(a.days).length ? b : a))
	);

	let pace = $state<Pace>('relaxed');
	/** The reader's own stops, by kind of plan. */
	let choices = $state.raw<Record<string, Choice>>({});
	let editing = $state(false);
	/** Shows the prepared plan for a moment, without losing the reader's own. */
	let setAside = $state(false);
	const kind = $derived(`${plan.days.length}-${plan.transport?.id}-${pace}`);
	const own = $derived(setAside ? undefined : choices[kind]);
	const prepared = $derived(trip.rules ? startingChoice(trip, plan, pace) : choiceOf(plan));
	const choice = $derived(own ?? prepared);
	/** Prepared plans are shown as written. Anything else is timed here. */
	const scheduled = $derived(
		trip.rules && (own || pace === 'packed') ? schedule(trip, plan, choice, pace) : undefined
	);
	const days = $derived(scheduled?.days ?? plan.days);
	const stops = $derived(placedStops(days));

	/** The date of the first day, or empty. Only needed to spot closing days. */
	let start = $state('');

	/** The day on show, counted from 1. 0 means all days. */
	let day = $state(1);
	let hiddenOnly = $state(false);
	let selected = $state<string | null>(null);
	/** The highlight of the selected stop that a photo was matched to. */
	let spotted = $state<string>();
	const visited = new SvelteSet<string>();

	const current = $derived(day === 0 ? undefined : days[day - 1]);
	const visible = $derived(
		stops.filter((stop) => (day === 0 || stop.day === day) && (!hiddenOnly || stop.hidden))
	);
	const warnings = $derived(
		(scheduled?.reports ?? []).flatMap((report, i) =>
			day === 0 || day === i + 1
				? report.warnings.map((text) => (day === 0 && days.length > 1 ? `Day ${i + 1}: ${text}` : text))
				: []
		)
	);
	const dates = $derived(days.map((_, i) => dateOf(start, i + 1)));
	/** Visits that fall on a day when the place is closed, on any day of the plan. */
	const closures = $derived(
		stops.flatMap((stop) => {
			const date = dates[stop.day - 1];
			if (!date || !stop.closed?.includes(date.getUTCDay())) return [];
			const fix = days.length > 1 ? 'Move it to another day, or remove it' : 'Remove it, or change the date';
			return [
				`${stop.name} is closed on ${weekdaysOf(stop.closed)}, and Day ${stop.day} is ${dayName(date)}. ${fix}.`
			];
		})
	);
	const done = $derived(stops.filter((stop) => visited.has(stop.id)).length);

	const hashFor = (d: number) => (d === 0 ? '#all' : `#day-${d}`);

	function readHash() {
		const next = [0, ...days.map((_, i) => i + 1)].find((d) => hashFor(d) === location.hash);
		if (next === undefined || next === day) return;
		day = next;
		selected = null;
	}

	/** The address of the current plan and day. */
	const address = () =>
		[
			`?days=${days.length}`,
			plan.transport ? `&by=${plan.transport.id}` : '',
			pace === 'packed' ? '&pace=packed' : '',
			hashFor(day)
		].join('');

	/** Choices in the link win over those saved in this browser. */
	function readPlan() {
		const query = new URLSearchParams(location.search);
		transport = query.get('by') ?? loadTransport(trip.slug);
		const linked = Number(query.get('days'));
		// A link without a pace means the relaxed one.
		const chosen = query.get('pace') ?? (linked ? 'relaxed' : loadPace(trip.slug));
		if (trip.rules && chosen === 'packed') pace = 'packed';
		if (linked) {
			length = linked;
			return;
		}
		// A plain link to day 4 needs the full trip, whatever was saved.
		const linkedDay = Number(location.hash.match(/^#day-(\d+)$/)?.[1] ?? 0);
		const saved = loadLength(trip.slug);
		if (saved && linkedDay <= saved) length = saved;
	}

	function chooseLength(next: number) {
		setAside = false;
		length = next;
		if (day > next) day = 1;
		selected = null;
		saveLength(trip.slug, next);
		replaceState(address(), {});
	}

	function chooseTransport(id: string) {
		setAside = false;
		transport = id;
		selected = null;
		saveTransport(trip.slug, id);
		replaceState(address(), {});
	}

	function choosePace(next: Pace) {
		setAside = false;
		pace = next;
		selected = null;
		savePace(trip.slug, next);
		replaceState(address(), {});
	}

	/** Keeps the reader's stops for this kind of plan, or goes back to the prepared ones. */
	function saveChoice(next: Choice | undefined) {
		setAside = false;
		const { [kind]: _, ...others } = choices;
		choices = next && !sameChoice(next, prepared) ? { ...others, [kind]: next } : others;
		saveChoices(trip.slug, choices);
	}

	const without = (id: string) => choice.map((ids) => ids.filter((other) => other !== id));

	function removeStop(id: string) {
		if (narrator.stopId === id) narrator.stop();
		if (selected === id) selected = null;
		saveChoice(without(id));
	}

	function moveStop(id: string, to: number) {
		saveChoice(addStop(trip, plan, without(id), pace, id, to - 1).choice);
	}

	function toggleSelected(id: string) {
		selected = selected === id ? null : id;
		spotted = undefined;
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

	/** Opens the stop that a photo was matched to, at the highlight if there is one. */
	async function openMatch(stopId: string, highlight?: string) {
		editing = false;
		// The reader may have removed the stop: then show the prepared plan.
		if (!stops.some((stop) => stop.id === stopId)) {
			setAside = true;
			pace = 'relaxed';
		}
		const has = (option: Plan) => placedStops(option.days).some((stop) => stop.id === stopId);
		if (!stops.some((stop) => stop.id === stopId) && !has(plan)) {
			// Prefer the full trip with the same transport; walkers skip a few stops.
			const full = plans.filter((option) => option.days.length === trip.days.length && has(option));
			const next = full.find((option) => option.transport?.id === transport) ?? full[0];
			length = trip.days.length;
			transport = next?.transport?.id;
		}
		const stop = stops.find((stop) => stop.id === stopId);
		if (!stop) return;
		day = stop.day;
		hiddenOnly = false;
		selected = stopId;
		spotted = highlight;
		replaceState(address(), {});
		await tick();
		const card = document.getElementById(`stop-${stopId}`);
		(card?.querySelector('[data-spotted]') ?? card)?.scrollIntoView({
			block: highlight ? 'center' : 'start',
			behavior: 'smooth'
		});
	}

	function listen(stop: PlacedStop) {
		// Play within the tap itself: phones refuse to start audio any later.
		narrator.toggle(trip.slug, stop);
		if (selected !== stop.id) spotted = undefined;
		selected = stop.id;
	}

	function toggleVisited(id: string) {
		if (!visited.delete(id)) visited.add(id);
		saveVisited(trip.slug, visited);
	}

	onMount(() => {
		choices = loadChoices(trip.slug);
		start = loadStart(trip.slug);
		readPlan();
		readHash();
		loadVisited(trip.slug, visited);
		return narrator.start();
	});
</script>

<svelte:window onhashchange={readHash} onpagehide={() => narrator.stop()} />

<header class="banner">
	<div class="wrap">
		<div>
			<a class="back" href={resolve('/')}>← All trips</a>
			<h1>{trip.name} trip planner</h1>
			<p>{trip.description} Pick a day, tap a stop for its story, and tick it off as you go.</p>
			{#if lengths.length > 1}
				<div class="lengths" role="group" aria-label="Trip length">
					{#each lengths as count (count)}
						<button
							type="button"
							aria-pressed={count === days.length}
							onclick={() => chooseLength(count)}
						>
							{count} {count === 1 ? 'day' : 'days'}
						</button>
					{/each}
				</div>
			{/if}
			{#if options.length > 1}
				<div class="transport">
					<span id="transport-label">Getting around</span>
					<div class="lengths" role="group" aria-labelledby="transport-label">
						{#each options as option (option.transport?.id)}
							<button
								type="button"
								aria-pressed={option === plan}
								onclick={() => chooseTransport(option.transport!.id)}
							>
								<TransportIcon id={option.transport!.id} />
								{option.transport!.name}
							</button>
						{/each}
					</div>
				</div>
			{/if}
			{#if trip.rules}
				<div class="transport">
					<span id="pace-label">Pace</span>
					<div class="lengths" role="group" aria-labelledby="pace-label">
						<button
							type="button"
							aria-pressed={pace === 'relaxed'}
							onclick={() => choosePace('relaxed')}>Relaxed</button
						>
						<button type="button" aria-pressed={pace === 'packed'} onclick={() => choosePace('packed')}
							>Packed</button
						>
					</div>
					{#if pace === 'packed'}<small>Shorter visits, and more stops where they fit</small>{/if}
				</div>
			{/if}
			<div class="transport">
				<label for="start">First day</label>
				<input
					id="start"
					type="date"
					bind:value={start}
					onchange={() => saveStart(trip.slug, start)}
				/>
				<small>Optional: marks places that are closed on the day you visit</small>
			</div>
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
		{#each days as { color }, i (i)}
			<a href={hashFor(i + 1)} aria-current={day === i + 1 ? 'true' : undefined}>
				<span style:background="light-dark({color.light}, {color.dark})"></span>Day {i + 1}{dates[i] ? ` · ${dayName(dates[i])}` : ''}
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
		{#if canRecognise(trip.slug)}
			<PhotoFinder tripSlug={trip.slug} stops={placedStops(trip.days)} onpick={openMatch} />
		{/if}
		{#if trip.rules}
			<div class="tools">
				{#if setAside && choices[`${plan.days.length}-${plan.transport?.id}-${pace}`]}
					<span>This is the prepared plan.</span>
					<button type="button" onclick={() => (setAside = false)}>Back to my stops</button>
				{:else}
					<button type="button" aria-expanded={editing} onclick={() => (editing = !editing)}>
						{editing ? 'Done' : 'Customize stops'}
					</button>
					{#if own}
						<button type="button" onclick={() => saveChoice(undefined)}>Reset</button>
						<span>Your own stops, saved in this browser.</span>
					{/if}
				{/if}
			</div>
		{/if}
		<div role="status">
			{#if closures.length}
				<ul class="warnings">
					{#each closures as closure (closure)}<li>{closure}</li>{/each}
				</ul>
			{/if}
			{#if warnings.length}
				<ul class="warnings">
					{#each warnings as warning (warning)}<li>{warning}</li>{/each}
					{#if pace === 'relaxed'}<li>The Packed pace has shorter visits, so more fits.</li>{/if}
				</ul>
			{/if}
		</div>
		{#if editing}
			{#key kind}
				<PlanEditor
					{trip}
					{plan}
					{choice}
					{pace}
					{stops}
					onchange={saveChoice}
					onremove={removeStop}
					onmove={moveStop}
				/>
			{/key}
		{:else}
			<ol>
				{#each visible as stop (stop.id)}
					<StopCard
						tripSlug={trip.slug}
						{stop}
						recorded={!!recordingFor(trip.slug, stop.id)}
						showDay={day === 0}
						date={dates[stop.day - 1]}
						open={selected === stop.id}
						spotted={selected === stop.id ? spotted : undefined}
						visited={visited.has(stop.id)}
						ontoggle={() => toggleSelected(stop.id)}
						onvisit={() => toggleVisited(stop.id)}
						onlisten={() => listen(stop)}
					/>
				{:else}
					<li class="empty">{hiddenOnly ? 'No hidden spots here.' : 'No stops yet.'}</li>
				{/each}
			</ol>
		{/if}
	</section>
</main>

<section class="essentials">
	<div class="wrap">
		<h2>Before you go</h2>
		{#each trip.essentials as { title, items } (title)}
			<div class={{ reasons: items.some((item) => typeof item !== 'string') }}>
				<h3>{title}</h3>
				<ul>
					{#each items as item (item)}
						{#if typeof item === 'string'}
							<li>{item}</li>
						{:else}
							<li><b>{item.text}</b> {item.why}</li>
						{/if}
					{/each}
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
	.lengths {
		display: inline-flex;
		margin-top: 14px;
		border: 2px solid var(--ink);
		border-radius: 8px;
		overflow: hidden;
	}
	.transport {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 12px;
		margin-top: 14px;
		font-weight: 600;
	}
	.transport .lengths {
		margin-top: 0;
	}
	.lengths button {
		min-height: 44px;
		padding: 0 16px;
		border: 0;
		background: none;
		font-weight: 600;
	}
	.transport .lengths button {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 0 12px;
	}
	@media (max-width: 480px) {
		.transport .lengths button {
			flex-direction: column;
			gap: 2px;
			padding: 6px 10px;
			line-height: 1.2;
		}
	}
	.lengths button:focus-visible {
		outline-offset: -4px;
	}
	.lengths button[aria-pressed='true'] {
		background: var(--ink);
		color: var(--land);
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
	#start {
		min-height: 44px;
		padding: 0 12px;
		border: 2px solid var(--ink);
		border-radius: 8px;
		background: none;
		color: inherit;
		font: inherit;
	}
	input[type='checkbox'] {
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
	.tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px 12px;
		margin-bottom: 14px;
		color: var(--soft);
		font-size: 14px;
	}
	.tools button {
		min-height: 44px;
		padding: 0 18px;
		border: 2px solid var(--ink);
		border-radius: 22px;
		background: none;
		color: var(--ink);
		font-weight: 600;
	}
	.warnings {
		margin: 0 0 14px;
		padding: 10px 14px 10px 30px;
		border: 2px solid var(--mag);
		border-radius: 8px;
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
	.essentials small {
		grid-column: 1 / -1;
	}
	.essentials .reasons {
		grid-column: 1 / -1;
	}
	.reasons ul {
		columns: 3 280px;
		column-gap: 40px;
	}
	.reasons li {
		break-inside: avoid;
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
	.essentials small {
		opacity: 0.75;
		font-size: 13px;
	}
</style>
