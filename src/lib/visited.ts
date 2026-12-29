import { SvelteSet } from 'svelte/reactivity';

const key = (slug: string) => `visited:${slug}`;

/** Fills `visited` with the ticks saved in this browser. Storage can be blocked, so failures are ignored. */
export function loadVisited(slug: string, visited: SvelteSet<string>) {
	try {
		const saved: unknown = JSON.parse(localStorage.getItem(key(slug)) ?? '[]');
		if (Array.isArray(saved)) saved.forEach((id) => visited.add(id));
	} catch {
		// Start with nothing ticked.
	}
}

export function saveVisited(slug: string, visited: SvelteSet<string>) {
	try {
		localStorage.setItem(key(slug), JSON.stringify([...visited]));
	} catch {
		// Ticks still work until the page is closed.
	}
}
