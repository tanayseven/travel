<script lang="ts">
	import { resolve } from '$app/paths';
	import { placedStops, plansFor, trips } from '#lib/trips/index.ts';
</script>

<svelte:head>
	<title>Travel planner</title>
	<meta name="description" content="Day-by-day itineraries, with a map and a checklist for each trip." />
</svelte:head>

<header class="banner">
	<div class="wrap">
		<h1>Travel planner</h1>
		<p>Day-by-day itineraries, with a map and a checklist for each trip.</p>
	</div>
</header>

<main class="wrap">
	<ul>
		{#each trips as trip (trip.slug)}
			<li>
				<a href="{resolve('/trips/[slug]', { slug: trip.slug })}/">
					<h2>{trip.name}</h2>
					<span class="region">{trip.region}</span>
					<p>{trip.description}</p>
					<span class="count">
						{[...new Set(plansFor(trip).map(({ days }) => days.length))].join(' / ')} days ·
						up to {placedStops(trip.days).length} stops
					</span>
				</a>
			</li>
		{:else}
			<li>No trips yet. Copy <code>src/lib/trips/_template.ts</code> to add one.</li>
		{/each}
	</ul>
</main>

<style>
	header .wrap {
		padding-block: 28px 20px;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 24px 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
		gap: 16px;
	}
	a {
		display: block;
		height: 100%;
		padding: 18px 20px;
		color: inherit;
		text-decoration: none;
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 8px;
	}
	a:hover {
		border-color: var(--brown);
	}
	h2 {
		font-size: 26px;
	}
	p {
		margin: 10px 0;
	}
	.region {
		color: var(--soft);
	}
	.count {
		font-weight: 600;
		color: var(--brown);
	}
</style>
