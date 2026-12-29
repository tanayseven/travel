<script lang="ts">
	import 'leaflet/dist/leaflet.css';
	import type { LayerGroup, Map as LeafletMap } from 'leaflet';
	import { onMount } from 'svelte';
	import type { PlacedStop } from '#lib/trips/types.ts';

	interface Props {
		stops: PlacedStop[];
		/** The stops to emphasise and zoom to. The others are drawn faded. */
		visible: PlacedStop[];
		/** 0 means all days, which are not joined by a route. */
		day: number;
		selected: string | null;
		onpick: (stop: PlacedStop) => void;
	}

	let { stops, visible, day, selected, onpick }: Props = $props();

	let container: HTMLDivElement;
	let ready = $state.raw<{ L: typeof import('leaflet'); map: LeafletMap; pins: LayerGroup }>();

	onMount(() => {
		let map: LeafletMap | undefined;
		let destroyed = false;

		// Leaflet needs `window`, so it cannot be imported while prerendering.
		import('leaflet').then(({ default: L }) => {
			if (destroyed) return;
			map = L.map(container, { scrollWheelZoom: false }).setView([0, 0], 2);
			L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
				maxZoom: 19,
				attribution:
					'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
			}).addTo(map);
			ready = { L, map, pins: L.layerGroup().addTo(map) };
		});

		return () => {
			destroyed = true;
			map?.remove();
		};
	});

	$effect(() => {
		if (!ready || !visible.length) return;
		const bounds = ready.L.latLngBounds(visible.map((stop) => [stop.lat, stop.lng]));
		ready.map.fitBounds(bounds.pad(0.15), { maxZoom: 16 });
	});

	$effect(() => {
		if (!ready) return;
		const { L, pins } = ready;
		pins.clearLayers();

		if (day !== 0 && visible.length > 1) {
			L.polyline(
				visible.map((stop) => [stop.lat, stop.lng]),
				{ color: visible[0].color.light, weight: 3, dashArray: '6 6', opacity: 0.7 }
			).addTo(pins);
		}

		const shown = new Set(visible.map((stop) => stop.id));
		for (const stop of stops) {
			const on = shown.has(stop.id);
			const isSelected = stop.id === selected;
			const label = document.createElement('span');
			label.textContent = `Day ${stop.day} · ${stop.name}`;

			L.circleMarker([stop.lat, stop.lng], {
				radius: isSelected ? 12 : on ? 9 : 5,
				color: isSelected ? '#13242e' : '#fff',
				weight: isSelected ? 4 : 2,
				opacity: on ? 1 : 0.3,
				fillColor: stop.color.light,
				fillOpacity: on ? 1 : 0.25,
				dashArray: stop.hidden ? '3 2' : undefined
			})
				.bindTooltip(label, { direction: 'top', offset: [0, -8] })
				.on('click', () => onpick(stop))
				.addTo(pins);
		}
	});
</script>

<div class="map" bind:this={container}></div>

<style>
	.map {
		height: min(70vh, 620px);
		background: var(--sea);
		font-family: inherit;
	}
</style>
