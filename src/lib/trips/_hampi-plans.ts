import type { PlanDay, Transport, Trip } from './types.ts';

// How to see Hampi in one to four days, on foot, by bicycle, by scooter or by auto. Distances are
// from OpenStreetMap data, and times allow 4 km/h on foot, 12 by bicycle, 25 by scooter and 20 by
// auto.

const brown = { light: '#a8551b', dark: '#e08a4e' };
const pink = { light: '#d6127e', dark: '#ff5cad' };
const blue = { light: '#1d6e8c', dark: '#5cc3e6' };
const green = { light: '#5b7a1f', dark: '#a9d05a' };

type Way = 'foot' | 'bicycle' | 'scooter' | 'auto';

const transports: (Transport & { id: Way })[] = [
	{ id: 'foot', name: 'On foot' },
	{ id: 'bicycle', name: 'Rented bicycle' },
	{ id: 'scooter', name: 'Rented scooter' },
	{ id: 'auto', name: 'Auto' }
];

/** The main sights in one day. Each way has its own stops. */
const inOneDay: Record<Way, PlanDay> = {
	foot: {
		title: 'Hampi in a day on foot',
		summary:
			'About 8 km between the stops, plus 2–3 km inside them · 2 hours of walking · no fare · leaves out Lotus Mahal and the Royal Centre · carry 3 litres of water',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				duration: '1 hr',
				travel: 'on foot from Hampi Bazaar, 0.5 km, 10 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:25 am',
				duration: '1 hr',
				travel: '0.3 km, 5 min. Breakfast in the bazaar afterwards'
			},
			{
				id: 'hampi-bazaar-and-nandi-monolith',
				time: '9:10 am',
				duration: '20 min',
				travel: '0.8 km down the bazaar, 12 min'
			},
			{
				id: 'kodandarama-temple-and-chakratirtha',
				time: '9:40 am',
				duration: '25 min',
				travel: '0.4 km to the river, 6 min'
			},
			{
				id: 'varaha-temple-sugrivas-cave-sita-saragu',
				time: '10:15 am',
				duration: '15 min',
				travel: '0.5 km along the river, 8 min'
			},
			{
				id: 'kings-balance',
				time: '10:40 am',
				duration: '10 min',
				travel: '0.5 km, 8 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '11:00 am',
				duration: '1.5 hr',
				travel: '0.4 km, 6 min'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '1:00 pm',
				duration: '40 min',
				travel: '1.6 km back along the trail, 25 min'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '3:30 pm',
				duration: '40 min',
				travel: '1 km to the bazaar, 15 min, for lunch and a rest at 2:00 pm; then 0.6 km, 10 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '4:15 pm',
				duration: '15 min',
				travel: '0.2 km, 4 min'
			},
			{
				id: 'badavilinga',
				time: '4:30 pm',
				duration: '10 min',
				travel: 'next door'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '4:50 pm',
				duration: '15 min',
				travel: '0.4 km, 7 min'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '5:10 pm',
				duration: '15 min',
				travel: '0.3 km, 5 min. Then 0.3 km up Hemakuta for sunset'
			}
		]
	},
	bicycle: {
		title: 'Hampi in a day by rented bicycle',
		summary:
			'About 21 km, 2 hours of riding, and 3 km on foot · bicycle about ₹100–250 a day · leaves out Malyavanta, the Octagonal Bath and the Underground Shiva Temple · carry 3 litres of water, as you ride through the midday heat',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				duration: '1 hr',
				travel: 'on foot from Hampi Bazaar, 0.5 km, 8 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:20 am',
				duration: '1 hr',
				travel: '0.2 km on foot, 4 min. Then breakfast, and collect the bicycle by 8:50 am'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '9:00 am',
				duration: '10 min',
				travel: '0.4 km by bicycle, 4 min. Leave the bicycle here for the next stop'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '9:15 am',
				duration: '10 min',
				travel: '0.2 km on foot, 4 min'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '9:35 am',
				duration: '30 min',
				travel: '0.3 km on foot, 5 min; then 0.6 km by bicycle, 5 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '10:10 am',
				duration: '15 min',
				travel: '0.2 km on foot, 4 min'
			},
			{
				id: 'badavilinga',
				time: '10:30 am',
				duration: '10 min',
				travel: 'next door'
			},
			{
				id: 'hazara-rama-temple',
				time: '11:00 am',
				duration: '30 min',
				travel: '0.2 km on foot, 4 min; then 2.3 km by bicycle, 14 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '11:35 am',
				duration: '1 hr',
				travel: '0.3 km on foot, 5 min'
			},
			{
				id: 'queens-bath',
				time: '1:45 pm',
				duration: '25 min',
				travel: '0.3 km on foot, 5 min; then 1.9 km by bicycle, 12 min, to Kamalapura for lunch; then 1.2 km by bicycle, 8 min'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '2:20 pm',
				duration: '50 min',
				travel: '1.1 km by bicycle, 8 min. Keep the ticket for Vittala'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '3:55 pm',
				duration: '1.25 hr',
				travel: '6.1 km by bicycle, 33 min, to the parking; then the battery car, 1 km. Afterwards, 8.2 km back to Hampi, 45 min, by about 6:05 pm'
			}
		]
	},
	scooter: {
		title: 'Hampi in a day by rented scooter',
		summary:
			'About 27 km, 70 min of riding · about ₹400–700 a day plus petrol, up to ₹1,000 in peak season',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				duration: '1 hr',
				travel: 'on foot from Hampi Bazaar, 0.5 km, 10 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:25 am',
				duration: '1 hr',
				travel: 'on foot, 10 min. Then breakfast, and collect the scooter by 8:55 am'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '9:00 am',
				duration: '10 min',
				travel: '0.4 km, 2 min. Leave the scooter here for the next stop'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '9:15 am',
				duration: '10 min',
				travel: 'on foot, 0.3 km, 5 min'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '9:35 am',
				duration: '30 min',
				travel: '0.4 km, 2 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '10:10 am',
				duration: '15 min',
				travel: '0.2 km, 1 min'
			},
			{
				id: 'badavilinga',
				time: '10:25 am',
				duration: '10 min',
				travel: 'next door, on foot'
			},
			{
				id: 'underground-shiva-temple',
				time: '10:45 am',
				duration: '15 min',
				travel: '2.4 km, 6 min'
			},
			{
				id: 'hazara-rama-temple',
				time: '11:05 am',
				duration: '30 min',
				travel: '0.8 km, 2 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '11:40 am',
				duration: '1 hr',
				travel: '0.3 km, 1 min'
			},
			{
				id: 'queens-bath',
				time: '12:45 pm',
				duration: '25 min',
				travel: '0.4 km, 2 min'
			},
			{
				id: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple',
				time: '2:00 pm',
				duration: '30 min',
				travel: '1.2 km to Kamalapura for lunch at 1:15 pm; then 1.4 km, 4 min'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '2:40 pm',
				duration: '50 min',
				travel: '2.5 km, 6 min. Keep the ticket for Vittala'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '3:55 pm',
				duration: '1.25 hr',
				travel: '6.1 km, 15 min, to the parking; then the battery car, 1 km'
			},
			{
				id: 'malyavanta-raghunatha',
				time: '5:30 pm',
				duration: '45 min',
				travel: '3.8 km, 10 min, for sunset. Then 7.1 km back to Hampi, 20 min, on dark roads'
			}
		]
	},
	auto: {
		title: 'Hampi in a day by auto',
		summary:
			'About 23 km by auto, 75 min of driving · auto for the day, 8:55 am to 5:40 pm: about ₹1,000–1,500, up to ₹2,000 in peak season · agree the price and the stops first',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				duration: '1 hr',
				travel: 'on foot from Hampi Bazaar, 10 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:25 am',
				duration: '1 hr',
				travel: 'on foot, 10 min. Breakfast in the bazaar afterwards'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '9:30 am',
				duration: '1.5 hr',
				travel: 'auto from the bazaar at 8:55 am, 8.2 km, 25 min; then the battery car, 1 km'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '11:35 am',
				duration: '1 hr',
				travel: 'auto, 6.1 km, 20 min. Bring your Vittala ticket'
			},
			{
				id: 'hazara-rama-temple',
				time: '12:40 pm',
				duration: '30 min',
				travel: 'auto, 0.3 km, 2 min'
			},
			{
				id: 'queens-bath',
				time: '2:10 pm',
				duration: '25 min',
				travel: 'auto to Kamalapura for lunch at 1:20 pm, 1.9 km; then 1.5 km back, 5 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '2:40 pm',
				duration: '1 hr',
				travel: 'auto, 0.4 km, 2 min'
			},
			{
				id: 'underground-shiva-temple',
				time: '3:45 pm',
				duration: '15 min',
				travel: 'auto, 1.1 km, 4 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '4:10 pm',
				duration: '15 min',
				travel: 'auto, 2.4 km, 8 min'
			},
			{
				id: 'badavilinga',
				time: '4:25 pm',
				duration: '10 min',
				travel: 'next door, on foot'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '4:40 pm',
				duration: '30 min',
				travel: 'auto, 0.2 km, 1 min'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '5:15 pm',
				duration: '10 min',
				travel: 'auto, 0.8 km, 3 min'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '5:30 pm',
				duration: '10 min',
				travel: 'auto, 0.2 km. Send the auto off here and walk up Hemakuta for sunset'
			}
		]
	}
};

