<script lang="ts">
	import '@fontsource-variable/overpass';
	import '../app.css';
	import { resolve } from '$app/paths';
	import PrivacyNotice from '#lib/components/PrivacyNotice.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<footer class="wrap">
	© 2026 Tanay PrabhuDesai · <a href="{resolve('/privacy')}/">Privacy policy</a>
</footer>

<PrivacyNotice />

<style>
	footer {
		/* Pushes the footer to the bottom of the window on short pages. */
		position: sticky;
		top: 100dvh;
		padding-block: 20px;
		color: var(--soft);
		font-size: 14px;
		text-align: center;
	}
	a {
		color: inherit;
	}
</style>
