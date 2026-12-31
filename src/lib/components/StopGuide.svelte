<script lang="ts">
	import { onDestroy } from 'svelte';
	import { paragraphsOf } from '#lib/narration.ts';
	import { narrator } from '#lib/narrator.svelte.ts';
	import type { PlacedStop } from '#lib/trips/types.ts';

	let { stop, recorded }: { stop: PlacedStop; recorded: boolean } = $props();

	const paragraphs = $derived(paragraphsOf(stop));
	const active = $derived(narrator.stopId === stop.id);

	const id = $props.id();

	onDestroy(() => narrator.release(stop.id));
</script>

<div class="body">
	{#if recorded}
		<div class="settings">
			<label for="{id}-speed">Speed</label>
			<select
				id="{id}-speed"
				bind:value={narrator.rate}
				onchange={() => narrator.rateChanged()}
			>
				{#each [0.8, 1, 1.2, 1.5] as rate (rate)}<option value={rate}>{rate}×</option>{/each}
			</select>
			{#if active && narrator.failed}
				<span role="alert">Couldn’t load the audio. Check your connection and try again.</span>
			{/if}
		</div>
	{/if}

	{#each paragraphs as { kind, sentences }, i (i)}
		<p class={kind}>
			{#each sentences as { index, text } (index)}<span
					class={{ reading: active && narrator.sentence === index }}>{text}</span
				>{/each}
		</p>
	{/each}
</div>

<style>
	.body {
		padding: 0 14px 14px 56px;
	}
	@media (max-width: 480px) {
		.body {
			padding-left: 14px;
		}
	}
	.settings {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 8px;
		margin-bottom: 10px;
		color: var(--soft);
		font-size: 14px;
	}
	select {
		max-width: 100%;
		min-height: 36px;
		padding: 0 6px;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: var(--card);
		color: var(--ink);
		font: inherit;
	}
	p {
		margin: 0 0 10px;
		max-width: 65ch;
	}
	.summary {
		font-weight: 600;
	}
	.tip {
		padding: 8px 10px;
		border-radius: 6px;
		background: var(--sea);
		font-size: 15px;
	}
	.reading {
		background: color-mix(in srgb, var(--c) 28%, transparent);
		border-radius: 3px;
	}
</style>
