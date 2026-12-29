<script lang="ts">
	import TripPlanner from '#lib/components/TripPlanner.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.trip.name} trip planner</title>
	<meta name="description" content={data.trip.description} />
</svelte:head>

{#key data.trip.slug}
	<TripPlanner trip={data.trip} />
{/key}
