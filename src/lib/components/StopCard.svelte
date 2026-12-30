<script lang="ts">
	import type { PlacedStop } from '#lib/trips/types.ts';

	interface Props {
		stop: PlacedStop;
		/** Number and label the stop by day instead of by its position in the day. */
		showDay: boolean;
		open: boolean;
		visited: boolean;
		ontoggle: () => void;
		onvisit: () => void;
	}

	let { stop, showDay, open, visited, ontoggle, onvisit }: Props = $props();

	const mapsUrl = $derived(
		`https://www.google.com/maps/search/?api=1&query=${stop.lat},${stop.lng}`
	);
</script>

<li
	id="stop-{stop.id}"
	class={{ open, visited }}
	style:--c="light-dark({stop.color.light}, {stop.color.dark})"
>
	<div class="row">
		<span class="number">{showDay ? stop.day : stop.position}</span>
		<div>
			<button type="button" class="title" aria-expanded={open} onclick={ontoggle}>
				<span class="name">{stop.name}{#if stop.hidden}<span class="tag">Hidden</span>{/if}</span>
				<span class="meta">{showDay ? `Day ${stop.day} · ` : ''}{stop.time} · {stop.duration}</span>
			</button>
			<a href={mapsUrl} target="_blank" rel="noopener" aria-label="Open {stop.name} in Google Maps">
				Open in Google Maps ↗
			</a>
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
	{#if open}
		<div class="body">
			<p>{stop.description}</p>
			{#if stop.tip}<p class="tip">{stop.tip}</p>{/if}
		</div>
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
	.body {
		padding: 0 14px 14px 56px;
	}
	.body p {
		margin: 0 0 8px;
		max-width: 65ch;
	}
	.body .tip {
		padding: 8px 10px;
		border-radius: 6px;
		background: var(--sea);
		font-size: 15px;
	}
</style>