/** The temples around Hampi Bazaar. */
const sacredCentre: Record<Way, PlanDay> = {
	foot: {
		title: 'Sacred Centre and Hampi Bazaar',
		summary:
			'About 7 km on foot · no fare · sunrise and sunset on Hemakuta',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				travel: 'from the bazaar, 0.5 km on foot, 8 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:20 am',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'hampi-bazaar-and-nandi-monolith',
				time: '9:50 am',
				travel: '0.8 km on foot, 15 min. Have breakfast in the bazaar first'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '10:50 am',
				travel: '0.9 km on foot, 15 min'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '11:15 am',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '11:45 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '3:00 pm',
				travel: '0.2 km on foot, 3 min. Lunch and a rest first'
			},
			{
				id: 'badavilinga',
				time: '3:30 pm',
				travel: 'next door'
			},
			{
				id: 'uddana-virabhadra-and-chandikeshwara',
				time: '3:55 pm',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'sister-stones',
				time: '4:55 pm',
				travel: '1.3 km on foot, 20 min. Afterwards, 1.2 km back up Hemakuta for sunset'
			}
		]
	},
	bicycle: {
		title: 'Sacred Centre and Hampi Bazaar',
		summary:
			'About 6 km by bicycle and 4 km on foot · bicycle about ₹100–250 a day · sunrise and sunset on Hemakuta',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				travel: 'from the bazaar, 0.5 km on foot, 8 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:20 am',
				travel: '0.2 km on foot, 4 min'
			},
			{
				id: 'hampi-bazaar-and-nandi-monolith',
				time: '9:35 am',
				travel: '0.8 km on foot, 13 min. Have breakfast in the bazaar first'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '10:35 am',
				travel: '0.5 km on foot, 8 min; then 0.4 km by bicycle, 4 min. Pick up the bicycle at the bazaar'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '11:00 am',
				travel: '0.2 km on foot, 4 min'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '11:30 am',
				travel: '0.2 km on foot, 4 min; then 0.2 km by bicycle, 4 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '3:00 pm',
				travel: '0.6 km by bicycle, 5 min, to the bazaar for lunch and a rest from the heat; then 0.8 km by bicycle, 6 min'
			},
			{
				id: 'badavilinga',
				time: '3:30 pm',
				travel: 'next door'
			},
			{
				id: 'uddana-virabhadra-and-chandikeshwara',
				time: '3:55 pm',
				travel: '1.3 km by bicycle, 9 min'
			},
			{
				id: 'sister-stones',
				time: '4:50 pm',
				travel: '1.6 km by bicycle, 11 min. Afterwards, 1.1 km back for sunset on Hemakuta'
			}
		]
	},
	scooter: {
		title: 'Sacred Centre and Hampi Bazaar',
		summary:
			'About 7 km by scooter and 3 km on foot · scooter about ₹400–700 a day plus petrol · sunrise and sunset on Hemakuta',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				travel: 'from the bazaar, 0.5 km on foot, 8 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:20 am',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'hampi-bazaar-and-nandi-monolith',
				time: '9:50 am',
				travel: '0.8 km on foot, 15 min. Have breakfast in the bazaar first'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '10:55 am',
				travel: '0.8 km on foot, 15 min; then 0.4 km by scooter, 2 min. Pick up the scooter at the bazaar'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '11:20 am',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '11:45 am',
				travel: '0.4 km by scooter, 2 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '3:00 pm',
				travel: '0.2 km by scooter, 2 min. Lunch and a rest first'
			},
			{
				id: 'badavilinga',
				time: '3:30 pm',
				travel: 'next door'
			},
			{
				id: 'uddana-virabhadra-and-chandikeshwara',
				time: '3:50 pm',
				travel: '0.7 km by scooter, 2 min'
			},
			{
				id: 'sister-stones',
				time: '4:40 pm',
				travel: '4.1 km by scooter, 10 min. The road loops round. Afterwards, 1.1 km back for sunset on Hemakuta'
			}
		]
	},
	auto: {
		title: 'Sacred Centre and Hampi Bazaar',
		summary:
			'About 7 km by auto and 3 km on foot · auto from about 10:45 am: ask for a half-day price, less than the ₹1,000–1,500 for a full day · sunrise and sunset on Hemakuta',
		color: brown,
		stops: [
			{
				id: 'hemakuta-hill',
				time: '6:15 am',
				travel: 'from the bazaar, 0.5 km on foot, 8 min'
			},
			{
				id: 'virupaksha-temple',
				time: '7:20 am',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'hampi-bazaar-and-nandi-monolith',
				time: '9:50 am',
				travel: '0.8 km on foot, 15 min. Have breakfast in the bazaar first'
			},
			{
				id: 'sasivekalu-ganesha',
				time: '10:55 am',
				travel: '0.8 km on foot, 15 min; then 0.4 km by auto, 2 min. Pick up the auto at the bazaar'
			},
			{
				id: 'kadalekalu-ganesha',
				time: '11:20 am',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'krishna-temple-and-krishna-bazaar',
				time: '11:45 am',
				travel: '0.4 km by auto, 2 min'
			},
			{
				id: 'lakshmi-narasimha',
				time: '3:00 pm',
				travel: '0.2 km by auto, 2 min. Lunch and a rest first'
			},
			{
				id: 'badavilinga',
				time: '3:30 pm',
				travel: 'next door'
			},
			{
				id: 'uddana-virabhadra-and-chandikeshwara',
				time: '3:50 pm',
				travel: '0.7 km by auto, 2 min'
			},
			{
				id: 'sister-stones',
				time: '4:45 pm',
				travel: '4.1 km by auto, 15 min. The road loops round. Afterwards, 1.1 km back for sunset on Hemakuta'
			}
		]
	}
};

