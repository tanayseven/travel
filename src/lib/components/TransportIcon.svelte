<script lang="ts">
	/** A transport id. Ids without a drawing show nothing. */
	let { id }: { id: string } = $props();
</script>

{#if id === 'foot'}
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="13" cy="4" r="1.8" />
		<path d="M12.5 8.5 11 14l3.5 3 1 4.5M11 14l-1.5 4L6.5 21.5M12.5 8.5 8.5 10.5 7.5 14M12.5 8.5l2.5 3 3 1" />
	</svg>
{:else if id === 'bicycle'}
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="5.5" cy="16.5" r="4" />
		<circle cx="18.5" cy="16.5" r="4" />
		<path d="M5.5 16.5 9 9.5h6.5L11.5 16.5h-6M8 6.5h2.5M9 6.5v3l2.5 7M18.5 16.5 15 6.5h2.5" />
	</svg>
{:else if id === 'scooter'}
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="6" cy="18" r="2.5" />
		<circle cx="19" cy="18" r="2.5" />
		<path d="M13 5h3l2.6 10.5M8.5 18H14l3.2-6.5M3 14.5C3.5 12 5 11 7 11h4.5v4.5L14 18M4 8.5h7" />
	</svg>
{:else if id === 'auto'}
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="7" cy="18.5" r="2.2" />
		<circle cx="19" cy="18.5" r="2.2" />
		<path d="M4.8 18.5H3V7.5C3 6 4 5 5.5 5H14c2 0 3 1 3.8 3L19.5 13l1.5 1v2.5M9.2 18.5h7.6M3 12.5h7v6M14 5v8h5.5" />
	</svg>
{/if}

<style>
	svg {
		flex: none;
		width: 22px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
