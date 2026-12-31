<script lang="ts">
	import { DOWNLOAD_MB, recognise, type Match } from '#lib/recogniser.ts';
	import type { PlacedStop } from '#lib/trips/types.ts';

	interface Props {
		tripSlug: string;
		/** Every stop of the full trip. */
		stops: PlacedStop[];
		onpick: (stopId: string, highlight?: string) => void;
	}

	let { tripSlug, stops, onpick }: Props = $props();

	/** At this score or more, the best match is right about 87% of the time. */
	const UNSURE = 0.3;

	let dialog: HTMLDialogElement;
	let input: HTMLInputElement;
	let preview = $state('');
	let progress = $state(0);
	let status = $state<'working' | 'done' | 'unreadable' | 'failed'>('working');
	let matches = $state<(Match & { stop: PlacedStop })[]>([]);
	/** Tells a slow answer about an earlier photo from the current one. */
	let latest = 0;

	async function identify() {
		const photo = input.files?.[0];
		// Picking the same photo again should count as a change.
		input.value = '';
		if (!photo) return;

		const request = ++latest;
		URL.revokeObjectURL(preview);
		preview = URL.createObjectURL(photo);
		status = 'working';
		matches = [];
		if (!dialog.open) dialog.showModal();
		try {
			const found = await recognise(photo, tripSlug, (fraction) => (progress = fraction));
			if (request !== latest) return;
			matches = found.slice(0, 3).flatMap((match) => {
				const stop = stops.find(({ id }) => id === match.stopId);
				return stop ? { ...match, stop } : [];
			});
			status = 'done';
		} catch (error) {
			if (request !== latest) return;
			console.error(error);
			status = error instanceof DOMException && error.name === 'InvalidStateError' ? 'unreadable' : 'failed';
		}
	}

	function pick({ stopId, highlight }: Match) {
		dialog.close();
		onpick(stopId, highlight);
	}

	function closed() {
		latest++;
		URL.revokeObjectURL(preview);
		preview = '';
	}
</script>

<div class="finder">
	<button type="button" class="main" onclick={() => input.click()}>
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d="M4 7.5h3.5l1.5-2.5h6l1.5 2.5H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5z" />
			<circle cx="12" cy="13" r="3.5" />
		</svg>
		Identify a photo
	</button>
	<span>
		Find out what you are looking at. Your photo stays on your device. The first one downloads
		{DOWNLOAD_MB} MB.
	</span>
	<input bind:this={input} type="file" accept="image/*" hidden onchange={identify} />
</div>

<dialog bind:this={dialog} aria-labelledby="finder-title" onclose={closed}>
	<h2 id="finder-title">What is this?</h2>
	{#if preview}<img src={preview} alt="Your choice" />{/if}

	<div aria-live="polite">
		{#if status === 'working'}
			<p>{progress < 1 ? 'Getting ready: downloading the recogniser…' : 'Looking at your photo…'}</p>
		{:else if status === 'unreadable'}
			<p>This browser can’t open that file. Try a JPEG or PNG photo.</p>
		{:else if status === 'failed'}
			<p>That didn’t work. Check your connection and try again.</p>
		{:else if matches[0].score < UNSURE}
			<p>Not sure about this one. It may not be a stop on this trip. The closest are:</p>
		{:else}
			<p>Best matches. Tap one to read about it.</p>
		{/if}
	</div>
	{#if status === 'working' && progress < 1}
		<progress value={progress} aria-label="Download"></progress>
	{/if}

	{#if matches.length}
		<ol>
			{#each matches as match (match.stopId)}
				<li>
					<button type="button" onclick={() => pick(match)}>
						<strong>{match.highlight ?? match.stop.name}</strong>
						<span>{match.highlight ? `${match.stop.name} · ` : ''}Day {match.stop.day}</span>
					</button>
				</li>
			{/each}
		</ol>
	{/if}

	<div class="actions">
		<button type="button" onclick={() => input.click()}>Try another photo</button>
		<button type="button" class="main" onclick={() => dialog.close()}>Close</button>
	</div>
</dialog>

<style>
	.finder {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 14px;
		margin-bottom: 14px;
	}
	.finder span {
		flex: 1 1 220px;
		color: var(--soft);
		font-size: 14px;
	}
	.main,
	.actions button {
		min-height: 44px;
		padding: 0 20px;
		border: 2px solid var(--ink);
		border-radius: 22px;
		background: none;
		color: var(--ink);
		font-weight: 600;
	}
	.main,
	.actions .main {
		background: var(--ink);
		color: var(--land);
	}
	.finder .main {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	svg {
		width: 22px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linejoin: round;
	}
	dialog {
		width: min(440px, calc(100% - 32px));
		padding: 20px;
		border: 2px solid var(--brown);
		border-radius: 10px;
		background: var(--card);
		color: var(--ink);
	}
	dialog::backdrop {
		background: rgb(0 0 0 / 55%);
	}
	h2 {
		font-size: 24px;
	}
	img {
		display: block;
		width: 100%;
		max-height: 34vh;
		margin-top: 12px;
		object-fit: contain;
		border-radius: 8px;
		background: var(--line);
	}
	p {
		margin: 12px 0;
	}
	progress {
		width: 100%;
		accent-color: var(--brown);
	}
	ol {
		display: grid;
		gap: 8px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li button {
		display: grid;
		width: 100%;
		min-height: 52px;
		padding: 8px 14px;
		border: 1px solid var(--line);
		border-radius: 8px;
		background: var(--land);
		color: var(--ink);
		text-align: left;
	}
	li span {
		color: var(--soft);
		font-size: 14px;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 10px;
		margin-top: 18px;
	}
</style>