/** Along the river to Vittala. No vehicle reaches the trail, so all three walk it. */
const riverside: Record<Way, PlanDay> = {
	foot: {
		title: 'Matanga sunrise and the riverside trail',
		summary:
			'About 10 km on foot · no fare · carry 3 litres of water and lunch',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:25 am',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'kodandarama-temple-and-chakratirtha',
				time: '8:35 am',
				travel: '0.6 km on foot, 9 min'
			},
			{
				id: 'coracle-ride',
				time: '9:20 am',
				travel: 'from the river bank here'
			},
			{
				id: 'yantrodharaka-anjaneya',
				time: '9:55 am',
				travel: '0.1 km on foot, 2 min'
			},
			{
				id: 'varaha-temple-sugrivas-cave-sita-saragu',
				time: '10:25 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'old-bridge-pillars-and-purandara-mandapa',
				time: '11:05 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'kings-balance',
				time: '11:30 am',
				travel: '0.1 km on foot, 2 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '11:55 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'vittala-bazaar-and-tank',
				time: '2:05 pm',
				travel: '0.6 km on foot, 9 min'
			},
			{
				id: 'talarigatta-gate-and-gejjala-mandapa',
				time: '3:15 pm',
				travel: '1.2 km on foot, 20 min. Rest and have a snack first. Afterwards, 3.4 km back to Hampi on foot, 55 min'
			}
		]
	},
	bicycle: {
		title: 'Matanga sunrise and the riverside trail',
		summary:
			'About 10 km on foot, as nothing with wheels reaches the riverside · no bicycle needed today · carry 3 litres of water, breakfast and lunch',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:30 am',
				travel: '0.7 km on foot, 11 min'
			},
			{
				id: 'kodandarama-temple-and-chakratirtha',
				time: '9:10 am',
				travel: '0.6 km on foot, 10 min. Eat the breakfast you brought first'
			},
			{
				id: 'coracle-ride',
				time: '10:00 am',
				travel: 'from the river bank here'
			},
			{
				id: 'yantrodharaka-anjaneya',
				time: '10:35 am',
				travel: '0.1 km on foot, 3 min'
			},
			{
				id: 'varaha-temple-sugrivas-cave-sita-saragu',
				time: '11:05 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'old-bridge-pillars-and-purandara-mandapa',
				time: '11:45 am',
				travel: '0.4 km on foot, 7 min'
			},
			{
				id: 'kings-balance',
				time: '12:55 pm',
				travel: '0.1 km on foot, 2 min. Eat the lunch you brought first'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '1:20 pm',
				duration: '1.75 hr',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'vittala-bazaar-and-tank',
				time: '3:15 pm',
				travel: '0.6 km on foot, 9 min'
			},
			{
				id: 'talarigatta-gate-and-gejjala-mandapa',
				time: '3:55 pm',
				travel: '1.2 km on foot, 18 min. Afterwards, 3.4 km back to Hampi on foot, 55 min'
			}
		]
	},
	scooter: {
		title: 'Matanga sunrise and the riverside trail',
		summary:
			'About 7 km on foot, as no vehicle reaches the riverside, then 16 km by scooter after lunch · scooter about ₹400–700 a day plus petrol',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:25 am',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'kodandarama-temple-and-chakratirtha',
				time: '8:35 am',
				travel: '0.6 km on foot, 9 min'
			},
			{
				id: 'coracle-ride',
				time: '9:20 am',
				travel: 'from the river bank here'
			},
			{
				id: 'yantrodharaka-anjaneya',
				time: '9:55 am',
				travel: '0.1 km on foot, 2 min'
			},
			{
				id: 'varaha-temple-sugrivas-cave-sita-saragu',
				time: '10:25 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'old-bridge-pillars-and-purandara-mandapa',
				time: '11:05 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'kings-balance',
				time: '11:30 am',
				travel: '0.1 km on foot, 2 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '1:45 pm',
				duration: '1.75 hr',
				travel: '1.7 km on foot, 30 min; then 8.2 km by scooter, 20 min. Lunch in the bazaar in between. Take the battery car from the parking'
			},
			{
				id: 'vittala-bazaar-and-tank',
				time: '3:40 pm',
				travel: '0.6 km on foot, 9 min'
			},
			{
				id: 'talarigatta-gate-and-gejjala-mandapa',
				time: '4:15 pm',
				travel: '0.6 km on foot, 9 min; then 0.5 km by scooter, 2 min. Afterwards, 7.7 km back to Hampi'
			}
		]
	},
	auto: {
		title: 'Matanga sunrise and the riverside trail',
		summary:
			'About 6 km on foot, as no vehicle reaches the riverside, then 8 km back by auto · about ₹200–350 one way, our estimate: arrange the pickup beforehand',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:25 am',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'kodandarama-temple-and-chakratirtha',
				time: '8:35 am',
				travel: '0.6 km on foot, 9 min'
			},
			{
				id: 'coracle-ride',
				time: '9:20 am',
				travel: 'from the river bank here'
			},
			{
				id: 'yantrodharaka-anjaneya',
				time: '9:55 am',
				travel: '0.1 km on foot, 2 min'
			},
			{
				id: 'varaha-temple-sugrivas-cave-sita-saragu',
				time: '10:25 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'old-bridge-pillars-and-purandara-mandapa',
				time: '11:05 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'kings-balance',
				time: '11:30 am',
				travel: '0.1 km on foot, 2 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '11:55 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'vittala-bazaar-and-tank',
				time: '2:05 pm',
				travel: '0.6 km on foot, 9 min'
			},
			{
				id: 'talarigatta-gate-and-gejjala-mandapa',
				time: '3:15 pm',
				travel: '1.2 km on foot, 20 min. Rest and have a snack first. Afterwards, 7.7 km back to Hampi by auto, 25 min'
			}
		]
	}
};

