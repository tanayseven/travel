import routes from '../routes/hampi.json' with { type: 'json' };
import type { Rules } from './types.ts';

/** Minutes after midnight. */
const at = (hour: number, minute = 0) => hour * 60 + minute;

// Published opening hours differ between sources; these are the narrower ones. The lengths of the
// short visits are estimates.
const ticketed: [number, number] = [at(8, 30), at(17, 30)];

export const hampiRules: Rules = {
	routes,
	base: 'bazaar',
	baseName: 'Hampi Bazaar',
	// A hired bicycle, on warm roads that are sandy in places.
	speeds: { foot: 4, bicycle: 12, scooter: 25, auto: 20 },
	food: {
		bazaar: 'Hampi Bazaar',
		kamalapura: 'Kamalapura',
		'anegundi-village': 'Anegundi'
	},
	ferries: [
		{ near: 'westFerrySouth', far: 'westFerryNorth', name: 'the ferry behind Virupaksha' },
		{ near: 'eastFerrySouth', far: 'eastFerryNorth', name: 'the Talarigatta ferry' }
	],
	ferryHours: [at(7), at(17, 30)],
	// The earliest sunsets, in November, are at about 5:50 pm, with light for a little longer.
	sunset: at(18),
	stops: {
		'hemakuta-hill': { quick: 40, from: 'bazaar', sunrise: at(6, 15), sunset: true },
		// Closed for some hours in the afternoon, which vary.
		'virupaksha-temple': { quick: 45, from: 'bazaar', hours: [at(6, 30), at(12, 30)] },
		'hampi-bazaar-and-nandi-monolith': { quick: 15, from: 'bazaar' },
		'sasivekalu-ganesha': { quick: 10 },
		'kadalekalu-ganesha': { quick: 10 },
		'krishna-temple-and-krishna-bazaar': { quick: 25 },
		'lakshmi-narasimha': { quick: 10 },
		badavilinga: { quick: 5 },
		'uddana-virabhadra-and-chandikeshwara': { quick: 10 },
		'sister-stones': { quick: 10 },
		'matanga-hill': { quick: 60, from: 'bazaar', sunrise: at(5, 45), sunset: true },
		'achyutaraya-temple-and-sule-bazaar': { quick: 30, from: 'bazaar' },
		'kodandarama-temple-and-chakratirtha': { quick: 20, from: 'bazaar' },
		'coracle-ride': { quick: 20, from: 'bazaar', hours: [at(7), at(17, 30)] },
		'yantrodharaka-anjaneya': { quick: 10, from: 'bazaar' },
		'varaha-temple-sugrivas-cave-sita-saragu': { quick: 15, from: 'bazaar' },
		'old-bridge-pillars-and-purandara-mandapa': { quick: 10, from: 'bazaar' },
		'kings-balance': { quick: 10, from: 'bazaar' },
		'vittala-temple-and-the-stone-chariot': {
			quick: 75,
			from: 'vittala-parking',
			shuttle: 10,
			hours: ticketed
		},
		'vittala-bazaar-and-tank': { quick: 10, from: 'vittala-parking', shuttle: 10 },
		'talarigatta-gate-and-gejjala-mandapa': { quick: 10 },
		'underground-shiva-temple': { quick: 10 },
		'hazara-rama-temple': { quick: 25 },
		'royal-enclosure-and-mahanavami-dibba': { quick: 40 },
		'queens-bath': { quick: 15 },
		'octagonal-bath-bhimas-gate-ganigitti-jain-temple': { quick: 25 },
		'archaeological-museum-kamalapura': { quick: 30, hours: [at(10), at(17)] },
		'pattabhirama-temple': { quick: 15 },
		'lotus-mahal-and-elephant-stables': { quick: 45, hours: ticketed },
		'malyavanta-raghunatha': { quick: 30, sunset: true },
		'anjanadri-hill': { quick: 90, across: true },
		'pampa-sarovar': { quick: 20, across: true },
		'anegundi-village': { quick: 45, across: true },
		'chintamani-and-nava-brindavana': { quick: 60, across: true },
		'sanapur-lake': { quick: 30, across: true }
	},
	fill: [
		'vittala-temple-and-the-stone-chariot',
		'lotus-mahal-and-elephant-stables',
		'royal-enclosure-and-mahanavami-dibba',
		'hazara-rama-temple',
		'queens-bath',
		'krishna-temple-and-krishna-bazaar',
		'achyutaraya-temple-and-sule-bazaar',
		'underground-shiva-temple',
		'talarigatta-gate-and-gejjala-mandapa',
		'hampi-bazaar-and-nandi-monolith',
		'octagonal-bath-bhimas-gate-ganigitti-jain-temple',
		'pattabhirama-temple',
		'uddana-virabhadra-and-chandikeshwara',
		'sister-stones',
		'archaeological-museum-kamalapura',
		'malyavanta-raghunatha',
		'kings-balance',
		'vittala-bazaar-and-tank',
		'old-bridge-pillars-and-purandara-mandapa',
		'varaha-temple-sugrivas-cave-sita-saragu',
		'kodandarama-temple-and-chakratirtha',
		'yantrodharaka-anjaneya',
		'coracle-ride',
		'matanga-hill',
		'pampa-sarovar',
		'anegundi-village',
		'chintamani-and-nava-brindavana',
		'sanapur-lake',
		'anjanadri-hill'
	],
	packed: {
		// One day: along the river to Vittala on foot, then back through the royal centre by auto.
		auto: [
			[
				[
					'hemakuta-hill',
					'virupaksha-temple',
					'hampi-bazaar-and-nandi-monolith',
					'achyutaraya-temple-and-sule-bazaar',
					'yantrodharaka-anjaneya',
					'old-bridge-pillars-and-purandara-mandapa',
					'kings-balance',
					'vittala-temple-and-the-stone-chariot',
					'vittala-bazaar-and-tank',
					'talarigatta-gate-and-gejjala-mandapa',
					'queens-bath',
					'royal-enclosure-and-mahanavami-dibba',
					'lotus-mahal-and-elephant-stables',
					'underground-shiva-temple',
					'hazara-rama-temple',
					'krishna-temple-and-krishna-bazaar',
					'kadalekalu-ganesha',
					'lakshmi-narasimha',
					'badavilinga',
					'sister-stones',
					'sasivekalu-ganesha',
					'uddana-virabhadra-and-chandikeshwara'
				]
			]
		]
	},
	costs: {
		bicycle: {
			short: 'bicycle about ₹100–250 a day',
			day: 'bicycle about ₹100–250 a day',
			far: 'bicycle about ₹100–250 a day',
			across: 'bicycle about ₹100–250 a day · ferry about ₹20–50 each way, and a little extra for the bicycle'
		},
		scooter: {
			short: 'scooter about ₹400–700 a day plus petrol',
			day: 'scooter about ₹400–700 a day plus petrol',
			far: 'scooter about ₹400–700 a day plus petrol',
			across: 'scooter about ₹400–700 a day plus petrol, hired on the north bank · ferry about ₹20–50 each way'
		},
		auto: {
			short: 'auto for part of the day: ask for less than the ₹1,000–1,500 for a full day',
			day: 'auto for the day, about ₹1,000–1,500, up to ₹2,000 in peak season',
			far: 'auto for the day with the north bank, about ₹2,000–2,500, our estimate',
			across: 'auto for the day, about ₹1,000–2,000, hired on the north bank · ferry about ₹20–50 each way'
		}
	}
};
