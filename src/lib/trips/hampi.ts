import type { Trip } from './types.ts';

const hampi: Trip = {
	slug: 'hampi',
	name: 'Hampi',
	region: 'Karnataka, India',
	description: 'The ruins of the Vijayanagara capital, zone by zone, in two to four days.',
	days: [
		{
			title: 'Sacred Centre and Hampi Bazaar',
			summary: 'On foot · about 5–6 km · sunrise and sunset on Hemakuta',
			color: { light: '#a8551b', dark: '#e08a4e' },
			stops: [
				{
					id: 'hemakuta-hill',
					time: '6:15 am',
					duration: '1 hr',
					name: 'Hemakuta Hill (sunrise)',
					lat: 15.3342,
					lng: 76.4598,
					description:
						'A low granite hill beside Virupaksha with more than 30 shrines, many older than the empire (9th–14th century). Several are triple-shrined temples with stepped pyramid roofs. Legend says Shiva did penance here and burned Kama with his third eye.',
					tip: 'Ten-minute climb. The two-storey gateway on the north side frames the gopuram for photos. Come back here for sunset.'
				},
				{
					id: 'virupaksha-temple',
					time: '7:30 am',
					duration: '1.5 hr',
					name: 'Virupaksha Temple',
					lat: 15.3351,
					lng: 76.4587,
					description:
						'The oldest working temple in Hampi, with worship going back to at least the 7th century. Its east gopuram is about 50 m tall; Krishnadevaraya added the inner gopuram for his coronation in 1510. The Ranga Mandapa ceiling has rare Vijayanagara-era paintings.',
					tip: 'Find the inverted shadow: a slit in a back chamber projects the gopuram upside down. Arrive before 8 am for the morning puja.'
				},
				{
					id: 'hampi-bazaar-and-nandi-monolith',
					time: '10:00 am',
					duration: '45 min',
					name: 'Hampi Bazaar and Nandi monolith',
					lat: 15.3339,
					lng: 76.4668,
					description:
						'The 750 m street of stone pavilions in front of Virupaksha was once the empire’s richest market for gems, silk and horses. A large monolithic Nandi faces the temple from the far east end.',
					tip: 'The temple chariot still runs down this street during the annual festival.'
				},
				{
					id: 'sasivekalu-ganesha',
					time: '11:00 am',
					duration: '20 min',
					name: 'Sasivekalu Ganesha',
					lat: 15.3314,
					lng: 76.4599,
					description:
						'A 2.4 m monolithic Ganesha with a snake tied around his belly, from 1506. The name means “mustard-seed Ganesha”, a joke about his large belly.',
					tip: 'Open pavilion with good views; quick stop.'
				},
				{
					id: 'kadalekalu-ganesha',
					time: '11:20 am',
					duration: '20 min',
					name: 'Kadalekalu Ganesha',
					lat: 15.3328,
					lng: 76.4612,
					description:
						'A larger, 4.5 m Ganesha carved from one boulder, with the sanctum built around it. Its belly is said to look like a Bengal gram seed. The tall slender pillars of its hall are among the most elegant in Hampi.',
					tip: 'The hall looks down over the Krishna Temple.'
				},
				{
					id: 'krishna-temple-and-krishna-bazaar',
					time: '11:45 am',
					duration: '1 hr',
					name: 'Krishna Temple and Krishna Bazaar',
					lat: 15.3303,
					lng: 76.4605,
					description:
						'Built by Krishnadevaraya in 1513 after his victory at Udayagiri. The gopuram shows soldiers and battle scenes. Opposite runs the broad Krishna Bazaar, with a large stepped tank and central pavilion halfway along.',
					tip: 'The tank is one of the quietest, most photogenic spots in the late afternoon.'
				},
				{
					id: 'lakshmi-narasimha',
					time: '3:00 pm',
					duration: '30 min',
					name: 'Lakshmi Narasimha',
					lat: 15.3291,
					lng: 76.4589,
					description:
						'At 6.7 m the largest monolith in Hampi, carved in 1528. Narasimha sits under a seven-headed serpent. Lakshmi once sat on his lap; after the city fell in 1565 only her hand on his back survived.',
					tip: 'The stone knee bands are from a later restoration.'
				},
				{
					id: 'badavilinga',
					time: '3:30 pm',
					duration: '15 min',
					name: 'Badavilinga',
					lat: 15.3293,
					lng: 76.4591,
					description:
						'A 3 m Shiva linga standing in water from an ancient channel. Legend says a poor peasant woman (badava) had it made. A priest still climbs up daily to decorate it.',
					tip: 'Lovely light through the doorway in the late afternoon.'
				},
				{
					id: 'uddana-virabhadra-and-chandikeshwara',
					time: '3:50 pm',
					duration: '40 min',
					name: 'Uddana Virabhadra and Chandikeshwara',
					lat: 15.327,
					lng: 76.4577,
					hidden: true,
					description:
						'A 3.6 m statue of Virabhadra, a fierce form of Shiva, still worshipped and dressed by priests. Across the road, the finely carved Chandikeshwara temple is usually empty.',
					tip: 'Most visitors drive straight past both.'
				},
				{
					id: 'sister-stones',
					time: '4:45 pm',
					duration: '30 min',
					name: 'Sister Stones',
					lat: 15.3255,
					lng: 76.4605,
					hidden: true,
					description:
						'Two huge boulders leaning against each other on the Kamalapura road. Local legend says they are two sisters who mocked Hampi and were turned to stone.',
					tip: 'Then head back up Hemakuta for sunset.'
				}
			]
		},
		{
			title: 'Matanga sunrise and the riverside trail',
			summary: 'On foot · about 5 km · bring 2 litres of water',
			color: { light: '#d6127e', dark: '#ff5cad' },
			stops: [
				{
					id: 'matanga-hill',
					time: '5:45 am',
					duration: '1.5 hr',
					name: 'Matanga Hill (sunrise)',
					lat: 15.3316,
					lng: 76.4683,
					description:
						'The tallest hill in the Sacred Centre and the best sunrise in Hampi. A small Virabhadra temple sits on top. In the Ramayana, Sugriva hid here because Vali could not set foot on the hill.',
					tip: '25–30 minute climb from the east end of the bazaar. Go with others and carry a torch.'
				},
				{
					id: 'achyutaraya-temple-and-sule-bazaar',
					time: '7:45 am',
					duration: '1 hr',
					name: 'Achyutaraya Temple and Sule Bazaar',
					lat: 15.3319,
					lng: 76.47,
					description:
						'Built in 1534 under Achyuta Deva Raya, the last great temple before the fall. It sits in a hollow between two hills inside two walls, with very fine pillar carvings. Sule Bazaar, the “courtesans’ street”, runs north to the river.',
					tip: 'Usually near-empty in the morning.'
				},
				{
					id: 'kodandarama-temple-and-chakratirtha',
					time: '9:20 am',
					duration: '45 min',
					name: 'Kodandarama Temple and Chakratirtha',
					lat: 15.336,
					lng: 76.4684,
					description:
						'Chakratirtha is the holiest bathing point, where the river turns north. The temple has Rama, Sita and Lakshmana carved from one boulder. Nearby rocks carry a reclining Vishnu and rows of small lingas.',
					tip: 'The riverside carvings are not signposted; ask a guide or local.'
				},
				{
					id: 'coracle-ride',
					time: '10:00 am',
					duration: '30 min',
					name: 'Coracle ride',
					lat: 15.3368,
					lng: 76.4672,
					description:
						'Round boats of woven bamboo have crossed the Tungabhadra for centuries. A 20–30 minute ride drifts past boulders and temple ruins.',
					tip: 'About ₹100–400 per person; agree the price first.'
				},
				{
					id: 'yantrodharaka-anjaneya',
					time: '10:40 am',
					duration: '20 min',
					name: 'Yantrodharaka Anjaneya',
					lat: 15.3364,
					lng: 76.4692,
					hidden: true,
					description:
						'A shrine on the boulders above Kodandarama: Hanuman meditating inside a six-pointed yantra, ringed by twelve monkeys. Linked to the saint Vyasatirtha, Krishnadevaraya’s guru.',
					tip: 'Short scramble; fine river view.'
				},
				{
					id: 'varaha-temple-sugrivas-cave-sita-saragu',
					time: '11:00 am',
					duration: '30 min',
					name: 'Varaha Temple, Sugriva’s Cave, Sita Saragu',
					lat: 15.3383,
					lng: 76.4716,
					hidden: true,
					description:
						'The Varaha gateway carries the boar, the royal emblem of the Vijayanagara kings. Sugriva’s Cave is where Sita’s jewels were hidden; the coloured streaks of Sita Saragu are said to be marks from her sari.',
					tip: 'All along the riverside trail.'
				},
				{
					id: 'old-bridge-pillars-and-purandara-mandapa',
					time: '11:40 am',
					duration: '20 min',
					name: 'Old bridge pillars and Purandara Mandapa',
					lat: 15.3418,
					lng: 76.4737,
					hidden: true,
					description:
						'Stone pillars in the riverbed are the remains of a 16th-century bridge to Anegundi. The Purandara Mandapa is linked to Purandara Dasa, the father of Carnatic music.',
					tip: 'Sit at the hall’s edge with the river at your feet.'
				},
				{
					id: 'kings-balance',
					time: '12:00 pm',
					duration: '15 min',
					name: 'King’s Balance',
					lat: 15.3409,
					lng: 76.4741,
					hidden: true,
					description:
						'A 5 m stone arch where the king was weighed against gold or grain on festivals, which was then given to priests and the poor.',
					tip: 'Look for the faint carving of the king on one pillar.'
				},
				{
					id: 'vittala-temple-and-the-stone-chariot',
					time: '12:15 pm',
					duration: '2 hr',
					name: 'Vittala Temple and the stone chariot',
					lat: 15.3423,
					lng: 76.4755,
					description:
						'The most ornate building in Hampi, expanded under Krishnadevaraya and Achyutaraya and never finished. The stone chariot is a Garuda shrine and appears on the ₹50 note. The musical pillars of the main hall are now cordoned off.',
					tip: 'Battery car from the parking (about ₹20–30). Keep your ticket for the Zenana Enclosure.'
				},
				{
					id: 'vittala-bazaar-and-tank',
					time: '2:00 pm',
					duration: '20 min',
					name: 'Vittala Bazaar and tank',
					lat: 15.3418,
					lng: 76.4796,
					description:
						'A 1 km market street running east from the temple, once a busy horse market where Portuguese and Persian traders brought horses. A stepped tank lies along it.',
					tip: 'Quieter than the temple itself.'
				},
				{
					id: 'talarigatta-gate-and-gejjala-mandapa',
					time: '3:30 pm',
					duration: '30 min',
					name: 'Talarigatta Gate and Gejjala Mandapa',
					lat: 15.3448,
					lng: 76.478,
					hidden: true,
					description:
						'Talarigatta was a toll gate on the road to the Anegundi crossing. The graceful Gejjala Mandapa at the start of Vittala Bazaar is passed by almost everyone.',
					tip: 'Optional; then take an auto to the Zenana Enclosure on the same ticket.'
				}
			]
		},
		{
			title: 'Royal Centre and Zenana',
			summary: 'Bicycle, scooter or auto · flat roads · sunset at Malyavanta',
			color: { light: '#1d6e8c', dark: '#5cc3e6' },
			stops: [
				{
					id: 'underground-shiva-temple',
					time: '7:30 am',
					duration: '30 min',
					name: 'Underground Shiva Temple',
					lat: 15.3179,
					lng: 76.464,
					hidden: true,
					description:
						'A 14th-century temple several metres below ground, buried under silt for centuries. The sanctum is often partly flooded because it lies below an old water channel.',
					tip: 'Cool and quiet early in the morning.'
				},
				{
					id: 'hazara-rama-temple',
					time: '8:10 am',
					duration: '45 min',
					name: 'Hazara Rama Temple',
					lat: 15.3178,
					lng: 76.4688,
					description:
						'The kings’ private chapel. Outer walls show the Mahanavami parade of elephants, horses and dancers; inner walls tell the whole Ramayana panel by panel. Four polished black pillars inside show forms of Vishnu.',
					tip: 'Free entry; go early to avoid groups.'
				},
				{
					id: 'royal-enclosure-and-mahanavami-dibba',
					time: '9:00 am',
					duration: '1.5 hr',
					name: 'Royal Enclosure and Mahanavami Dibba',
					lat: 15.3158,
					lng: 76.4706,
					description:
						'The seat of royal power; the wooden palaces burned in 1565. The Mahanavami Dibba is an 8 m platform from which the king watched Dasara, its sides carved with hunts, dancers and foreign envoys. The Great Stepped Tank was found only in the 1980s.',
					tip: 'Look for the secret underground chamber and the numbered masons’ marks on the tank blocks.'
				},
				{
					id: 'queens-bath',
					time: '10:40 am',
					duration: '40 min',
					name: 'Queen’s Bath',
					lat: 15.3134,
					lng: 76.4725,
					description:
						'Plain outside; inside, a 15 m pool ringed by a corridor of balconies and Indo-Islamic domed ceilings, each one different. A moat kept it cool.',
					tip: 'The small Chandrashekhara temple next door is almost always empty.'
				},
				{
					id: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple',
					time: '11:30 am',
					duration: '1 hr',
					name: 'Octagonal Bath, Bhima’s Gate, Ganigitti Jain Temple',
					lat: 15.3085,
					lng: 76.48,
					hidden: true,
					description:
						'An eight-sided pool with a pavilion; a bent city gate with reliefs of Bhima and Draupadi; and a stately Jain temple from 1385 with a monolithic lamp pillar.',
					tip: 'Three quiet stops on the road to Kamalapura.'
				},
				{
					id: 'archaeological-museum-kamalapura',
					time: '2:00 pm',
					duration: '1 hr',
					name: 'Archaeological Museum, Kamalapura',
					lat: 15.3073,
					lng: 76.4771,
					description:
						'The ASI museum’s highlight is a large scale model of the whole site, plus sculptures, hero stones, copper-plate grants, coins and weapons.',
					tip: 'Closed Fridays. Good for the hottest hour of the day.'
				},
				{
					id: 'pattabhirama-temple',
					time: '3:10 pm',
					duration: '30 min',
					name: 'Pattabhirama Temple',
					lat: 15.3048,
					lng: 76.4818,
					hidden: true,
					description:
						'A large temple from 1540 on the edge of Kamalapura with a huge 64-pillared hall. Late-Vijayanagara style without the Vittala crowds.',
					tip: 'Very few visitors.'
				},
				{
					id: 'lotus-mahal-and-elephant-stables',
					time: '3:50 pm',
					duration: '1.25 hr',
					name: 'Lotus Mahal and Elephant Stables',
					lat: 15.3207,
					lng: 76.472,
					description:
						'In the Zenana Enclosure: the Lotus Mahal, a two-storey pavilion with lotus-bud arches, and the Elephant Stables, 11 domed chambers alternating Islamic and Hindu styles, with watchtowers and Guards’ Quarters.',
					tip: 'Same ticket as Vittala if used the same day; closes about 5:30 pm.'
				},
				{
					id: 'malyavanta-raghunatha',
					time: '5:20 pm',
					duration: '1 hr',
					name: 'Malyavanta Raghunatha (sunset)',
					lat: 15.3215,
					lng: 76.4915,
					hidden: true,
					description:
						'On Malyavanta Hill, where Rama is said to have waited out the monsoon. The sanctum is built around a carved boulder, and the walls have unusual fish and sea-creature carvings.',
					tip: 'Climb the boulders behind for a peaceful sunset.'
				}
			]
		},
		{
			title: 'North bank: Anegundi and Kishkindha',
			summary: 'Ferry plus scooter · back at the ghat by 5 pm',
			color: { light: '#5b7a1f', dark: '#a9d05a' },
			stops: [
				{
					id: 'anjanadri-hill',
					time: '5:45 am',
					duration: '2 hr',
					name: 'Anjanadri Hill (sunrise)',
					lat: 15.3548,
					lng: 76.4697,
					description:
						'Traditionally the birthplace of Hanuman, with a white temple on top reached by about 575 steps. The sunrise view over the river and paddies is arguably the best in the region.',
					tip: '30–40 minute climb. Monkeys: keep bags closed.'
				},
				{
					id: 'pampa-sarovar',
					time: '9:00 am',
					duration: '45 min',
					name: 'Pampa Sarovar',
					lat: 15.3538,
					lng: 76.4774,
					description:
						'A lotus-covered lake sacred in the Ramayana, where Shabari waited for Rama. A Lakshmi temple and a small cave linked to Shabari stand beside it.',
					tip: 'Quiet in the morning.'
				},
				{
					id: 'anegundi-village',
					time: '10:00 am',
					duration: '1.5 hr',
					name: 'Anegundi village',
					lat: 15.3535,
					lng: 76.495,
					hidden: true,
					description:
						'The first capital, a living village inside 14th-century walls. See the Ranganatha Temple, the arched Gagan Mahal and Huchappayyana Matha, with some of the finest dancer carvings on black stone pillars.',
					tip: 'Buy banana-fibre crafts from the Kishkinda Trust shop.'
				},
				{
					id: 'chintamani-and-nava-brindavana',
					time: '2:00 pm',
					duration: '1.5 hr',
					name: 'Chintamani and Nava Brindavana',
					lat: 15.3492,
					lng: 76.4885,
					hidden: true,
					description:
						'Chintamani is a riverside temple below cliffs, where Rama is said to have shot the arrow that killed Vali. Nava Brindavana is an island with the tombs of nine Madhva saints.',
					tip: 'Boat access depends on the river level; check locally.'
				},
				{
					id: 'sanapur-lake',
					time: '3:45 pm',
					duration: '1 hr',
					name: 'Sanapur Lake',
					lat: 15.3452,
					lng: 76.4345,
					description:
						'A reservoir ringed by giant boulders, with coracle rides and a calm sunset. About 4 km west of the ferry point.',
					tip: 'Do not swim or cliff-jump; there have been drownings.'
				}
			]
		}
	],
	shorterPlans: [
		// Three days: everything except the north bank.
		[1, 2, 3],
		// Two days: the Sacred Centre, then the main sights of days 2 and 3. Vittala and the
		// Zenana Enclosure share a same-day ticket, so they stay together.
		[
			1,
			{
				title: 'Matanga sunrise, Vittala and the Royal Centre',
				summary: 'On foot to Vittala, then an auto · a long day · lunch before Lotus Mahal',
				color: { light: '#d6127e', dark: '#ff5cad' },
				stops: [
					{ id: 'matanga-hill', time: '5:45 am' },
					{ id: 'achyutaraya-temple-and-sule-bazaar', time: '7:45 am' },
					{ id: 'kings-balance', time: '9:05 am' },
					{ id: 'vittala-temple-and-the-stone-chariot', time: '9:20 am' },
					{ id: 'lotus-mahal-and-elephant-stables', time: '1:00 pm' },
					{ id: 'hazara-rama-temple', time: '2:25 pm' },
					{ id: 'royal-enclosure-and-mahanavami-dibba', time: '3:20 pm' },
					{ id: 'queens-bath', time: '5:00 pm' }
				]
			}
		]
	],
	essentials: [
		{
			title: 'Tickets',
			items: [
				'Vittala Temple: about ₹30–40 for Indians, ₹500–600 for other foreigners; free under 15.',
				'The Vittala ticket also covers the Zenana Enclosure, Lotus Mahal and Elephant Stables on the same day.',
				'Most other ruins are free, sunrise to sunset. Virupaksha has a nominal fee plus about ₹50 for a camera.',
				'Archaeological Museum, Kamalapura: closed Fridays.'
			]
		},
		{
			title: 'Getting around',
			items: [
				'Sacred Centre and riverside: on foot; no vehicle reaches the riverside trail.',
				'Royal Centre: bicycle (₹100–200), scooter (₹300–500) or a full-day auto (₹1,200–1,800).',
				'North bank: coracle ferry behind Virupaksha, then a scooter. The last ferry is about 5:30 pm.',
				'Vittala battery car from the parking: about ₹20–30 return.'
			]
		},
		{
			title: 'Stay safe',
			items: [
				'Climb hills in a group, never alone in the dark.',
				'No swimming in the river or at Sanapur Lake.',
				'Keep food hidden from monkeys; wear closed shoes and carry 2–3 litres of water.',
				'Hampi village is vegetarian and alcohol-free; carry some cash.'
			]
		}
	],
	note: 'Fees and timings are approximate (as of December 2026) and vary between sources; check at the counter. Stop positions are approximate.'
};

export default hampi;
