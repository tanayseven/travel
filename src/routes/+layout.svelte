<script lang="ts">
	import '@fontsource-variable/overpass';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<footer class="wrap">© 2026 Tanay PrabhuDesai</footer>

<style>
	footer {
		padding-block: 20px;
		color: var(--soft);
		font-size: 14px;
		text-align: center;
	}
</style>