/** The palaces and the road to Kamalapura. */
const royalCentre: Record<Way, PlanDay> = {
	foot: {
		title: 'Royal Centre and Zenana',
		summary:
			'About 11 km on foot · no fare · little shade: carry 3 litres of water · leaves out Pattabhirama and Malyavanta',
		color: blue,
		stops: [
			{
				id: 'underground-shiva-temple',
				time: '7:15 am',
				travel: 'from the bazaar, 2.2 km on foot, 35 min'
			},
			{
				id: 'hazara-rama-temple',
				time: '8:00 am',
				travel: '0.9 km on foot, 15 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '8:50 am',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'queens-bath',
				time: '10:30 am',
				travel: '0.5 km on foot, 8 min'
			},
			{
				id: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple',
				time: '11:35 am',
				travel: '1.4 km on foot, 25 min'
			},
			{
				id: 'archaeological-museum-kamalapura',
				time: '1:50 pm',
				travel: '1 km on foot, 15 min. Lunch in Kamalapura first'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '3:20 pm',
				travel: '2 km on foot, 30 min. Afterwards, 2.6 km back to Hampi, 40 min'
			}
		]
	},
	bicycle: {
		title: 'Royal Centre and Zenana',
		summary:
			'About 13 km by bicycle and 1 km on foot · bicycle about ₹100–250 a day · back by about 4:50 pm · leaves out Malyavanta, as you would ride 7 km back in the dark',
		color: blue,
		stops: [
			{
				id: 'underground-shiva-temple',
				time: '7:15 am',
				travel: 'from the bazaar, 2.1 km by bicycle, 13 min'
			},
			{
				id: 'hazara-rama-temple',
				time: '7:55 am',
				travel: '0.8 km by bicycle, 6 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '8:45 am',
				travel: '0.3 km on foot, 5 min'
			},
			{
				id: 'queens-bath',
				time: '10:30 am',
				travel: '0.3 km on foot, 5 min; then 0.8 km by bicycle, 6 min'
			},
			{
				id: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple',
				time: '11:20 am',
				travel: '1.4 km by bicycle, 9 min'
			},
			{
				id: 'archaeological-museum-kamalapura',
				time: '1:15 pm',
				travel: '1 km by bicycle, 7 min. Lunch in Kamalapura first'
			},
			{
				id: 'pattabhirama-temple',
				time: '2:25 pm',
				travel: '0.7 km by bicycle, 6 min'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '3:15 pm',
				travel: '2.9 km by bicycle, 17 min. Afterwards, 2.9 km back to Hampi, 17 min'
			}
		]
	},
	scooter: {
		title: 'Royal Centre and Zenana',
		summary:
			'About 21 km by scooter · scooter about ₹400–700 a day plus petrol · sunset at Malyavanta',
		color: blue,
		stops: [
			{
				id: 'underground-shiva-temple',
				time: '7:25 am',
				travel: 'from the bazaar, 2.1 km by scooter, 5 min'
			},
			{
				id: 'hazara-rama-temple',
				time: '8:00 am',
				travel: '0.8 km by scooter, 2 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '8:50 am',
				travel: '0.3 km by scooter, 2 min'
			},
			{
				id: 'queens-bath',
				time: '10:25 am',
				travel: '0.4 km by scooter, 2 min'
			},
			{
				id: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple',
				time: '11:10 am',
				travel: '1.4 km by scooter, 3 min'
			},
			{
				id: 'archaeological-museum-kamalapura',
				time: '2:00 pm',
				travel: '1 km by scooter, 2 min. Lunch in Kamalapura first'
			},
			{
				id: 'pattabhirama-temple',
				time: '3:05 pm',
				travel: '0.7 km by scooter, 2 min'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '3:45 pm',
				travel: '3.2 km by scooter, 8 min'
			},
			{
				id: 'malyavanta-raghunatha',
				time: '5:10 pm',
				travel: '4.3 km by scooter, 10 min. Afterwards, 7.1 km back to Hampi in the dark, 20 min'
			}
		]
	},
	auto: {
		title: 'Royal Centre and Zenana',
		summary:
			'About 21 km by auto · auto for the day, about ₹1,000–1,500, up to ₹2,000 in peak season · sunset at Malyavanta',
		color: blue,
		stops: [
			{
				id: 'underground-shiva-temple',
				time: '7:30 am',
				travel: 'from the bazaar, 2.1 km by auto, 6 min'
			},
			{
				id: 'hazara-rama-temple',
				time: '8:05 am',
				travel: '0.8 km by auto, 2 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '8:55 am',
				travel: '0.3 km by auto, 2 min'
			},
			{
				id: 'queens-bath',
				time: '10:30 am',
				travel: '0.4 km by auto, 2 min'
			},
			{
				id: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple',
				time: '11:15 am',
				travel: '1.4 km by auto, 4 min'
			},
			{
				id: 'archaeological-museum-kamalapura',
				time: '2:00 pm',
				travel: '1 km by auto, 3 min. Lunch in Kamalapura first'
			},
			{
				id: 'pattabhirama-temple',
				time: '3:05 pm',
				travel: '0.7 km by auto, 2 min'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '3:45 pm',
				travel: '3.2 km by auto, 10 min'
			},
			{
				id: 'malyavanta-raghunatha',
				time: '5:15 pm',
				travel: '4.3 km by auto, 15 min. Afterwards, 7.1 km back to Hampi in the dark, 25 min'
			}
		]
	}
};

