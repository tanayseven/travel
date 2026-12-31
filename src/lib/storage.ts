import { SvelteSet } from 'svelte/reactivity';

const key = (slug: string) => `visited:${slug}`;
const lengthKey = (slug: string) => `length:${slug}`;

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

/** The trip length last chosen in this browser, in days. */
export function loadLength(slug: string): number | undefined {
	try {
		return Number(localStorage.getItem(lengthKey(slug))) || undefined;
	} catch {
		return undefined;
	}
}

export function saveLength(slug: string, days: number) {
	try {
		localStorage.setItem(lengthKey(slug), String(days));
	} catch {
		// The choice is still in the URL.
	}
}

/** The way to get around last chosen in this browser. */
export function loadTransport(slug: string): string | undefined {
	try {
		return localStorage.getItem(`transport:${slug}`) ?? undefined;
	} catch {
		return undefined;
	}
}

export function saveTransport(slug: string, id: string) {
	try {
		localStorage.setItem(`transport:${slug}`, id);
	} catch {
		// The choice is still in the URL.
	}
}

/** The pace last chosen in this browser. */
export function loadPace(slug: string): string | undefined {
	try {
		return localStorage.getItem(`pace:${slug}`) ?? undefined;
	} catch {
		return undefined;
	}
}

export function savePace(slug: string, pace: string) {
	try {
		localStorage.setItem(`pace:${slug}`, pace);
	} catch {
		// The choice is still in the URL.
	}
}

/** The date of the first day, like "2027-01-15". Empty when there is none. */
export function loadStart(slug: string): string {
	try {
		return localStorage.getItem(`start:${slug}`) ?? '';
	} catch {
		return '';
	}
}

export function saveStart(slug: string, start: string) {
	try {
		if (start) localStorage.setItem(`start:${slug}`, start);
		else localStorage.removeItem(`start:${slug}`);
	} catch {
		// The date still applies until the page is closed.
	}
}

/** The reader's own stops: for each kind of plan, one list of stop ids per day. */
export function loadChoices(slug: string): Record<string, string[][]> {
	try {
		const saved: unknown = JSON.parse(localStorage.getItem(`stops:${slug}`) ?? '{}');
		if (typeof saved !== 'object' || saved === null) return {};
		const isChoice = (value: unknown) =>
			Array.isArray(value) &&
			value.every((day) => Array.isArray(day) && day.every((id) => typeof id === 'string'));
		return Object.fromEntries(Object.entries(saved).filter(([, value]) => isChoice(value)));
	} catch {
		return {};
	}
}

export function saveChoices(slug: string, choices: Record<string, string[][]>) {
	try {
		localStorage.setItem(`stops:${slug}`, JSON.stringify(choices));
	} catch {
		// The changes still apply until the page is closed.
	}
}

/** The narration speed last chosen in this browser. */
export function loadRate(): number | undefined {
	try {
		return Number(localStorage.getItem('narration-rate')) || undefined;
	} catch {
		return undefined;
	}
}

export function saveRate(rate: number) {
	try {
		localStorage.setItem('narration-rate', String(rate));
	} catch {
		// The speed still applies until the page is closed.
	}
}

export function privacyNoticeSeen(): boolean {
	try {
		return localStorage.getItem('privacy-notice-seen') !== null;
	} catch {
		return false;
	}
}

export function savePrivacyNoticeSeen() {
	try {
		localStorage.setItem('privacy-notice-seen', '1');
	} catch {
		// The notice will show again next time.
	}
}
