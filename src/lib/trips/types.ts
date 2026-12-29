export interface Stop {
	/** Unique within the trip. Visited ticks are saved against it, so keep it stable. */
	id: string;
	/** Start time, as shown to the reader, e.g. "6:15 am". */
	time: string;
	duration: string;
	name: string;
	lat: number;
	lng: number;
	/** Marks a lesser-known place, for the "Hidden spots only" filter. */
	hidden?: boolean;
	description: string;
	tip?: string;
}

export interface Day {
	title: string;
	/** How to get around, distance, anything to know for the day. */
	summary: string;
	/** Hex colours for the light and dark themes. The map always uses the light one. */
	color: { light: string; dark: string };
	/** In visiting order. */
	stops: Stop[];
}

export interface Trip {
	/** Used in the URL: /trips/<slug>/ */
	slug: string;
	name: string;
	region: string;
	description: string;
	days: Day[];
	/** "Before you go" lists. */
	essentials: { title: string; items: string[] }[];
	note?: string;
}

/** A stop together with its place in the trip. Both numbers start at 1. */
export interface PlacedStop extends Stop {
	day: number;
	position: number;
	color: Day['color'];
}
