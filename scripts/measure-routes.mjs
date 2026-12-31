// Measures the distances that plans are built from. Run it after moving or adding a stop:
//
//   node scripts/measure-routes.mjs hampi
//
// Reads scripts/route-points/<trip>.json, which says where to walk to and where vehicles stop for
// each stop, and writes the distances in kilometres to src/lib/routes/<trip>.json. They come from
// OSRM servers and OpenStreetMap data (ODbL). The site itself never contacts those servers.
import { readFileSync, writeFileSync } from 'node:fs';

const trip = process.argv[2];
if (!trip) throw new Error('Name a trip: node scripts/measure-routes.mjs hampi');

const { north, points } = JSON.parse(readFileSync(`scripts/route-points/${trip}.json`, 'utf8'));
const places = Object.keys(points);

async function measure(server, kind) {
	const coordinates = places.map((place) => points[place][kind].toReversed().join(',')).join(';');
	const response = await fetch(`${server}/${coordinates}?annotations=distance`, {
		headers: { 'user-agent': 'trip-distances/1.0' }
	});
	const answer = await response.json();
	if (answer.code !== 'Ok') throw new Error(`${kind}: ${answer.code} ${answer.message ?? ''}`);
	return answer.distances.map((row) => row.map((metres) => metres && Math.round(metres / 10) / 100));
}

const [walk, road] = await Promise.all([
	measure('https://routing.openstreetmap.de/routed-foot/table/v1/foot', 'walk'),
	measure('https://router.project-osrm.org/table/v1/driving', 'road')
]);
// The river can only be crossed on foot by ferry, which the planner works out for itself.
walk.forEach((row, from) =>
	row.forEach((_, to) => {
		if (north.includes(places[from]) !== north.includes(places[to])) row[to] = null;
	})
);

const table = (rows) => `[\n${rows.map((row) => `\t\t${JSON.stringify(row)}`).join(',\n')}\n\t]`;
writeFileSync(
	`src/lib/routes/${trip}.json`,
	`{\n\t"places": ${JSON.stringify(places)},\n\t"walk": ${table(walk)},\n\t"road": ${table(road)}\n}\n`
);
console.log(`${places.length} places measured`);
