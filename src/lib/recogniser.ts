import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';
import type { InferenceSession } from 'onnxruntime-web/wasm';

/** What the recogniser has learned about one trip. Written by scripts/learn-photos.mjs. */
interface Learned {
	labels: { stop: string; highlight?: string }[];
	/** Base64 of one row of 32-bit floats per label: the weights, then the bias. */
	weights: string;
}

export interface Match {
	stopId: string;
	/** The name of the highlight that the photo seems to show, if it is that specific. */
	highlight?: string;
	/** From 0 to 1. */
	score: number;
}

/** What the first photo downloads, in megabytes. */
export const DOWNLOAD_MB = 24;

const learned = import.meta.glob<Learned>('./recognition/*.json', { import: 'default' });
const fileFor = (tripSlug: string) => `./recognition/${tripSlug}.json`;

export const canRecognise = (tripSlug: string) => fileFor(tripSlug) in learned;

/** Downloads a gzipped file, calling `onbytes` with the size of each piece as it arrives. */
async function download(file: string, onbytes: (count: number) => void) {
	const response = await fetch(asset(`recogniser/${file}` as AssetPath));
	if (!response.ok || !response.body) throw new Error(`${file}: ${response.status}`);
	const counted = response.body.pipeThrough(
		new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
			transform(chunk, controller) {
				onbytes(chunk.length);
				controller.enqueue(chunk);
			}
		})
	);
	// Some servers unpack .gz files on the way, by labelling them as compressed.
	const packed = response.headers.get('content-encoding') !== 'gzip';
	const stream = packed ? counted.pipeThrough(new DecompressionStream('gzip')) : counted;
	return new Response(stream).arrayBuffer();
}

let session: Promise<InferenceSession> | undefined;

function loadModel(onprogress: (fraction: number) => void) {
	return (session ??= (async () => {
		const ort = await import('onnxruntime-web/wasm');
		let received = 0;
		const count = (bytes: number) => {
			received += bytes;
			onprogress(Math.min(received / (DOWNLOAD_MB * 1e6), 1));
		};
		const [runtime, model] = await Promise.all([
			download(`ort-${ort.env.versions.web}.wasm.gz`, count),
			download('dinov2-small.onnx.gz', count)
		]);
		ort.env.wasm.wasmBinary = runtime;
		// More threads need response headers that the site's host does not send.
		ort.env.wasm.numThreads = 1;
		return ort.InferenceSession.create(new Uint8Array(model), { executionProviders: ['wasm'] });
	})().catch((error) => {
		// Let the next photo try again.
		session = undefined;
		throw error;
	}));
}

const SIZE = 224;
const RESIZED = 256;
const MEAN = [0.485, 0.456, 0.406];
const DEVIATION = [0.229, 0.224, 0.225];

/**
 * Two views of the photo at the size and in the colour scale that the model expects: its middle,
 * and all of it squeezed into a square. scripts/learn-photos.mjs prepares its photos the same way.
 */
async function viewsOf(photo: Blob) {
	const bitmap = await createImageBitmap(photo);
	const canvas = document.createElement('canvas');
	canvas.width = canvas.height = SIZE;
	const context = canvas.getContext('2d', { willReadFrequently: true })!;
	context.imageSmoothingQuality = 'high';
	const scale = RESIZED / Math.min(bitmap.width, bitmap.height);
	const views = [
		[bitmap.width * scale, bitmap.height * scale],
		[SIZE, SIZE]
	].map(([width, height]) => {
		context.drawImage(bitmap, (SIZE - width) / 2, (SIZE - height) / 2, width, height);
		return pixelsOf(context.getImageData(0, 0, SIZE, SIZE).data);
	});
	bitmap.close();
	return views;
}

function pixelsOf(data: Uint8ClampedArray) {
	const area = SIZE * SIZE;
	const pixels = new Float32Array(3 * area);
	for (let i = 0; i < area; i++) {
		for (let c = 0; c < 3; c++) {
			pixels[c * area + i] = (data[i * 4 + c] / 255 - MEAN[c]) / DEVIATION[c];
		}
	}
	return pixels;
}

/** Compares a photo with the trip's stops, best match first. The photo never leaves the browser. */
export async function recognise(
	photo: Blob,
	tripSlug: string,
	onprogress: (fraction: number) => void
): Promise<Match[]> {
	const [{ labels, weights }, model, views, { Tensor }] = await Promise.all([
		learned[fileFor(tripSlug)](),
		loadModel(onprogress),
		viewsOf(photo),
		import('onnxruntime-web/wasm')
	]);
	// The average of what the model says about each view.
	const features: number[] = [];
	for (const pixels of views) {
		const output = await model.run({ pixel_values: new Tensor('float32', pixels, [1, 3, SIZE, SIZE]) });
		const { data, dims } = output.last_hidden_state;
		// The first token describes the whole picture.
		const first = (data as Float32Array).slice(0, dims[2]);
		const norm = Math.hypot(...first);
		first.forEach((x, i) => (features[i] = (features[i] ?? 0) + x / norm / views.length));
	}

	const table = new Float32Array(Uint8Array.from(atob(weights), (c) => c.charCodeAt(0)).buffer);
	const width = features.length + 1;
	const logits = labels.map((_, row) =>
		features.reduce((sum, x, i) => sum + x * table[row * width + i], table[row * width + width - 1])
	);
	const highest = Math.max(...logits);
	const odds = logits.map((x) => Math.exp(x - highest));
	const total = odds.reduce((a, b) => a + b);

	// A stop can have several labels: add up their scores and name the likeliest.
	const matches = new Map<string, Match & { best: number }>();
	labels.forEach(({ stop, highlight }, i) => {
		const score = odds[i] / total;
		const match = matches.get(stop);
		if (!match) matches.set(stop, { stopId: stop, highlight, score, best: score });
		else {
			match.score += score;
			if (score > match.best) Object.assign(match, { highlight, best: score });
		}
	});
	return [...matches.values()].sort((a, b) => b.score - a.score);
}
