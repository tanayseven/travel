<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { privacyNoticeSeen, savePrivacyNoticeSeen } from '#lib/storage.ts';

	let dialog: HTMLDialogElement;

	onMount(() => {
		if (!privacyNoticeSeen()) dialog.showModal();
	});
</script>

<!-- "close" covers the button, the Escape key and the link. -->
<dialog bind:this={dialog} aria-labelledby="privacy-title" onclose={savePrivacyNoticeSeen}>
	<h2 id="privacy-title">Nothing is tracked here</h2>
	<p>This site has no cookies, analytics, ads or accounts. Your ticks and settings stay in your own browser.</p>
	<p>Map images come from OpenStreetMap, whose servers see your IP address when they send them.</p>
	<div>
		<a href="{resolve('/privacy')}/" onclick={() => dialog.close()}>Read the privacy policy</a>
		<!-- svelte-ignore a11y_autofocus -->
		<button type="button" autofocus onclick={() => dialog.close()}>Got it</button>
	</div>
</dialog>

<style>
	dialog {
		width: min(440px, calc(100% - 32px));
		padding: 24px;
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
	p {
		margin: 12px 0 0;
	}
	div {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-top: 20px;
	}
	a {
		color: inherit;
	}
	button {
		min-height: 44px;
		padding: 0 24px;
		border: 0;
		border-radius: 22px;
		background: var(--ink);
		color: var(--land);
		font-weight: 600;
	}
</style>
