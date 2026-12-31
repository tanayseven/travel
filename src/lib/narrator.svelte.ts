import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';
import { recordingFor } from './recordings.ts';
import { loadRate, saveRate } from './storage.ts';
import type { Stop } from './trips/types.ts';

/** Plays the recorded guide, one stop at a time. */
class Narrator {
	/** The stop being read, or paused part-way. */
	stopId = $state<string | null>(null);
	/** The sentence being read. */
	sentence = $state(0);
	playing = $state(false);
	failed = $state(false);
	rate = $state(1);

	// A plain copy of stopId: during teardown, Svelte reads state as it was before the change.
	#current: string | null = null;
	#starts: number[] = [];
	#audio: HTMLAudioElement | null = null;

	/** Call once in the browser. Returns a function that stops everything. */
	start() {
		this.rate = loadRate() ?? 1;

		const audio = new Audio();
		audio.preload = 'none';
		audio.onplay = () => (this.playing = true);
		audio.onpause = () => (this.playing = false);
		audio.onended = () => this.stop();
		audio.ontimeupdate = () => {
			const next = this.#starts.findIndex((start) => start > audio.currentTime);
			this.sentence = (next === -1 ? this.#starts.length : next) - 1;
		};
		audio.onerror = () => {
			// Clearing the source on stop also ends up here.
			if (this.#current === null) return;
			this.playing = false;
			this.failed = true;
		};
		this.#audio = audio;

		return () => {
			this.stop();
			this.#audio = null;
		};
	}

	/** Starts, pauses or resumes a stop. */
	toggle(tripSlug: string, stop: Stop) {
		const audio = this.#audio;
		const recording = recordingFor(tripSlug, stop.id);
		if (!audio || !recording) return;

		if (this.#current === stop.id && !this.failed) {
			if (this.playing) audio.pause();
			else this.#play(audio);
			return;
		}

		this.#current = this.stopId = stop.id;
		this.#starts = recording.starts;
		this.sentence = 0;
		this.failed = false;
		audio.src = `${asset(`audio/${tripSlug}/${stop.id}.mp3` as AssetPath)}?v=${recording.version}`;
		// Loading a new source resets the speed.
		audio.defaultPlaybackRate = audio.playbackRate = this.rate;
		if ('mediaSession' in navigator) {
			navigator.mediaSession.metadata = new MediaMetadata({ title: stop.name });
		}
		this.#play(audio);
	}

	/** Stops only if this stop is the one being read. Safe to call while a component is torn down. */
	release(stopId: string) {
		if (this.#current === stopId) this.stop();
	}

	stop() {
		if (this.#current === null) return;
		this.#current = this.stopId = null;
		this.playing = false;
		this.failed = false;
		this.#audio?.pause();
		this.#audio?.removeAttribute('src');
		this.#audio?.load();
	}

	rateChanged() {
		saveRate(this.rate);
		if (this.#audio) this.#audio.defaultPlaybackRate = this.#audio.playbackRate = this.rate;
	}

	#play(audio: HTMLAudioElement) {
		// Failed downloads are handled by onerror. Pausing before playback starts also rejects.
		audio.play().catch(() => {});
	}
}

export const narrator = new Narrator();