/** Across the river by ferry: by road it is 23 km from Hampi. */
const northBank: Record<Way, PlanDay> = {
	foot: {
		title: 'North bank: Anegundi and Kishkindha',
		summary:
			'About 13 km on foot · ferries about ₹20–50 each · leaves out Sanapur Lake · check that the Talarigatta ferry is running before you set out',
		color: green,
		stops: [
			{
				id: 'anjanadri-hill',
				time: '7:55 am',
				travel: '0.7 km on foot to the first ferry, about 7 am; then 2.6 km on foot, 40 min. For sunrise, stay on the north bank the night before'
			},
			{
				id: 'pampa-sarovar',
				time: '10:05 am',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'anegundi-village',
				time: '11:40 am',
				travel: '3.2 km on foot, 50 min'
			},
			{
				id: 'chintamani-and-nava-brindavana',
				time: '2:10 pm',
				travel: '0.9 km on foot, 15 min. Lunch in Anegundi first. Afterwards, 0.9 km to the Talarigatta ferry, then 4.3 km back to Hampi, 1 hr 20 min in all'
			}
		]
	},
	bicycle: {
		title: 'North bank: Anegundi and Kishkindha',
		summary:
			'About 22 km by bicycle on the north bank, 2 hours of riding · bicycle about ₹100–250 a day · ferry about ₹20–50 each way, a little extra for the bicycle, last one about 5:30 pm',
		color: green,
		stops: [
			{
				id: 'anjanadri-hill',
				time: '7:55 am',
				travel: '0.7 km on foot to the first ferry, about 7 am; then 3.8 km by bicycle, 22 min. Take the bicycle on the ferry for a little extra, or hire one on the north bank'
			},
			{
				id: 'pampa-sarovar',
				time: '10:05 am',
				travel: '0.7 km by bicycle, 6 min'
			},
			{
				id: 'anegundi-village',
				time: '11:10 am',
				travel: '3.2 km by bicycle, 19 min'
			},
			{
				id: 'chintamani-and-nava-brindavana',
				time: '1:35 pm',
				travel: '0.9 km by bicycle, 7 min. Lunch in Anegundi first'
			},
			{
				id: 'sanapur-lake',
				time: '3:55 pm',
				duration: '45 min',
				travel: '9 km by bicycle, 47 min. Leave by 4:40 pm for the last ferry, about 5:30 pm: 4.4 km back to it, 25 min'
			}
		]
	},
	scooter: {
		title: 'North bank: Anegundi and Kishkindha',
		summary:
			'About 23 km by scooter on the north bank · scooter about ₹400–700 a day plus petrol · ferry about ₹20–50 each way, last one about 5:30 pm',
		color: green,
		stops: [
			{
				id: 'anjanadri-hill',
				time: '7:25 am',
				travel: '0.7 km on foot to the first ferry, about 7 am; then 3.8 km by scooter, 9 min. Rent the scooter on the north bank. For sunrise, stay on the north bank the night before'
			},
			{
				id: 'pampa-sarovar',
				time: '9:30 am',
				travel: '0.7 km by scooter, 2 min'
			},
			{
				id: 'anegundi-village',
				time: '10:25 am',
				travel: '3.8 km by scooter, 9 min'
			},
			{
				id: 'chintamani-and-nava-brindavana',
				time: '2:00 pm',
				travel: '0.9 km by scooter, 2 min. Lunch in Anegundi first'
			},
			{
				id: 'sanapur-lake',
				time: '3:55 pm',
				duration: '45 min',
				travel: '9 km by scooter, 25 min. Leave in time for the last ferry, about 5:30 pm: 4.3 km back to it'
			}
		]
	},
	auto: {
		title: 'North bank: Anegundi and Kishkindha',
		summary:
			'About 23 km by auto on the north bank · auto for the day, about ₹1,000–2,000 · ferry about ₹20–50 each way, last one about 5:30 pm',
		color: green,
		stops: [
			{
				id: 'anjanadri-hill',
				time: '7:30 am',
				travel: '0.7 km on foot to the first ferry, about 7 am; then 3.8 km by auto, 15 min. Hire the auto on the north bank. For sunrise, stay on the north bank the night before'
			},
			{
				id: 'pampa-sarovar',
				time: '9:35 am',
				travel: '0.7 km by auto, 2 min'
			},
			{
				id: 'anegundi-village',
				time: '10:35 am',
				travel: '3.8 km by auto, 15 min'
			},
			{
				id: 'chintamani-and-nava-brindavana',
				time: '2:00 pm',
				travel: '0.9 km by auto, 3 min. Lunch in Anegundi first'
			},
			{
				id: 'sanapur-lake',
				time: '4:00 pm',
				duration: '45 min',
				travel: '9 km by auto, 30 min. Leave in time for the last ferry, about 5:30 pm: 4.3 km back to it'
			}
		]
	}
};

