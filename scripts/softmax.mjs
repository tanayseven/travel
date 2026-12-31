// Softmax regression, trained with Adam. learn-photos.mjs runs this file in threads.
import { isMainThread, parentPort, workerData } from 'node:worker_threads';

/** Fills `into` with the score of each label for one photo. The scores add up to 1. */
export function scores(table, features, into) {
	const width = features.length + 1;
	let highest = -Infinity;
	for (let row = 0; row < into.length; row++) {
		const start = row * width;
		let sum = table[start + width - 1];
		for (let i = 0; i < width - 1; i++) sum += features[i] * table[start + i];
		into[row] = sum;
		if (sum > highest) highest = sum;
	}
	let total = 0;
	for (let row = 0; row < into.length; row++) total += into[row] = Math.exp(into[row] - highest);
	for (let row = 0; row < into.length; row++) into[row] /= total;
	return into;
}

function learn({ features, answers, labels }, { steps = 250, rate = 0.1, decay = 2e-4 } = {}) {
	const width = features[0].length + 1;
	const table = new Float32Array(labels * width);
	const slope = new Float32Array(table.length);
	const mean = new Float32Array(table.length);
	const square = new Float32Array(table.length);
	const guess = new Float64Array(labels);

	// Labels with many photos should not drown out those with few.
	const counts = new Array(labels).fill(0);
	for (const answer of answers) counts[answer]++;
	const share = answers.map((answer) => 1 / Math.sqrt(counts[answer]));
	const total = share.reduce((a, b) => a + b);

	for (let step = 1; step <= steps; step++) {
		for (let i = 0; i < table.length; i++) slope[i] = i % width === width - 1 ? 0 : table[i] * decay;
		for (let n = 0; n < features.length; n++) {
			const photo = features[n];
			scores(table, photo, guess);
			for (let row = 0; row < labels; row++) {
				const error = ((guess[row] - (row === answers[n] ? 1 : 0)) * share[n]) / total;
				const start = row * width;
				for (let i = 0; i < width - 1; i++) slope[start + i] += error * photo[i];
				slope[start + width - 1] += error;
			}
		}
		const meanScale = rate / (1 - 0.9 ** step);
		const squareScale = 1 / (1 - 0.999 ** step);
		for (let i = 0; i < table.length; i++) {
			mean[i] = 0.9 * mean[i] + 0.1 * slope[i];
			square[i] = 0.999 * square[i] + 0.001 * slope[i] ** 2;
			table[i] -= (meanScale * mean[i]) / (Math.sqrt(square[i] * squareScale) + 1e-8);
		}
	}
	return table;
}

if (!isMainThread) parentPort.postMessage(learn(workerData));
