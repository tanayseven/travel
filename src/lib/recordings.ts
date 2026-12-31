export interface Recording {
	/** Changes with the audio, so that browsers do not play an old copy. */
	version: string;
	/** When each sentence starts, in seconds. */
	starts: number[];
}

// Written by scripts/narrate.mjs, one file per trip.
const manifests = import.meta.glob<Record<string, Recording>>('./audio/*.json', {
	eager: true,
	import: 'default'
});

export function recordingFor(tripSlug: string, stopId: string): Recording | undefined {
	return manifests[`./audio/${tripSlug}.json`]?.[stopId];
}
