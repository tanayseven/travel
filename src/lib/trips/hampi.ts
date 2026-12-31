import { hampiPlans } from './_hampi-plans.ts';
import { hampiRules } from './_hampi-rules.ts';
import type { Trip } from './types.ts';

const hampi: Trip = {
	slug: 'hampi',
	name: 'Hampi',
	region: 'Karnataka, India',
	description: 'The ruins of the Vijayanagara capital, zone by zone, in one to four days.',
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
					guide: [
						'Start here to understand how old Hampi is as a sacred place. Long before the Vijayanagara kings founded their capital in 1336, pilgrims were climbing this sloping sheet of granite. The shrines scattered over it are plain and compact, with stepped roofs built up in flat layers of stone, quite unlike the tall carved towers you will see later.',
						'Look for the temples with three sanctums opening off one shared hall. As you walk, notice the shallow steps and post holes cut straight into the rock. From the top, Virupaksha Temple lies just below you to the north, the bazaar runs away to the east, and boulder hills fill the horizon.'
					],
					highlights: [
						{ name: 'Triple-shrined temples', detail: 'Three sanctums opening off one shared hall, under stepped stone roofs.' },
						{ name: 'Two-storey gateway', detail: 'On the north side, framing the Virupaksha tower.' },
						{ name: 'Rock-cut details', detail: 'Shallow steps and post holes cut straight into the granite.' },
						{ name: 'The view', detail: 'Virupaksha below, the bazaar to the east and boulder hills all round.' }
					],
					photos: [
						{
							file: 'hemakuta-hill-view-to-virupaksha.jpg',
							width: 960,
							height: 720,
							caption: 'Looking down on Virupaksha Temple from Hemakuta Hill.',
							credit: 'Indiancorrector',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_Main.jpg'
						},
						{
							file: 'hemakuta-hill-shrines-1856.jpg',
							width: 960,
							height: 720,
							caption: 'The hill’s stepped-roof shrines, photographed in 1856.',
							credit: 'Alexander Greenlaw',
							source:
								'https://commons.wikimedia.org/wiki/File:Shiva_Temples_at_Hemakuta_Hill_1856_photo.jpg'
						}
					],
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
					guide: [
						'This is the heart of Hampi, and it never fell silent. When the city was sacked after the battle of Talikota in 1565, most temples were abandoned, but worship here carried on. Virupaksha is a form of Shiva, and the local goddess Pampa is his consort. Her name is an old name for the river, and Hampi is thought to come from it.',
						'Pass under the great gateway and you enter a long courtyard, then a second, smaller gateway leading to the inner court. The pillared hall ahead has rearing lion-like beasts called yalis on its columns. Look up at the painted ceiling, where you can find the wedding of Shiva and Pampa and a procession carrying the sage Vidyaranya. The marriage of the two deities is still celebrated here every year.'
					],
					highlights: [
						{ name: 'East gopuram', detail: 'The great entrance tower, about 50 m tall.' },
						{ name: 'Painted ceiling', detail: 'The wedding of Shiva and Pampa, and the procession of the sage Vidyaranya.' },
						{ name: 'Yali pillars', detail: 'Rearing lion-like beasts on the columns of the main hall.' },
						{ name: 'Inverted shadow', detail: 'An upside-down image of the tower, projected through a slit in a back chamber.' },
						{ name: 'Two courtyards', detail: 'A long outer court, then a smaller gateway to the inner one.' }
					],
					photos: [
						{
							file: 'virupaksha-temple-gopuram.jpg',
							width: 960,
							height: 1280,
							caption: 'The east gopuram at dusk.',
							credit: 'Anishkum',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_2025.jpg'
						},
						{
							file: 'virupaksha-temple-inverted-shadow.jpg',
							width: 960,
							height: 1280,
							caption: 'The upside-down image of the tower on a dark chamber wall.',
							credit: 'A. Murali',
							source:
								'https://commons.wikimedia.org/wiki/File:Sri_Virupaksha_Temple,_Hampi,_Karnataka_06.jpg'
						}
					],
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
					guide: [
						'Imagine this road crowded with merchants. Travellers from Portugal and Persia wrote with astonishment about the markets of Vijayanagara, where precious stones, cloth, flowers and horses changed hands in the open. The long rows of stone pavilions on both sides are what remains, and some were once two storeys high.',
						'People lived and traded in these pavilions until recent times, when the street was cleared to protect the monument. Walk to the far end and the crowds thin out. The Nandi there, the bull who carries Shiva, is carved from a single boulder and looks back along the whole length of the street towards his master. Rough and weathered, he is known locally as Yeduru Basavanna. Steps nearby lead over the rise towards Achyutaraya Temple.'
					],
					highlights: [
						{ name: 'Stone pavilions', detail: 'Long rows of market stalls on both sides, some once two storeys high.' },
						{ name: 'Monolithic Nandi', detail: 'A huge bull cut from one boulder, at the far east end.' },
						{ name: 'The long view', detail: 'The whole street, lined up with the Virupaksha tower.' },
						{ name: 'Steps to Achyutaraya', detail: 'The path over the rise, near the Nandi.' }
					],
					photos: [
						{
							file: 'hampi-bazaar-and-nandi-monolith-street-1923.jpg',
							width: 960,
							height: 582,
							caption: 'The bazaar street and the Virupaksha gopuram in 1923.',
							credit: 'Georg Morgenstierne',
							source:
								'https://commons.wikimedia.org/wiki/File:NO-NB_BLDSA_GM2a57n.jpg'
						}
					],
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
					guide: [
						'The story behind the snake is a favourite in India. Ganesha loved food, and one day he ate so much that his stomach was ready to burst. He caught a snake and tied it round his belly like a belt to hold it together. You can see the snake clearly in the carving.',
						'An inscription nearby says the pavilion was put up in 1506 by a trader from Chandragiri, in today’s Andhra Pradesh, in memory of a Vijayanagara king. Walk round to the back of the statue if you can. The carving there suggests a female figure, often explained as Ganesha’s mother, Parvati, with the child sitting in her lap.'
					],
					highlights: [
						{ name: 'The snake belt', detail: 'Tied round Ganesha’s belly to stop it bursting.' },
						{ name: 'The back of the statue', detail: 'A carved female figure, often explained as his mother, Parvati.' },
						{ name: 'Open pavilion', detail: 'Plain square pillars, put up in 1506.' }
					],
					photos: [
						{
							file: 'sasivekalu-ganesha-pavilion.jpg',
							width: 895,
							height: 567,
							caption: 'The Ganesha inside his open pavilion, on a faded print.',
							credit: 'Bhaskaranaidu',
							source:
								'https://commons.wikimedia.org/wiki/File:Sasivakallu_ganapati.jpg'
						}
					],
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
					guide: [
						'From outside, the shrine looks modest. Step into the open hall first and take in the pillars, which are unusually tall and slim for Hampi, with small scenes of gods, dancers and animals carved on every face. Then look into the dark sanctum, where the giant Ganesha almost fills the room.',
						'The statue was carved where the boulder stood, and the walls were raised around it afterwards. Part of the belly has been broken. A common explanation is that raiders smashed it in search of hidden treasure. The hall opens towards the valley, and it is a fine place to rest in the shade and look out over the ruins below.'
					],
					highlights: [
						{ name: 'The giant Ganesha', detail: '4.5 m tall and carved from a single boulder.' },
						{ name: 'Broken belly', detail: 'Commonly blamed on raiders looking for treasure.' },
						{ name: 'Slender pillars', detail: 'Unusually tall, with small carved scenes on every face.' },
						{ name: 'Valley view', detail: 'The hall looks over the ruins below.' }
					],
					photos: [
						{
							file: 'kadalekalu-ganesha-hall-1856.jpg',
							width: 960,
							height: 720,
							caption: 'The hall and its tall, slim pillars in 1856.',
							credit: 'Alexander Greenlaw',
							source:
								'https://commons.wikimedia.org/wiki/File:Ganesha_Shrine_1856_photo.jpg'
						}
					],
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
					guide: [
						'This temple is a victory monument. Krishnadevaraya, the most celebrated of the Vijayanagara kings, captured the fort of Udayagiri from the Gajapati rulers of Odisha, and brought home an image of the child Krishna. He built this temple to house it. The story is recorded on a tall inscribed slab standing in the courtyard. The image itself is no longer here, and a surviving part of it is kept in the museum in Chennai.',
						'At the entrance, look for the carved elephants beside the steps, and for the battle scenes in the plaster of the gateway tower. Inside, pillars show the ten forms of Vishnu. Then cross the road and go down to the old market street, where fields and banana plants now grow beside the ruined pavilions, and follow it to the stepped tank.'
					],
					highlights: [
						{ name: 'Battle scenes', detail: 'Soldiers and horses in the plaster of the gateway tower.' },
						{ name: 'Inscribed slab', detail: 'The king’s own record of his victory, in the courtyard.' },
						{ name: 'Carved elephants', detail: 'Beside the entrance steps.' },
						{ name: 'Ten forms of Vishnu', detail: 'On the pillars inside.' },
						{ name: 'Stepped tank', detail: 'Halfway along the old bazaar across the road, with a central pavilion.' }
					],
					photos: [
						{
							file: 'krishna-temple-and-krishna-bazaar-gateway-1868.jpg',
							width: 833,
							height: 712,
							caption: 'The ruined gateway tower in 1868.',
							credit: 'Edmund Lyon',
							source:
								'https://commons.wikimedia.org/wiki/File:Ruins_of_Bala_Krishna_Temple_Vijayanagara_Hampi_1868_Edmund_Lyon_photo.jpg'
						},
						{
							file: 'krishna-temple-and-krishna-bazaar-tank-1856.jpg',
							width: 960,
							height: 720,
							caption: 'The temple tank and its pavilion in 1856.',
							credit: 'Alexander Greenlaw',
							source:
								'https://commons.wikimedia.org/wiki/File:Krishna_Temple_Tank_and_Shrine,_Hemakuta_Hill_1856_photo.jpg'
						}
					],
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
					guide: [
						'Few sculptures in Hampi have such presence. Narasimha is the form of Vishnu that is half man and half lion, who appeared to save his young devotee Prahlada from a tyrant. Here he sits cross-legged with bulging eyes and a wide mouth, sheltered by the hoods of the serpent Shesha. Above them is an arch topped by a lion-like face.',
						'Many visitors call the statue Ugra Narasimha, the fierce one. But with Lakshmi seated on his knee, he was originally shown in his calm and generous form. Her figure was broken away, and the damage is usually blamed on the sack of the city in 1565. Look carefully behind his waist and you may still find her hand resting there, a small and moving detail.'
					],
					highlights: [
						{ name: 'The face', detail: 'Bulging eyes and a wide lion’s mouth.' },
						{ name: 'Seven-headed serpent', detail: 'Its hoods shelter the statue.' },
						{ name: 'Lakshmi’s hand', detail: 'All that is left of her, resting on his back.' },
						{ name: 'The arch', detail: 'Topped by a lion-like face.' }
					],
					photos: [
						{
							file: 'lakshmi-narasimha-statue.jpg',
							width: 960,
							height: 1280,
							caption: 'Narasimha under the hoods of the serpent.',
							credit: 'Jaganeddala',
							source:
								'https://commons.wikimedia.org/wiki/File:Ugra_Narsimha_Statue,_Hampi.jpg'
						}
					],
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
						'A 3 m Shiva linga standing in water from an ancient channel. Legend says a poor peasant woman (badava) had it made. Priests have long climbed onto it to perform the daily worship.',
					guide: [
						'The linga stands in a small, roofless chamber right beside Lakshmi Narasimha. It is carved from a single block of black stone and is one of the largest in Hampi. Look for the three lines cut into its face, which represent the three eyes of Shiva.',
						'The floor stays under water because a channel from the days of the empire runs through the shrine. Followers link this to the story of the river Ganga, who came down from heaven and was caught in Shiva’s hair. With no roof above, sunlight falls directly on the stone, and its reflection moves over the walls.'
					],
					highlights: [
						{ name: 'The linga', detail: '3 m tall, cut from one block of black stone.' },
						{ name: 'Three lines', detail: 'They stand for the three eyes of Shiva.' },
						{ name: 'Water on the floor', detail: 'Fed by a channel from the days of the empire.' },
						{ name: 'Open roof', detail: 'Sunlight falls straight on the stone.' }
					],
					photos: [
						{
							file: 'badavilinga-linga.jpg',
							width: 722,
							height: 1280,
							caption: 'The linga standing in water, lit from the open roof.',
							credit: 'Jaganeddala',
							source:
								'https://commons.wikimedia.org/wiki/File:Badavilinga_Temple,_Hampi.jpg'
						}
					],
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
					guide: [
						'Virabhadra is the warrior whom Shiva created in his anger, when his wife Sati died after being insulted by her own father. The tall figure carries a sword, bow, arrow and shield. Beside him stands a small figure with a ram’s head. That is Daksha, the father, who was beheaded and then forgiven. An inscription credits the temple to Jangamayya, a commander of the empire, in 1545.',
						'Now cross the road to the Chandikeshwara temple. No worship takes place here today, so you can look at leisure. The front hall has columns shaped as rearing yalis with riders, cut with the confidence of the best royal workshops. It is a good place to study Vijayanagara carving without a crowd around you.'
					],
					highlights: [
						{ name: 'Virabhadra', detail: 'A 3.6 m figure with sword, bow, arrow and shield.' },
						{ name: 'Daksha', detail: 'The small figure with a ram’s head at his side.' },
						{ name: 'Yali columns', detail: 'Rearing beasts with riders, in the front hall of Chandikeshwara.' }
					],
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
						'Two huge boulders that leaned against each other on the Kamalapura road, until part of one fell in 2011. Local legend says they are two sisters who mocked Hampi and were turned to stone.',
					guide: [
						'In Kannada these rocks are called Akka Tangi Gudda, the hill of the elder and younger sister. For generations they leaned together to form a natural arch beside the road. A crack in one of them slowly widened, and in 2011 part of it broke away and fell, so what you see today differs from older photographs.',
						'The stones are also a reminder of how this landscape was made. Hampi’s hills were not piled up by an earthquake. They are very ancient granite, cracked underground and then worn down by weather over an immense time, until only rounded boulders were left balanced on one another.'
					],
					highlights: [
						{ name: 'The two boulders', detail: 'Once a natural arch beside the road.' },
						{ name: 'The break', detail: 'Where part of one stone fell in 2011.' },
						{ name: 'Balanced rocks', detail: 'The hills around show the same weathered granite.' }
					],
					photos: [
						{
							file: 'sister-stones-balanced-boulder.jpg',
							width: 960,
							height: 720,
							caption: 'One of Hampi’s many balanced boulders. This is not the Sister Stones themselves.',
							credit: 'Ontheway Advice',
							source:
								'https://commons.wikimedia.org/wiki/File:Stones_and_landscapes_of_Hampi._India._(34195460401).jpg'
						}
					],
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
					guide: [
						'Take your time on the climb, because parts of the old stone path are steep and uneven. The hill is named after the sage Matanga, whose hermitage is said to have stood here. In the Ramayana, the monkey king Vali threw the body of a demon through the air, and drops of its blood fell on the hermitage. The angry sage declared that Vali would die if he ever set foot here. That made it the one safe refuge for his brother Sugriva.',
						'From the top, the layout of the city becomes clear. Achyutaraya Temple lies directly below in its hidden valley, Virupaksha stands to the west, and the river curves past to the north. In the other direction, the land opens out towards the royal quarter. As the sun rises, the boulders turn from grey to gold.'
					],
					highlights: [
						{ name: 'Sunrise', detail: 'The best-known dawn view in Hampi.' },
						{ name: 'Virabhadra temple', detail: 'The small shrine on the summit.' },
						{ name: 'Achyutaraya from above', detail: 'The whole temple plan, laid out in its valley.' },
						{ name: 'The river bend', detail: 'To the north, with Virupaksha to the west.' }
					],
					photos: [
						{
							file: 'matanga-hill-sunrise.jpg',
							width: 960,
							height: 641,
							caption: 'Sunrise light over the ridges, from Matanga Hill.',
							credit: 'Stockified',
							source:
								'https://commons.wikimedia.org/wiki/File:A_View_From_Matunga_Hill_(161625361).jpeg'
						}
					],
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
					guide: [
						'In inscriptions this temple is called Tiruvengalanatha, after the form of Vishnu worshipped at Tirupati. It came to be known by the name of the king in whose reign it was built. You pass through two gateways, one after the other, into two courtyards, each with its own high wall. The unusual direction of the plan is explained by the valley, as the temple faces north towards the river.',
						'Inside, look at the hall where the marriage of the deities was performed, and at the pillars carved with musicians, animals and playful Krishna scenes. Then stand at the outer gate and look down the street. The bazaar is almost as wide as the one at Virupaksha, but grass has taken over. Beside it is a stepped tank with a small pavilion in the middle.'
					],
					highlights: [
						{ name: 'Two gateways', detail: 'One after the other, each leading to a walled court.' },
						{ name: 'Marriage hall', detail: 'Where the wedding of the deities was performed.' },
						{ name: 'Carved pillars', detail: 'Musicians, animals and scenes of the young Krishna.' },
						{ name: 'Sule Bazaar', detail: 'A broad, grassy street running north to the river.' },
						{ name: 'Stepped tank', detail: 'Beside the bazaar, with a small pavilion in the middle.' }
					],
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
					guide: [
						'Here the river squeezes between boulders and bends sharply. Pilgrims have bathed at this spot for centuries, and many still do, although the current is strong. The name Chakratirtha is linked to the discus, or chakra, of Vishnu.',
						'Kodandarama means Rama with his bow. The figures inside the temple are cut into the face of a boulder, with Sugriva and Hanuman beside the family. Tradition says this is where Rama crowned Sugriva king of the monkeys after the death of Vali. The temple is still in worship, so take off your shoes and keep your voice low. Outside, trees shade the steps, and coracles wait along the bank.'
					],
					highlights: [
						{ name: 'Rama, Sita and Lakshmana', detail: 'Cut into the face of one boulder.' },
						{ name: 'Chakratirtha', detail: 'The sacred bathing place at the river’s sharp bend.' },
						{ name: 'Reclining Vishnu', detail: 'Carved in the rocks nearby.' },
						{ name: 'Rows of small lingas', detail: 'Cut into the riverside stone.' }
					],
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
					guide: [
						'A coracle looks like a giant floating basket, and that is nearly what it is. Split bamboo is woven into a wide bowl, then covered with sheeting and sealed with tar. In older times hides did the same job. The Portuguese traveller Domingo Paes, who came here around 1520, described people crossing the river in round boats like baskets.',
						'Because the boat has no front or back, the boatman steers with a single paddle, and may spin you round for fun. From the water you see things that are hidden from the path, including small shrines and carvings close to the waterline. Ask for a life jacket, sit low, and do not go when the river is high after rain or a release from the dam.'
					],
					highlights: [
						{ name: 'The boat', detail: 'A round bowl of woven bamboo, sealed with tar.' },
						{ name: 'Waterline carvings', detail: 'Small shrines that you cannot see from the path.' },
						{ name: 'Boulder banks', detail: 'Granite rising straight out of the river.' }
					],
					photos: [
						{
							file: 'coracle-ride-coracle.jpg',
							width: 960,
							height: 473,
							caption: 'Coracles on the Tungabhadra.',
							credit: 'Jaganeddala',
							source:
								'https://commons.wikimedia.org/wiki/File:%E0%B0%B9%E0%B0%82%E0%B0%AA%E0%B0%BF%E0%B0%B2%E0%B1%8B%E0%B0%A8%E0%B0%BF_%E0%B0%A4%E0%B1%81%E0%B0%82%E0%B0%97%E0%B0%AD%E0%B0%A6%E0%B1%8D%E0%B0%B0_%E0%B0%A8%E0%B0%A6%E0%B0%BF.jpg'
						}
					],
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
					guide: [
						'Most images of Hanuman show him flying, fighting or kneeling before Rama. Here he sits in meditation with his legs crossed, held inside a sacred diagram, and that makes this shrine special to his followers.',
						'The story told here is about Vyasatirtha, the scholar and saint who guided the Vijayanagara court. Each day he drew Hanuman on the rock with charcoal, and each day, when his prayers were finished, the drawing vanished and a monkey leapt away. At last he fixed the image within the diagram, so that Hanuman would stay. Tradition counts this as the first of 732 Hanuman images that he set up. The shrine is in active worship, and is busiest on Saturdays.'
					],
					highlights: [
						{ name: 'Hanuman in meditation', detail: 'Seated cross-legged, not flying or kneeling.' },
						{ name: 'The yantra', detail: 'The six-pointed sacred diagram around him.' },
						{ name: 'Twelve monkeys', detail: 'Carved in a ring round the diagram.' },
						{ name: 'River view', detail: 'From the boulders beside the shrine.' }
					],
					photos: [
						{
							file: 'yantrodharaka-anjaneya-hanuman-1945.jpg',
							width: 500,
							height: 500,
							caption: 'Hanuman inside the yantra, ringed by monkeys, in 1945.',
							credit: 'Deccan History Conference',
							source:
								'https://commons.wikimedia.org/wiki/File:Yantrodharaka_Hanuman_at_Hampi.jpg'
						}
					],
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
					guide: [
						'This stretch of the path packs several stories into a short walk. On the Varaha gateway, look for the royal crest. A boar stands with an upright dagger, and the sun and moon are above. The boar is Varaha, the form of Vishnu who lifted the earth out of the ocean, and the kings used the emblem to show that they too protected the world.',
						'Further along, a gap between leaning boulders is known as Sugriva’s Cave. In the Ramayana, Sita dropped her jewels as the demon king Ravana carried her away through the sky. Sugriva’s monkeys found them and kept them safe here until they could be shown to Rama. Natural streaks in the sheet of rock nearby are pointed out as the marks of her trailing garment.'
					],
					highlights: [
						{ name: 'Royal crest', detail: 'Boar, upright dagger, sun and moon, on the Varaha gateway.' },
						{ name: 'Sugriva’s Cave', detail: 'The gap between boulders where Sita’s jewels were kept.' },
						{ name: 'Sita Saragu', detail: 'Streaks in the rock, said to be marks of her sari.' }
					],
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
					guide: [
						'The rows of stone pillars standing in the water once carried a crossing towards Anegundi, on the far bank. The deck has gone, but the pillars have stood up to centuries of monsoon floods. They are a reminder that the capital was not on one bank alone. People, animals and goods had to move between the two.',
						'The low, open hall by the river is named after Purandara Dasa, a wealthy merchant who, according to tradition, gave away everything he had to become a wandering singer of devotional songs. He also shaped the exercises with which students of South Indian classical music still begin. He is believed to have spent his last years here. In the monsoon the hall can be partly under water.'
					],
					highlights: [
						{ name: 'Bridge pillars', detail: 'Rows of stone uprights still standing in the river.' },
						{ name: 'Purandara Mandapa', detail: 'The low, open hall at the water’s edge.' },
						{ name: 'The far bank', detail: 'Looking across towards Anegundi.' }
					],
					photos: [
						{
							file: 'old-bridge-pillars-and-purandara-mandapa-bridge-1856.jpg',
							width: 960,
							height: 720,
							caption: 'A half-submerged pavilion and the bridge in the river, 1856.',
							credit: 'Alexander Greenlaw',
							source:
								'https://commons.wikimedia.org/wiki/File:Submerged_Pavilion_and_Bridge,_Tungabhadra_River_1856_photo.jpg'
						}
					],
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
					guide: [
						'The Kannada name is Tula Bhara, which means weighing on a scale. On special days, such as an eclipse, a coronation or the new year, a great balance was hung from this beam. The king sat on one side, and gold, jewels or grain were piled on the other until the two were level. Everything was then given away.',
						'Look up at the underside of the beam and you can see the stone loops from which the scales were hung. At the foot of one pillar is a worn carving that is thought to show the king with his queens. The gift was an act of faith, but it was also public theatre, performed close to the most splendid temple of the city.'
					],
					highlights: [
						{ name: 'The stone frame', detail: 'Two granite pillars and a beam, about 5 m high.' },
						{ name: 'Stone loops', detail: 'Under the beam, where the scales were hung.' },
						{ name: 'The king’s carving', detail: 'A worn relief at the foot of one pillar.' }
					],
					photos: [
						{
							file: 'kings-balance-frame.jpg',
							width: 960,
							height: 1280,
							caption: 'The stone frame, with ruined pavilions behind.',
							credit: 'PrevinNK',
							source:
								'https://commons.wikimedia.org/wiki/File:Kings_Balance_Hampi_2006.JPG'
						},
						{
							file: 'kings-balance-frame-1856.jpg',
							width: 960,
							height: 720,
							caption: 'The same view in 1856.',
							credit: 'Alexander Greenlaw',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_King%27s_Balance_Vitthala_temple_street_entrance_near_river_1856_photo.jpg'
						}
					],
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
					guide: [
						'This is where the builders of Vijayanagara showed everything they could do. Vittala is a form of Vishnu, and the courtyard is laid out like a small city of halls around his shrine. The famous chariot in front looks like a single carving, but it was put together from many granite blocks, with joints so fine that they are hard to see. It once had a brick tower on top. The two elephants in front were placed there later, and traces of the original horses can still be found behind them.',
						'Now look at the main hall. Its outer pillars are clusters of slim columns cut from one stone, and when tapped, many of them gave out musical notes. Visitors are no longer allowed to strike them, because the stone was being damaged. Look also at the base of the hall, where a long line of horses is led by foreign traders. At certain angles, one carving on a pillar can be read as several different animals.'
					],
					highlights: [
						{ name: 'Stone chariot', detail: 'A shrine to Garuda, built from closely fitted granite blocks.' },
						{ name: 'Musical pillars', detail: 'Clusters of slim columns in the main hall. Please do not tap them.' },
						{ name: 'Horse traders', detail: 'A long frieze round the base of the hall.' },
						{ name: 'Trick carving', detail: 'One pillar carving that reads as several animals.' },
						{ name: 'Side halls', detail: 'Open pavilions with yali columns around the court.' }
					],
					photos: [
						{
							file: 'vittala-temple-and-the-stone-chariot-chariot.jpg',
							width: 960,
							height: 638,
							caption: 'The stone chariot in the temple courtyard.',
							credit: 'PrevinNK',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_Heritage_-_Chariot.JPG'
						},
						{
							file: 'vittala-temple-and-the-stone-chariot-horse-frieze.jpg',
							width: 960,
							height: 1280,
							caption: 'The frieze of horses round the base of the hall, below the slim pillars.',
							credit: 'A. Murali',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_7,_Karnataka_06.jpg'
						},
						{
							file: 'vittala-temple-and-the-stone-chariot-from-the-air.jpg',
							width: 960,
							height: 541,
							caption: 'The whole temple complex from the air.',
							credit: 'Ms Sarah Welch',
							source:
								'https://commons.wikimedia.org/wiki/File:071017_Vitthala_temple_complex_aerial_view,_Hampi_Karnataka.jpg'
						}
					],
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
					guide: [
						'A capital at war needed horses, and good ones could not easily be bred in this climate. They came by sea from Arabia and Persia to the ports of the west coast, then overland to markets like this one. The kings paid high prices, and for a time the Portuguese controlled much of the trade.',
						'Walk between the broken pavilions and look at how wide the street is. It had to hold processions as well as buyers and sellers. The large stepped tank to one side has a pavilion at its centre. During the boat festival, images of the gods were floated on the water. Today you are more likely to share the place with goats and birds.'
					],
					highlights: [
						{ name: 'The street', detail: 'About 1 km of ruined market pavilions.' },
						{ name: 'Stepped tank', detail: 'With a pavilion at its centre for the boat festival.' },
						{ name: 'Birds and goats', detail: 'A quiet place, away from the temple crowds.' }
					],
					photos: [
						{
							file: 'vittala-bazaar-and-tank-pavilions.jpg',
							width: 960,
							height: 1280,
							caption: 'Rows of market pavilions along the street.',
							credit: 'A. Murali',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_8,_Karnataka_06.jpg'
						}
					],
					tip: 'Quieter than the temple itself.'
				},
				{
					id: 'talarigatta-gate-and-gejjala-mandapa',
					time: '3:30 pm',
					duration: '30 min',
					name: 'Talarigatta Gate and Gejjala Mandapa',
					lat: 15.3366,
					lng: 76.4863,
					hidden: true,
					description:
						'Talarigatta was a toll gate on the road to the Anegundi crossing. The graceful Gejjala Mandapa at the start of Vittala Bazaar is passed by almost everyone.',
					guide: [
						'Every visitor who came from the river had to pass through gates like Talarigatta. It is a tall, damaged structure of heavy stone, and the road still runs through it. Guards could watch the traffic here and collect payment before anyone went further into the city.',
						'The Gejjala Mandapa stands on its own beside the road towards Vittala. Nobody is certain what it was for, though it may have been used in temple festivals. Its raised platform and delicate columns are as good as many of the more famous halls. Look for the small carved figures on the pillars, and enjoy having the place to yourself.'
					],
					highlights: [
						{ name: 'Talarigatta Gate', detail: 'A tall, damaged toll gate that the road still runs through.' },
						{ name: 'Gejjala Mandapa', detail: 'A raised hall with delicate columns.' },
						{ name: 'Small figures', detail: 'Carved on the hall’s pillars.' }
					],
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
					guide: [
						'The temple was not built to be a secret. When it was in use the ground was lower, and over time soil gathered around it until only the top could be seen. Archaeologists cleared it in the 1980s. You now walk down to it between green lawns, which hide its true size until you are close.',
						'Its proper name is Prasanna Virupaksha, after the same form of Shiva who is worshipped in the great temple by the bazaar. An inscription from 1513 records villages given to it by Krishnadevaraya. The style is simple and heavy, with plain pillars and low ceilings, because this is one of the older buildings in the royal area. Mind your head and your step, as the floor is often wet and bats live inside.'
					],
					highlights: [
						{ name: 'Sunken temple', detail: 'The roof is about level with the lawns around it.' },
						{ name: 'Wet sanctum', detail: 'Often partly flooded.' },
						{ name: 'Plain pillars', detail: 'The simple, heavy style of an early building.' }
					],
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
					guide: [
						'The name is often translated as the temple of a thousand Ramas, and once you see the walls you will understand why. This small temple dates from the early 15th century and stood where the royal enclosure met the rest of the palace quarter. Paths from several parts of the city led to it.',
						'Follow the outer wall first, where rows of elephants, horses, soldiers and dancing women march past, one above the other. Then go in and walk around the shrine. The panels tell the Ramayana like a picture book cut in stone, and you can find Rama breaking the bow, Sita being carried away and Hanuman leaping to Lanka. Inside the hall, the four dark pillars have been polished until they shine, and are carved with rare care.'
					],
					highlights: [
						{ name: 'Parade walls', detail: 'Elephants, horses, soldiers and dancers in rows on the outer wall.' },
						{ name: 'The Ramayana in stone', detail: 'Told panel by panel around the shrine.' },
						{ name: 'Black pillars', detail: 'Four polished columns with forms of Vishnu.' }
					],
					photos: [
						{
							file: 'hazara-rama-temple-shrine-1856.jpg',
							width: 960,
							height: 720,
							caption: 'Carved walls of the main shrine in 1856.',
							credit: 'Alexander Greenlaw',
							source:
								'https://commons.wikimedia.org/wiki/File:Main_Shrine,_Ramachandra_Temple_Complex_1856_photo.jpg'
						}
					],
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
					guide: [
						'Within these long walls the kings of Vijayanagara lived and ruled. What you see now are mostly foundations, because the upper parts of the palaces were made of wood and burned when the city fell. The rows of stone sockets near the entrance are thought to belong to a great audience hall, with a forest of wooden pillars.',
						'Climb the Mahanavami platform for the best view. For nine nights each autumn, the king watched wrestling, dancing, fireworks and parades of elephants from this place. Travellers who saw the festival filled pages describing it. The platform was enlarged several times, and its lower carvings show hunting, foreign visitors and processions. Then walk to the stepped tank. Its dark stone blocks fit together in perfect small pyramids of steps, and stone channels nearby brought the water in.'
					],
					highlights: [
						{ name: 'Mahanavami Dibba', detail: 'An 8 m platform with carvings of hunts, dancers and envoys.' },
						{ name: 'Great Stepped Tank', detail: 'Dark stone steps, some blocks still showing masons’ marks.' },
						{ name: 'Audience hall', detail: 'Rows of stone sockets that held wooden pillars.' },
						{ name: 'Underground chamber', detail: 'A dark passage below ground level.' },
						{ name: 'Water channels', detail: 'Raised stone gutters that fed the tanks.' }
					],
					photos: [
						{
							file: 'royal-enclosure-and-mahanavami-dibba-dibba.jpg',
							width: 960,
							height: 586,
							caption: 'The Mahanavami Dibba from the air.',
							credit: 'Ms Sarah Welch',
							source:
								'https://commons.wikimedia.org/wiki/File:071017_Mahanavami_Dibba_aerial_view,_Hampi_Karnataka.jpg'
						},
						{
							file: 'royal-enclosure-and-mahanavami-dibba-enclosure.jpg',
							width: 960,
							height: 602,
							caption: 'The palace foundations of the Royal Enclosure from the air.',
							credit: 'Ms Sarah Welch',
							source:
								'https://commons.wikimedia.org/wiki/File:071017_Hale_Kalyani_Pushkarini,_Mahanavami_Dibba_and_other_Hindu_monument_ruins_aerial_view,_Hampi_Karnataka.jpg'
						}
					],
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
					guide: [
						'From the outside you might take this for a storehouse, and that is part of its charm. Step in, and the plain walls give way to arches, balconies and light. The large square pool in the middle is open to the sky, and a covered walk runs all the way round it.',
						'Look up as you go around. The small vaults over the corridor have patterns in plaster, and no two are quite the same. The balconies lean out over the water on carved supports. Despite the name, nobody knows that it belonged to the queens. It may have been used by the king and his court. The ditch around the building once held water, and a small bridge led across it. The pool is dry today.'
					],
					highlights: [
						{ name: 'The pool', detail: '15 m across and open to the sky.' },
						{ name: 'Balconies', detail: 'Leaning out over the water on carved supports.' },
						{ name: 'Plaster vaults', detail: 'A different pattern over each part of the corridor.' },
						{ name: 'The moat', detail: 'A dry ditch round the outside.' }
					],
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
					guide: [
						'These three quiet places show very different sides of the city. The Octagonal Bath is a pool in the shape of a ring, with a platform in the middle and a pillared walk around it. It is simple and geometric, and quite unlike the ornate Queen’s Bath.',
						'Bhima’s Gate is a lesson in defence. The passage turns sharply, so that attackers could not charge straight through. Its carvings recall the Mahabharata, in which Bhima takes revenge for the insult to Draupadi.',
						'Ganigitti means the oil-woman, and nobody remembers why the temple has that name. It was built in 1385 by Irugappa, a Jain general who served a Hindu king, and it is dedicated to the teacher Kunthunatha. The tall lamp column in front carries an inscription that tells the story. The stepped, pyramid-shaped roof looks back to the older style of Hemakuta Hill.'
					],
					highlights: [
						{ name: 'Octagonal Bath', detail: 'A ring-shaped pool with a platform in the middle.' },
						{ name: 'Bhima’s Gate', detail: 'A bent passage, with reliefs of Bhima and Draupadi.' },
						{ name: 'Lamp column', detail: 'In front of Ganigitti, with an inscription from 1385.' },
						{ name: 'Stepped roof', detail: 'Ganigitti’s pyramid-shaped tower.' }
					],
					tip: 'Three quiet stops on the road to Kamalapura.'
				},
				{
					id: 'archaeological-museum-kamalapura',
					time: '2:00 pm',
					duration: '1 hr',
					name: 'Archaeological Museum, Kamalapura',
					lat: 15.3073,
					lng: 76.4771,
					closed: [5],
					description:
						'The ASI museum’s highlight is a large scale model of the whole site, plus sculptures, hero stones, copper-plate grants, coins and weapons.',
					guide: [
						'A visit here helps the ruins make sense. Begin with the large model in the courtyard, which shows the river, the ridges and the main monuments. Walk around it and trace the route you have followed so far. You will see how the builders used the hills as natural walls, and why the sacred and royal quarters are set apart.',
						'Near the entrance are statues of King Krishnadevaraya with two of his queens. The galleries hold sculptures brought in from ruined shrines, memorial stones for warriors and for widows, and everyday objects found during digging. Do not miss the coins. They are tiny, but they show the wealth of the empire and the gods its kings honoured. Old photographs show the monuments before they were cleared and repaired.'
					],
					highlights: [
						{ name: 'Site model', detail: 'The whole city, its hills and river, in the courtyard.' },
						{ name: 'Royal statues', detail: 'Krishnadevaraya with two of his queens.' },
						{ name: 'Hero stones', detail: 'Memorials to fallen warriors.' },
						{ name: 'Coins', detail: 'Tiny pieces showing the gods the kings honoured.' },
						{ name: 'Old photographs', detail: 'The monuments before they were cleared.' }
					],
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
					guide: [
						'This was once the centre of its own suburb. The temple is dedicated to Rama at the moment of his coronation, which is what Pattabhirama means. It was built in the time of Achyuta Deva Raya, when the city was still growing and new districts had their own temples and markets.',
						'The enclosure is huge, and the first thing you feel is space. Cross the open courtyard to the main hall, and notice how the pillars at the front become groups of slender columns and rearing animals, much like those at Vittala. The tower over the gateway still has some of its plaster figures. No image is worshipped here now, and you may well be the only visitor. Late in the day, the low sun reaches deep into the hall.'
					],
					highlights: [
						{ name: 'The courtyard', detail: 'One of the largest and emptiest in Hampi.' },
						{ name: 'Main hall', detail: '64 pillars, many cut as clusters of columns.' },
						{ name: 'Gateway tower', detail: 'With some of its plaster figures still in place.' }
					],
					photos: [
						{
							file: 'pattabhirama-temple-gopuram-1856.jpg',
							width: 960,
							height: 1280,
							caption: 'The east gateway tower in 1856.',
							credit: 'Alexander Greenlaw',
							source:
								'https://commons.wikimedia.org/wiki/File:Eastern_Gopura,_Pattabhirama_temple_complex_1856_photo.jpg'
						}
					],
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
					guide: [
						'The high walls and watchtowers here led people to call it the Zenana, the enclosure of the royal women, though historians are not sure who really used it. The Lotus Mahal has open arches with many curves, like the petals of an opening bud, and a roof that rises in small pyramids. It joins Islamic arches with Hindu temple roofs, a mixture that became the special style of the Vijayanagara court.',
						'Pass through the wall to reach the Elephant Stables. Eleven tall chambers stand in a row, and each is big enough for the royal elephants. The domes change shape from one to the next, in matching pairs on either side of the centre, where a tower may once have held musicians. The building beside it, with a raised veranda, is known as the Guards’ Quarters. Everything here faces a wide, open lawn that was probably a parade ground.'
					],
					highlights: [
						{ name: 'Lotus Mahal', detail: 'Many-curved arches, like an opening lotus bud.' },
						{ name: 'Elephant Stables', detail: 'Eleven domed chambers in a row.' },
						{ name: 'Guards’ Quarters', detail: 'The long building with a raised veranda.' },
						{ name: 'Watchtowers', detail: 'Along the enclosure walls.' }
					],
					photos: [
						{
							file: 'lotus-mahal-and-elephant-stables-lotus-mahal.jpg',
							width: 950,
							height: 713,
							caption: 'The Lotus Mahal.',
							credit: 'Dharani Prakash',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_aug09_226.jpg'
						},
						{
							file: 'lotus-mahal-and-elephant-stables-elephant-stables.jpg',
							width: 960,
							height: 638,
							caption: 'The domed chambers of the Elephant Stables.',
							credit: 'PrevinNK',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_Heritage_-_Elephant_House.JPG'
						}
					],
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
					guide: [
						'After a day among ruins, this is a living temple. You may hear the Ramayana being chanted, a tradition that has been kept up here for many years. Rama and Lakshmana spent the rains on this hill, waiting for the weather to clear before they could search for Sita. Inside, the images are carved on a great boulder, with Rama shown seated and calm. The top of the rock pushes out through the roof, and has a small tower built on it.',
						'Go out behind the temple and climb a little way over the rocks. You will find a natural cleft with water in it, said to have been opened by an arrow, and beside it rows of small lingas and Nandis cut into the stone. From there the view runs west over the whole ruined city, and the sun goes down behind the hills you climbed on your first days.'
					],
					highlights: [
						{ name: 'Boulder shrine', detail: 'Rama, Lakshmana, Sita and Hanuman carved on one great rock.' },
						{ name: 'The rock through the roof', detail: 'Topped with a small tower.' },
						{ name: 'Water carvings', detail: 'Fish and sea creatures on the walls.' },
						{ name: 'Rock cleft', detail: 'With rows of small lingas and Nandis beside it.' },
						{ name: 'Sunset', detail: 'West over the ruined city.' }
					],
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
					guide: [
						'The hill takes its name from Anjana, the mother of Hanuman. This side of the river is identified with Kishkindha, the monkey kingdom of the Ramayana, and for many pilgrims the climb is an act of devotion. You will hear them calling out the name of Rama as they go. Other places in India also claim to be the birthplace of Hanuman, but few have a setting like this.',
						'The white steps wind up between boulders, with a few places to rest. At the top is a small whitewashed temple, and monkeys who clearly feel at home. Walk to the edge and look south. The river lies below you, green fields of rice and banana fill the valley, and beyond them are the towers of Hampi. On a clear morning you can pick out Virupaksha and Vittala.'
					],
					highlights: [
						{ name: 'White steps', detail: 'About 575 of them, winding between boulders.' },
						{ name: 'Hilltop temple', detail: 'Small, whitewashed and dedicated to Hanuman.' },
						{ name: 'The panorama', detail: 'River, rice fields and the towers of Hampi.' }
					],
					photos: [
						{
							file: 'anjanadri-hill-hilltop.jpg',
							width: 960,
							height: 720,
							caption: 'The white temple on top of the boulders.',
							credit: 'Indiancorrector',
							source:
								'https://commons.wikimedia.org/wiki/File:Aanjaneya_Temple.jpg'
						}
					],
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
					guide: [
						'In Hindu tradition there are five especially holy lakes, and this is one of them. The goddess Pampa is said to have prayed here to win Shiva as her husband, the same couple whose wedding is celebrated across the river at Virupaksha.',
						'It is also the setting of one of the gentlest episodes in the Ramayana. Shabari was a poor old woman who had waited for years to meet Rama. When he came, she offered him wild berries, and tasted each one first to be sure that it was sweet. Others were shocked, but Rama accepted them for the love with which they were given. The tank is small, and set among rocks and trees. When the lotuses are in flower they almost hide the water.'
					],
					highlights: [
						{ name: 'Lotus tank', detail: 'Almost hidden by flowers in season.' },
						{ name: 'Lakshmi temple', detail: 'Beside the water.' },
						{ name: 'Shabari’s cave', detail: 'A small cave linked to the Ramayana story.' }
					],
					photos: [
						{
							file: 'pampa-sarovar-lotus-tank.jpg',
							width: 960,
							height: 720,
							caption: 'The tank covered with lotus leaves.',
							credit: 'Indiancorrector',
							source:
								'https://commons.wikimedia.org/wiki/File:Pampa_Sarover.jpg'
						}
					],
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
					guide: [
						'Anegundi is older than Hampi’s empire, and it has outlived it. Its name is usually explained as the elephant pit, or the place of elephants, and there was a fortified town here before the capital grew up on the southern bank. Families descended from the royal line still live in the area. Walk slowly, as this is a home to people and not a museum. You will see painted doorways, stone platforms outside the houses, and a tall wooden temple car waiting for the next festival.',
						'In the square, the Gagan Mahal shows the same mix of arches and balconies that you saw in the royal quarter. Then go towards the river to find the Huchappayyana Matha. Its polished black pillars look as if they had been turned on a lathe, and its panels of dancers are full of movement. They seem to belong to an older style than the building around them. Remains of the old gate and walls stand at the edge of the village.'
					],
					highlights: [
						{ name: 'Gagan Mahal', detail: 'Arches and balconies on the village square.' },
						{ name: 'Huchappayyana Matha', detail: 'Polished black pillars and panels of dancers.' },
						{ name: 'Ranganatha Temple', detail: 'Still in worship, in the middle of the village.' },
						{ name: 'Temple car', detail: 'The tall wooden chariot used at festivals.' },
						{ name: 'Old gate and walls', detail: 'At the edge of the village.' }
					],
					photos: [
						{
							file: 'anegundi-village-landscape.jpg',
							width: 603,
							height: 226,
							caption: 'Ruins and rice fields around Anegundi.',
							credit: 'Manjunath Doddamani',
							source:
								'https://commons.wikimedia.org/wiki/File:Anegundi_1.JPG'
						}
					],
					tip: 'Buy banana-fibre crafts from the Kishkinda Trust shop.'
				},
				{
					id: 'chintamani-and-nava-brindavana',
					time: '2:00 pm',
					duration: '1.5 hr',
					name: 'Chintamani and Nava Brindavana',
					lat: 15.3478,
					lng: 76.4927,
					hidden: true,
					description:
						'Chintamani is a riverside temple below cliffs, where Rama is said to have shot the arrow that killed Vali. Nava Brindavana is an island with the tombs of nine Madhva saints.',
					guide: [
						'The Chintamani temple stands where the river bends below a wall of rock. In the Ramayana, Rama promised to help Sugriva win back his throne. While Sugriva fought his brother Vali, Rama shot from a hiding place. People here will show you a spot where he is said to have stood, and a cave by the water where he and Sugriva are believed to have talked. Whether it was right to shoot from hiding is a question that has been debated ever since.',
						'Out in the river is Nava Brindavana, which means the nine tombs. They hold saints who followed the teacher Madhva, among them Padmanabha Tirtha and Vyasatirtha, the guru of kings. This is a very holy place for their followers. If you cross, dress modestly, do not touch the tombs, and follow the instructions of the priests.'
					],
					highlights: [
						{ name: 'Chintamani temple', detail: 'Below a wall of rock at the river bend.' },
						{ name: 'The cave', detail: 'Where Rama and Sugriva are said to have talked.' },
						{ name: 'Nine tombs', detail: 'The Nava Brindavana, on an island in the river.' }
					],
					photos: [
						{
							file: 'chintamani-and-nava-brindavana-brindavana.jpg',
							width: 960,
							height: 1218,
							caption: 'The decorated tomb of Raghuvarya Tirtha at Nava Brindavana.',
							credit: 'AR767',
							source:
								'https://commons.wikimedia.org/wiki/File:Sri_Raghuvarya_Tirtha_Moola_Brindavana_at_Nava_Brindavana_in_Anegundi.jpg'
						}
					],
					tip: 'Boat access depends on the river level; check locally.'
				},
				{
					id: 'sanapur-lake',
					time: '3:45 pm',
					duration: '1 hr',
					name: 'Sanapur Lake',
					lat: 15.3585,
					lng: 76.4314,
					description:
						'A reservoir ringed by giant boulders, with coracle rides and a calm sunset. About 4 km west of the ferry point.',
					guide: [
						'After four days of temples, this is a place simply to sit still. The lake is part of the modern irrigation system fed by the Tungabhadra dam, so it is far younger than anything else on this trip. The setting feels ancient all the same, with bare granite hills rising straight from the water and rice fields below.',
						'Coracles go out from the bank, and in the late afternoon the boulders glow orange and are mirrored in the lake. It is also a good area for watching birds, so bring binoculars if you have them. The water is deep, with hidden rocks and currents, and people have died here. Enjoy it from the boat or the shore. Leave enough time for the drive back, because the ferry stops running in the evening.'
					],
					highlights: [
						{ name: 'Boulder shores', detail: 'Bare granite hills rising from the water.' },
						{ name: 'Coracles', detail: 'Short rides from the bank.' },
						{ name: 'Birdlife', detail: 'Best in the early morning and late afternoon.' },
						{ name: 'Sunset colours', detail: 'The rocks glow orange and are mirrored in the lake.' }
					],
					tip: 'Do not swim or cliff-jump; there have been drownings.'
				}
			]
		}
	],
	plans: hampiPlans,
	rules: hampiRules,
	essentials: [
		{
			title: 'Tickets',
			items: [
				'Vittala Temple: about ₹30–40 for Indians, ₹500–600 for other foreigners; free under 15.',
				'The Vittala ticket also covers the Zenana Enclosure, Lotus Mahal and Elephant Stables on the same day.',
				'Most other ruins are free, sunrise to sunset. Virupaksha has a nominal fee plus about ₹50 for a camera.',
				'Archaeological Museum, Kamalapura: closed on Fridays, and one listing adds national holidays. The other sites are listed as open every day.'
			]
		},
		{
			title: 'Getting around',
			items: [
				'Sacred Centre and riverside: on foot; no vehicle reaches the riverside trail.',
				'Royal Centre: bicycle (₹100–250), scooter (₹400–700) or a full-day auto (₹1,000–2,000).',
				'North bank: coracle ferry behind Virupaksha, then a scooter. The last ferry is about 5:30 pm.',
				'Vittala battery car from the parking: about ₹20–30 return.'
			]
		},
		{
			title: 'Stay safe',
			items: [
				{
					text: 'Climb hills in a group, and start down before dark.',
					why: 'The paths are steep, uneven and unlit, and the hilltops empty quickly after sunset, so there may be nobody to help if you fall or get lost.'
				},
				{
					text: 'Keep away from lonely places after dark, including Sanapur Lake and the riverside.',
					why: 'Many sites have no guards or lights. In March 2025, a group out at night near Sanapur Lake was attacked and one of them was killed.'
				},
				{
					text: 'No swimming in the river or at Sanapur Lake.',
					why: 'The water looks calm but hides strong currents and rocks, there are no lifeguards, and water released from the dam can raise the river quickly. People have drowned here.'
				},
				{
					text: 'Keep food hidden from monkeys.',
					why: 'They are used to people and will grab food and open bags. They can bite or scratch, and that needs a doctor quickly because of the risk of rabies.'
				},
				{
					text: 'Wear closed shoes with a good grip.',
					why: 'You will walk on uneven ground and smooth boulders, which are slippery when wet and hot in the sun.'
				},
				{
					text: 'Carry 2–3 litres of water each, and rest around midday.',
					why: 'There is little shade, the stone holds the heat, and shops are far apart outside the bazaar and Kamalapura.'
				},
				{
					text: 'Expect no meat or alcohol in Hampi village.',
					why: 'It is a place of pilgrimage around the Virupaksha Temple, which is still in worship.'
				},
				{
					text: 'Carry some cash.',
					why: 'Ferries, autos and small stalls may not take cards, and cash machines are few.'
				}
			]
		}
	],
	note: 'Fees and timings are approximate (as of December 2026) and vary between sources; check at the counter. Stop positions are approximate.'
};

export default hampi;