/** The second of two days. Vittala and the Zenana Enclosure share a same-day ticket. */
const riversideAndRoyal: Record<Way, PlanDay> = {
	foot: {
		title: 'Matanga sunrise, Vittala and the Royal Centre',
		summary:
			'About 12 km on foot, a long and tiring day · no fare · carry 3 litres of water and lunch',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:25 am',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'kings-balance',
				time: '8:45 am',
				travel: '1.3 km on foot, 20 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '9:10 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '12:30 pm',
				travel: '3.3 km on foot, 50 min. Bring lunch with you. Same ticket as Vittala'
			},
			{
				id: 'hazara-rama-temple',
				time: '1:55 pm',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '2:45 pm',
				travel: '0.3 km on foot, 4 min'
			},
			{
				id: 'queens-bath',
				time: '4:25 pm',
				travel: '0.5 km on foot, 8 min. Afterwards, 3.4 km back to Hampi, 55 min'
			}
		]
	},
	bicycle: {
		title: 'Matanga sunrise, Vittala and the Royal Centre',
		summary:
			'About 11 km by bicycle and 7 km on foot · bicycle about ₹100–250 a day · carry breakfast · a long and tiring day, back by about 6:15 pm',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:30 am',
				travel: '0.7 km on foot, 11 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '9:25 am',
				travel: '1.6 km on foot along the river, 25 min. Eat the breakfast you brought first'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '12:15 pm',
				travel: '2.1 km on foot back to the bazaar, 32 min; then 3 km by bicycle, 18 min. Same ticket as Vittala'
			},
			{
				id: 'hazara-rama-temple',
				time: '2:40 pm',
				travel: '2.2 km by bicycle, 14 min, to Kamalapura for lunch; then 1.9 km by bicycle, 12 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '3:30 pm',
				travel: '0.3 km on foot, 5 min'
			},
			{
				id: 'queens-bath',
				time: '5:15 pm',
				travel: '0.3 km on foot, 5 min; then 0.8 km by bicycle, 6 min. Afterwards, 3.3 km back to Hampi, 18 min'
			}
		]
	},
	scooter: {
		title: 'Matanga sunrise, Vittala and the Royal Centre',
		summary:
			'About 19 km by scooter and 3 km on foot · scooter about ₹400–700 a day plus petrol · a long day',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:25 am',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '9:30 am',
				travel: '1 km on foot, 15 min; then 8.2 km by scooter, 20 min. Breakfast in the bazaar in between. Take the battery car from the parking'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '12:40 pm',
				travel: '6.1 km by scooter, 15 min. Lunch on the way in Kamalapura. Same ticket as Vittala'
			},
			{
				id: 'hazara-rama-temple',
				time: '2:00 pm',
				travel: '0.3 km by scooter, 2 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '2:50 pm',
				travel: '0.3 km by scooter, 2 min'
			},
			{
				id: 'queens-bath',
				time: '4:25 pm',
				travel: '0.4 km by scooter, 2 min. Afterwards, 3.3 km back to Hampi, 8 min'
			}
		]
	},
	auto: {
		title: 'Matanga sunrise, Vittala and the Royal Centre',
		summary:
			'About 4 km on foot to Vittala, then 10 km by auto · about ₹1,000–1,500 for the day: ask for less, as you start at the Vittala parking · a long day',
		color: pink,
		stops: [
			{
				id: 'matanga-hill',
				time: '5:45 am',
				travel: '1.6 km on foot, 45 min with the climb: leave by 5 am with a torch'
			},
			{
				id: 'achyutaraya-temple-and-sule-bazaar',
				time: '7:25 am',
				travel: '0.7 km on foot, 10 min'
			},
			{
				id: 'kings-balance',
				time: '8:45 am',
				travel: '1.3 km on foot, 20 min'
			},
			{
				id: 'vittala-temple-and-the-stone-chariot',
				time: '9:10 am',
				travel: '0.4 km on foot, 6 min'
			},
			{
				id: 'lotus-mahal-and-elephant-stables',
				time: '12:35 pm',
				travel: '6.1 km by auto, 20 min. Meet the auto at the Vittala parking, and have lunch on the way in Kamalapura. Same ticket as Vittala'
			},
			{
				id: 'hazara-rama-temple',
				time: '1:55 pm',
				travel: '0.3 km by auto, 2 min'
			},
			{
				id: 'royal-enclosure-and-mahanavami-dibba',
				time: '2:45 pm',
				travel: '0.3 km by auto, 2 min'
			},
			{
				id: 'queens-bath',
				time: '4:20 pm',
				travel: '0.4 km by auto, 2 min. Afterwards, 3.3 km back to Hampi, 10 min'
			}
		]
	}
};

export const hampiPlans: Trip['plans'] = transports.flatMap((transport) => {
	const by = transport.id;
	return [
		{ transport, days: [inOneDay[by]] },
		{ transport, days: [sacredCentre[by], riversideAndRoyal[by]] },
		{ transport, days: [sacredCentre[by], riverside[by], royalCentre[by]] },
		{ transport, days: [sacredCentre[by], riverside[by], royalCentre[by], northBank[by]] }
	];
});
