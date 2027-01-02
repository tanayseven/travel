export interface Highlight {
	name: string;
	detail: string;
}

/** One part of the longer guide, with its own heading. */
export interface GuideSection {
	title: string;
	text: string;
}

/** A detail shown "at a glance", such as when a place was built. */
export interface Fact {
	name: string;
	value: string;
}

/** Creative Commons licences that allow use with a credit. */
export type PhotoLicence = `CC ${'BY' | 'BY-SA'} ${'2.0' | '2.5' | '3.0' | '4.0'}`;

export interface Photo {
	/** File name in static/photos/<trip slug>/. */
	file: string;
	width: number;
	height: number;
	/** What the picture shows, also used as its alternative text. */
	caption: string;
	/** Photographer or source. */
	credit: string;
	/** Leave out for public domain and CC0 photos. */
	licence?: PhotoLicence;
	/** The page the photo came from, which states its licence. */
	source: string;
}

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
	/** Weekdays when it is closed, from 0 for Sunday to 6 for Saturday. */
	closed?: number[];
	/** A short summary, shown and read out first. */
	description: string;
	/** Shown at a glance, not read aloud. */
	facts?: Fact[];
	/** The longer guide. It follows the description, so it need not repeat it. The headings are not read aloud. */
	guide?: GuideSection[];
	/** What to look for, point by point. Shown but not read aloud. */
	highlights?: Highlight[];
	/** Only use photos that are in the public domain, CC0, CC BY or CC BY-SA. */
	photos?: Photo[];
	tip?: string;
	/** How to reach the stop from the one before it, with distance and time. */
	travel?: string;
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

/** A day of a plan, made from stops that are already in the trip. */
export interface PlanDay extends Omit<Day, 'stops'> {
	/** Stop ids in visiting order, each with its start time in this plan. */
	stops: { id: string; time: string; duration?: string; travel?: string }[];
}

/** The days of a plan: a number reuses that day of the full trip, counted from 1. */
export type PlanDays = (number | PlanDay)[];

export interface Transport {
	/** Used in the URL, as in ?days=1&by=auto. */
	id: string;
	name: string;
}

/** One way to do the trip. */
export interface Plan {
	/** Set when there are several plans of this length, one for each way to get around. */
	transport?: Transport;
	days: Day[];
}

export interface Trip {
	/** Used in the URL: /trips/<slug>/ */
	slug: string;
	name: string;
	region: string;
	description: string;
	/** The full trip. */
	days: Day[];
	/**
	 * Optional other ways to do the trip, built from the stops in `days`. Give each a different
	 * length, or a different transport: readers then choose how to get around, and the one with the
	 * most stops is the default. The full trip is added unless there are plans of its length.
	 */
	plans?: (PlanDays | { transport: Transport; days: PlanDays })[];
	/** What the site needs to work out plans of the reader's own. Without it, plans are fixed. */
	rules?: Rules;
	/** "Before you go" lists. Advice can come with the reason for it. */
	essentials: { title: string; items: (string | { text: string; why: string })[] }[];
	note?: string;
}

/** A stop together with its place in the trip. Both numbers start at 1. */
export interface PlacedStop extends Stop {
	day: number;
	position: number;
	color: Day['color'];
}

/** Times of day are in minutes after midnight, and lengths of time in minutes. */
export interface StopFacts {
	/** A short visit, for packed days. */
	quick: number;
	/** The place where vehicles must stop. The rest is on foot. */
	from?: string;
	/** Minutes from the parking by shuttle, instead of on foot. */
	shuttle?: number;
	/** When the day starts here, arrive at this time for the sunrise. */
	sunrise?: number;
	/** A good place to stay until after sunset. */
	sunset?: boolean;
	/** Opening and closing time. */
	hours?: [number, number];
	/** Whether it is across the river from the base. */
	across?: boolean;
}

export interface Costs {
	/** For a day with only a few hours of hire. */
	short: string;
	day: string;
	/** For a day that crosses the river by road. */
	far: string;
	/** For a day spent wholly across the river, with a vehicle hired there. */
	across: string;
}

export interface Rules {
	/** Distances in kilometres, from scripts/measure-routes.mjs. */
	routes: { places: string[]; walk: (number | null)[][]; road: (number | null)[][] };
	/** Where every day starts and ends. */
	base: string;
	baseName: string;
	/** Speeds in km/h, by transport id. Walking is always possible. */
	speeds: Record<string, number>;
	/** Places to eat lunch, with their names. */
	food: Record<string, string>;
	ferries: { near: string; far: string; name: string }[];
	ferryHours: [number, number];
	/** When it gets dark. */
	sunset: number;
	stops: Record<string, StopFacts>;
	/** The order in which packed days try to fit in more stops. */
	fill: string[];
	/** Packed plans with an order of their own, by transport id. Others are filled from the relaxed plan. */
	packed?: Record<string, string[][][]>;
	costs: Record<string, Costs>;
}
