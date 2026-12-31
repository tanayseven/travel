<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy policy · Travel planner</title>
	<meta name="description" content="This site does not track you. What stays in your browser, and which other services are involved." />
</svelte:head>

<header class="banner">
	<div class="wrap">
		<a href={resolve('/')}>← All trips</a>
		<h1>Privacy policy</h1>
		<p>In short: nothing you do here is tracked.</p>
	</div>
</header>

<main class="wrap">
	<h2>What we collect</h2>
	<p>
		Nothing. There are no cookies, analytics, advertising, tracking scripts, accounts or forms, and
		we do not keep logs of who visits.
	</p>

	<h2>What stays in your browser</h2>
	<p>The site saves a few things in your browser’s local storage so that they are there next time:</p>
	<ul>
		<li>the stops you have ticked as visited</li>
		<li>the trip length, way of getting around, pace and first day you chose</li>
		<li>the stops you added, moved or removed</li>
		<li>the speed you chose for the spoken guides</li>
		<li>that you have seen the privacy notice</li>
	</ul>
	<p>None of this is sent to us or anyone else. Clearing this site’s data in your browser removes it.</p>

	<h2>Photos you identify</h2>
	<p>
		“Identify a photo” works entirely in your browser. Your photo is not uploaded or saved. The
		first time you use it, your browser downloads the recogniser from this site.
	</p>

	<h2>Other services</h2>
	<ul>
		<li>
			<strong>OpenStreetMap</strong> supplies the map images. When a map is on screen, your browser
			asks its servers for them, so they receive your IP address, the area you are viewing and the
			address of this site. See the
			<a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap privacy policy</a>.
		</li>
		<li>
			<strong>Google Maps</strong> opens only if you follow one of its links. From then on,
			<a href="https://policies.google.com/privacy">Google’s privacy policy</a> applies.
		</li>
		<li>
			<strong>Amazon Web Services</strong> hosts this site. Like any web host, it handles your IP
			address in order to send you the pages.
		</li>
	</ul>
	<p>Photos, fonts and spoken guides are served from this site itself.</p>

	<p class="updated">Last updated 31 December 2026.</p>
</main>

<style>
	header .wrap {
		padding-block: 16px;
	}
	header a {
		display: inline-block;
		margin-bottom: 8px;
		font-weight: 600;
	}
	a {
		color: inherit;
	}
	main {
		padding-block: 8px 24px;
	}
	h2 {
		margin-top: 28px;
		font-size: 24px;
	}
	main p,
	ul {
		max-width: 65ch;
	}
	li {
		margin-bottom: 6px;
	}
	.updated {
		color: var(--soft);
	}
</style>
