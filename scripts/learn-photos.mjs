// Teaches the photo recogniser to tell a trip's stops apart.
//
//   node scripts/learn-photos.mjs hampi
//
// Reads the reference photos listed in scripts/reference-photos/<trip>.json, describes each with
// the same model as the site, measures how often stops are recognised in photos by people whose
// other photos were held back, then learns from all of them and writes src/lib/recognition/<trip>.json.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Worker } from 'node:worker_threads';
import * as ort from 'onnxruntime-web/wasm';
import sharp from 'sharp';
import { scores } from './softmax.mjs';

const trip = process.argv[2];
if (!trip) throw new Error('Name a trip: node scripts/learn-photos.mjs hampi');

const CACHE = '.cache/reference-photos';
const MODEL = 'static/recogniser/dinov2-small.onnx.gz';
const SIZE = 224;
const MEAN = [0.485, 0.456, 0.406];
const DEVIATION = [0.229, 0.224, 0.225];
const FOLDS = 5;

const references = JSON.parse(readFileSync(`scripts/reference-photos/${trip}.json`, 'utf8'));
mkdirSync(CACHE, { recursive: true });
const cached = (name) => `${CACHE}/${name}`;
const nameOf = ({ url }) => createHash('sha1').update(url).digest('hex');

// ---- Describe each photo as a list of numbers ----

const model = gunzipSync(readFileSync(MODEL));
const modelId = createHash('sha1').update(model).digest('hex').slice(0, 8);
ort.env.wasm.wasmBinary = gunzipSync(readFileSync(`static/recogniser/ort-${ort.env.versions.web}.wasm.gz`));
ort.env.wasm.numThreads = 1;
let session;

async function download(url) {
	for (let attempt = 0; attempt < 8; attempt++) {
		const response = await fetch(url, { headers: { 'user-agent': 'reference-photos/1.0' } });
		if (response.ok) return Buffer.from(await response.arrayBuffer());
		if (response.status !== 429) throw new Error(`${url}: ${response.status}`);
		const wait = Number(response.headers.get('retry-after')) || 10;
		await new Promise((resolve) => setTimeout(resolve, (wait + 1) * 1000));
	}
	throw new Error(`${url}: too many requests`);
}

async function describe(reference) {
	const features = cached(`${nameOf(reference)}.${modelId}`);
	if (existsSync(features)) return new Float32Array(new Uint8Array(readFileSync(features)).buffer);

	const photo = cached(`${nameOf(reference)}.jpg`);
	if (!existsSync(photo)) writeFileSync(photo, await download(reference.url));
	const resized = await sharp(photo).rotate().resize(256, 256, { fit: 'outside' }).toBuffer();
	const { width, height } = await sharp(resized).metadata();
	const data = await sharp(resized)
		.extract({ left: (width - SIZE) >> 1, top: (height - SIZE) >> 1, width: SIZE, height: SIZE })
		.toColourspace('srgb')
		.removeAlpha()
		.raw()
		.toBuffer();
	const pixels = new Float32Array(data.length);
	for (let i = 0; i < SIZE * SIZE; i++) {
		for (let c = 0; c < 3; c++) {
			pixels[c * SIZE * SIZE + i] = (data[i * 3 + c] / 255 - MEAN[c]) / DEVIATION[c];
		}
	}
	session ??= await ort.InferenceSession.create(model);
	const output = await session.run({ pixel_values: new ort.Tensor('float32', pixels, [1, 3, SIZE, SIZE]) });
	const first = output.last_hidden_state.data.slice(0, output.last_hidden_state.dims[2]);
	const norm = Math.hypot(...first);
	const result = first.map((x) => x / norm);
	writeFileSync(features, Buffer.from(result.buffer));
	return result;
}

const samples = [];
for (const reference of references) samples.push({ ...reference, features: await describe(reference) });

// ---- Learn ----

const labelOf = ({ stop, highlight }) => JSON.stringify({ stop, highlight });
const labels = [...new Set(samples.map(labelOf))];

/** Learns one table of weights in its own thread. */
const learn = (from) =>
	new Promise((resolve, reject) => {
		new Worker(new URL('./softmax.mjs', import.meta.url), {
			workerData: {
				features: from.map((sample) => sample.features),
				answers: from.map((sample) => labels.indexOf(labelOf(sample))),
				labels: labels.length
			}
		})
			.once('message', resolve)
			.once('error', reject);
	});

/** The stops from likeliest to least likely, each with the total score of its labels. */
function rank(table, features) {
	const stops = {};
	scores(table, features, new Float64Array(labels.length)).forEach((score, row) => {
		const { stop } = JSON.parse(labels[row]);
		stops[stop] = (stops[stop] ?? 0) + score;
	});
	return Object.entries(stops).sort((a, b) => b[1] - a[1]);
}

// ---- Measure ----

const people = [...new Set(samples.map(({ by }) => by))];
const foldOf = (sample) => people.indexOf(sample.by) % FOLDS;
const folds = Array.from({ length: FOLDS }, (_, fold) => fold);
const [table, ...foldTables] = await Promise.all([
	learn(samples),
	...folds.map((fold) => learn(samples.filter((sample) => foldOf(sample) !== fold)))
]);
const results = [];
for (const fold of folds) {
	for (const sample of samples.filter((sample) => foldOf(sample) === fold)) {
		const ranked = rank(foldTables[fold], sample.features);
		results.push({
			stop: sample.stop,
			place: ranked.findIndex(([stop]) => stop === sample.stop),
			guess: ranked[0][0],
			score: ranked[0][1]
		});
	}
}
const percent = (list, test) => `${Math.round((100 * list.filter(test).length) / (list.length || 1))}%`;
for (const stop of [...new Set(results.map((r) => r.stop))]) {
	const own = results.filter((r) => r.stop === stop);
	const wrong = own.filter((r) => r.place > 0).map((r) => r.guess);
	console.log(
		`${stop}: ${own.length} photos, first ${percent(own, (r) => r.place === 0)}, ` +
			`top three ${percent(own, (r) => r.place < 3)}${wrong.length ? `, mistaken for ${[...new Set(wrong)].slice(0, 3).join(', ')}` : ''}`
	);
}
console.log(`\nAll ${results.length}: first ${percent(results, (r) => r.place === 0)}, top three ${percent(results, (r) => r.place < 3)}`);
for (const least of [0.3, 0.5, 0.7]) {
	const sure = results.filter((r) => r.score >= least);
	console.log(`Score of ${least} or more: ${sure.length} photos, first ${percent(sure, (r) => r.place === 0)}`);
}

// ---- Write ----

writeFileSync(
	`src/lib/recognition/${trip}.json`,
	JSON.stringify({
		labels: labels.map((label) => JSON.parse(label)),
		weights: Buffer.from(table.buffer).toString('base64')
	}) + '\n'
);
