// Generates the narration for every stop that has a guide. Only stops whose text or
// pronunciations changed are read again. With --check, reports out-of-date audio and fails.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { paragraphsOf, speakable } from '../src/lib/narration.ts';

process.chdir(new URL('..', import.meta.url).pathname);

const pronunciation = JSON.parse(readFileSync('scripts/pronunciation.json', 'utf8'));
const generator = readFileSync('scripts/narrate.py', 'utf8');
/** How many stops are recorded at the same time. Each uses several cores. */
const PROCESSES = 2;
const check = process.argv.includes('--check');

const files = readdirSync('src/lib/trips').filter((f) => !/^(_|index\.|types\.)/.test(f));
const trips = await Promise.all(
	files.map(async (file) => (await import(`../src/lib/trips/${file}`)).default)
);

const jobs = [];
const manifests = new Map();

for (const trip of trips) {
	const path = `src/lib/audio/${trip.slug}.json`;
	const old = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : {};
	const manifest = {};
	manifests.set(path, manifest);

	for (const stop of trip.days.flatMap((day) => day.stops).filter((stop) => stop.guide)) {
		const sentences = paragraphsOf(stop).flatMap((paragraph) =>
			paragraph.sentences.map(({ text }, i) => ({
				text: speakable(text).trim(),
				endsParagraph: i === paragraph.sentences.length - 1
			}))
		);
		const names = Object.entries(pronunciation).filter(([name]) =>
			sentences.some(({ text }) => new RegExp(`\\b${name}\\b`).test(text))
		);
		const version = createHash('sha256')
			.update(JSON.stringify([generator, sentences, names]))
			.digest('hex')
			.slice(0, 8);
		const out = `static/audio/${trip.slug}/${stop.id}.mp3`;

		if (old[stop.id]?.version === version && existsSync(out)) manifest[stop.id] = old[stop.id];
		else jobs.push({ out, sentences, save: (starts) => (manifest[stop.id] = { version, starts }) });
	}

	// Audio for stops that no longer exist.
	const folder = `static/audio/${trip.slug}`;
	const wanted = new Set(trip.days.flatMap((day) => day.stops).map((stop) => `${stop.id}.mp3`));
	for (const file of existsSync(folder) ? readdirSync(folder) : []) {
		if (!check && file.endsWith('.mp3') && !wanted.has(file)) rmSync(`${folder}/${file}`);
	}
}

if (check) {
	for (const { out } of jobs) console.error(`Out of date: ${basename(out)}`);
	if (jobs.length) console.error('Run `mise run narrate` and commit the result.');
	process.exit(jobs.length ? 1 : 0);
}

/** Records some of the jobs in a process of its own. */
const record = (jobs) =>
	new Promise((resolve, reject) => {
		const child = spawn('uv', ['run', '--script', 'scripts/narrate.py'], {
			stdio: ['pipe', 'pipe', 'inherit']
		});
		let output = '';
		child.stdout.setEncoding('utf8').on('data', (text) => (output += text));
		child.on('error', reject);
		child.on('close', (code) => {
			if (code) return reject(new Error(`narrate.py stopped with code ${code}`));
			const starts = JSON.parse(output);
			for (const job of jobs) job.save(starts[job.out]);
			resolve();
		});
		child.stdin.end(JSON.stringify(jobs));
	});

if (jobs.length) {
	// Fetches the voice once, before the others need it.
	const rest = existsSync('.cache/piper') ? jobs : jobs.slice(1);
	if (rest !== jobs) await record(jobs.slice(0, 1));
	const shares = Array.from({ length: Math.min(PROCESSES, rest.length) }, () => []);
	rest.forEach((job, i) => shares[i % shares.length].push(job));
	await Promise.all(shares.map(record));
}

for (const [path, manifest] of manifests) {
	const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => (a < b ? -1 : 1)));
	const lines = Object.entries(sorted).map(([id, v]) => `\t${JSON.stringify(id)}: ${JSON.stringify(v)}`);
	if (lines.length) writeFileSync(path, `{\n${lines.join(',\n')}\n}\n`);
}
console.log(jobs.length ? `Generated ${jobs.length} recordings.` : 'All recordings are up to date.');
