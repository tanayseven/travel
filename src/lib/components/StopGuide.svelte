<script lang="ts">
	import { asset } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { onDestroy } from 'svelte';
	import { paragraphsOf } from '#lib/narration.ts';
	import { narrator } from '#lib/narrator.svelte.ts';
	import type { PhotoLicence, PlacedStop } from '#lib/trips/types.ts';

	interface Props {
		tripSlug: string;
		stop: PlacedStop;
		recorded: boolean;
		/** The highlight to point out, by name. */
		spotted?: string;
	}

	let { tripSlug, stop, recorded, spotted }: Props = $props();

	const paragraphs = $derived(paragraphsOf(stop));
	const active = $derived(narrator.stopId === stop.id);

	/** "CC BY-SA 4.0" is described at creativecommons.org/licenses/by-sa/4.0/. */
	function licencePage(licence: PhotoLicence) {
		const [, kind, version] = licence.toLowerCase().split(' ');
		return `https://creativecommons.org/licenses/${kind}/${version}/`;
	}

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

	{#if stop.photos}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (lets the keyboard scroll it) -->
		<div class={{ photos: true, several: stop.photos.length > 1 }} role="group" aria-label="Photos" tabindex={stop.photos.length > 1 ? 0 : undefined}>
			{#each stop.photos as { file, width, height, caption, credit, licence, source } (file)}
				<figure>
					<img
						src={asset(`photos/${tripSlug}/${file}` as AssetPath)}
						{width}
						{height}
						alt={caption}
						loading="lazy"
					/>
					<figcaption>
						{caption}
						{#if licence}
							Photo: <a href={source}>{credit}</a>, <a href={licencePage(licence)}>{licence}</a>, resized
						{:else}
							<a href={source}>{credit}, public domain</a>
						{/if}
					</figcaption>
				</figure>
			{/each}
		</div>
	{/if}

	{#if stop.facts}
		<dl>
			{#each stop.facts as { name, value } (name)}
				<div>
					<dt>{name}</dt>
					<dd>{value}</dd>
				</div>
			{/each}
		</dl>
	{/if}

	{#each paragraphs as { kind, title, sentences }, i (i)}
		{#if title}<h3>{title}</h3>{/if}
		<p class={kind}>
			{#each sentences as { index, text } (index)}<span
					class={{ reading: active && narrator.sentence === index }}>{text}</span
				>{/each}
		</p>
	{/each}

	{#if stop.highlights}
		<h3>What to see</h3>
		<ul>
			{#each stop.highlights as { name, detail } (name)}
				<li data-spotted={name === spotted || undefined}><strong>{name}:</strong> {detail}</li>
			{/each}
		</ul>
	{/if}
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
	.photos {
		margin-bottom: 14px;
	}
	.several {
		display: flex;
		gap: 10px;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		padding-bottom: 6px;
	}
	figure {
		margin: 0;
	}
	/* The edge of the next photo shows that there are more. */
	.several figure {
		flex: 0 0 88%;
		scroll-snap-align: start;
	}
	.several img {
		height: clamp(200px, 60vw, 340px);
	}
	img {
		display: block;
		width: 100%;
		height: auto;
		max-height: 420px;
		object-fit: cover;
		border-radius: 8px;
		background: var(--line);
	}
	figcaption {
		margin-top: 4px;
		color: var(--soft);
		font-size: 13px;
	}
	figcaption a {
		color: inherit;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr));
		gap: 10px 16px;
		max-width: 65ch;
		margin: 0 0 14px;
		padding: 10px 12px;
		border: 1px solid var(--line);
		border-radius: 8px;
	}
	dt {
		color: var(--soft);
		font-size: 13px;
	}
	dd {
		margin: 0;
		font-weight: 600;
		line-height: 1.3;
	}
	h3 {
		margin: 16px 0 8px;
		font-size: 17px;
	}
	ul {
		margin: 0;
		padding-left: 18px;
		max-width: 65ch;
	}
	li {
		margin-bottom: 6px;
	}
	[data-spotted] {
		padding: 6px 8px;
		border-radius: 6px;
		background: color-mix(in srgb, var(--c) 28%, transparent);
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
