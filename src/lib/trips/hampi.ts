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
						'A low granite hill beside Virupaksha with more than 30 shrines, many older than the empire, from about the 9th to the 14th century. Several are triple-shrined temples with stepped pyramid roofs. Legend says Shiva did penance here and burned Kama with his third eye.',
					facts: [
						{ name: 'Built', value: 'About the 9th to 14th century' },
						{ name: 'Dedicated to', value: 'Mostly Shiva' },
						{ name: 'Style', value: 'Plain walls and stepped pyramid roofs' },
						{ name: 'Material', value: 'Local granite' },
						{ name: 'Known for', value: 'Early temples and wide views' }
					],
					guide: [
						{
							title: 'Older than the empire',
							text: 'Start here to understand how old Hampi is as a sacred place. Long before the Vijayanagara kings founded their capital in 1336, pilgrims were climbing this sloping sheet of granite. Because the hill was already holy, builders kept adding to it. You can see them trying out ideas here, on a small scale, before the age of giant temples began.'
						},
						{
							title: 'The hill of gold',
							text: 'Hema means gold in Sanskrit. The story goes that Shiva sat here in deep meditation while Pampa, a local girl, prayed to win him as her husband. The gods sent Kama, the god of desire, to wake him. Shiva opened his third eye and burned Kama to ash. Later Shiva agreed to marry Pampa, and gold rained down on the hill. Kama’s wife, Rati, begged for her husband, and Shiva gave him back his life, but not his body.'
						},
						{
							title: 'Three shrines, one hall',
							text: 'Walk down towards the northern slope, above the big temple, where the finest group stands. Look for a plan like a cross with one arm used as the way in. Three small sanctums, the rooms that hold the god, open off one shared hall. An inscription says that a chief named Kampila set up three lingas in one of these temples in the early 14th century. A linga is the smooth stone form in which Shiva is worshipped.'
						},
						{
							title: 'Reading the stepped roofs',
							text: 'The roofs are flat layers of stone, each smaller than the one below, rising to a simple cap. The walls are almost bare, with one carved band running round them. Compare that with the tall towers of brick and plaster figures you will see later. Many old books say they were built by Jains, followers of another ancient Indian religion, who liked the same style. Most are now thought to have been made for Shiva.'
						},
						{
							title: 'Marks in the bare rock',
							text: 'Look down as well as up. Shallow steps are cut into the granite, and round holes once held wooden posts, perhaps for awnings or temporary shelters. There are also rock pools that store rain. Pieces of heavy wall show that the hill was fortified too.'
						},
						{
							title: 'Where to stand for photos',
							text: 'From the northern slope, Virupaksha Temple lies just below you, with the river and boulder hills behind it. The bazaar runs away to the east. Early and late sun comes in low and picks out every step of the roofs. Climb in shoes with good grip, as the smooth rock is slippery when wet. Some shrines are still sacred to people, so please do not climb on them.'
						}
					],
					highlights: [
						{
							name: 'Triple-shrined temples',
							detail: 'Three sanctums opening off one shared hall, under stepped stone roofs.'
						},
						{
							name: 'Two-storey gateway',
							detail: 'On the crest near the two Ganesha shrines, with wide views from beside it.'
						},
						{ name: 'Rock-cut details', detail: 'Shallow steps and post holes cut straight into the granite.' },
						{
							name: 'The view',
							detail: 'Virupaksha below, the bazaar to the east and boulder hills all round.'
						},
						{
							name: 'Carved wall band',
							detail: 'A single line of ornament running round otherwise plain walls.'
						},
						{
							name: 'Old hill walls',
							detail: 'Remains of the heavy stone walls that once fortified the hill.'
						}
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
							file: 'hemakuta-hill-pavilion.jpg',
							width: 950,
							height: 713,
							caption: 'An open pavilion on the hill, against the evening sky.',
							credit: 'Dharani Prakash',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_aug09_111.jpg'
						},
						{
							file: 'hemakuta-hill-virupaksha-2015.jpg',
							width: 960,
							height: 540,
							caption: 'The Virupaksha towers and the bazaar, seen from the hill in 2015.',
							credit: 'LifetimeWiki',
							source:
								'https://commons.wikimedia.org/wiki/File:Virupaksha_Temple_Hampi_in_2015.jpg'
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
					tip: 'Ten to fifteen minute climb. Go to the northern slope for the best view of the Virupaksha towers. Come back here for sunset.'
				},
				{
					id: 'virupaksha-temple',
					time: '7:30 am',
					duration: '1.5 hr',
					name: 'Virupaksha Temple',
					lat: 15.3351,
					lng: 76.4587,
					description:
						'The oldest working temple in Hampi, with worship traditionally traced back to the 7th century. Its east gopuram, or gateway tower, is about 50 m tall; Krishnadevaraya added the pillared hall and inner gopuram around his coronation in 1509 to 1510. The hall’s ceiling has the best-known paintings in Hampi.',
					facts: [
						{ name: 'Dedicated to', value: 'Virupaksha, a form of Shiva' },
						{ name: 'Main hall built', value: '1509 to 1510, by Krishnadevaraya' },
						{ name: 'Size', value: 'East tower about 50 m, nine storeys' },
						{ name: 'Material', value: 'Stone below, brick and plaster above' },
						{ name: 'In use', value: 'Yes, with worship every day' }
					],
					guide: [
						{
							title: 'The temple that never stopped',
							text: 'This is the heart of Hampi, and it never fell silent. When the city was sacked after the battle of Talikota in 1565, most temples were abandoned, but worship here carried on. Virupaksha was the family god of the Vijayanagara kings. His consort is the local goddess Pampa. Her name is an old name for the river, and Hampi is thought to come from it.'
						},
						{
							title: 'Under the great tower',
							text: 'Stand back in the street first. The lowest part of the gateway is stone, and the storeys above are brick and plaster, which is lighter. Each storey is a little smaller than the last, so the tower seems even taller than it is. Domingo Paes, a Portuguese visitor of about 1520, noticed the same trick. He also described the two courts, one after the other, that you are about to walk through.'
						},
						{
							title: 'Through the two courts',
							text: 'Just inside, on the left, look for a Nandi, Shiva’s bull, with three heads. A hall of many pillars fills the far left corner of this court. Next to it is the old kitchen, with a water channel running through its floor. Then pass the smaller gateway into the inner court, which has a pillared walkway round its sides.'
						},
						{
							title: 'Beasts and painted gods',
							text: 'The open hall ahead is the Ranga Mandapa, built for ceremonies. Its pillars show yalis, rearing lion-like beasts, standing on water monsters. Now look up. The ceiling shows the wedding of Shiva and Pampa, the ten forms of Vishnu, and an archery contest. At the east end the sage Vidyaranya rides in a procession. Some experts date the paintings to the 1500s, while others think much of what we see was repainted in the 1800s.'
						},
						{
							title: 'The upside-down tower',
							text: 'Behind the main shrine, go up the steps to a small dark room near the back exit. Light from the great tower passes through a slit in the wall and lands on the opposite side upside down. Light travels in straight lines, so rays from the top end up at the bottom. A pinhole camera works in the same way.'
						},
						{
							title: 'Older corners and manners',
							text: 'North of the main shrine, find the small shrine of the goddess Bhuvaneshwari. Its dark, finely cut pillars and doorway are from about the 11th or 12th century, before the empire. This is a living temple, so take off your shoes, cover shoulders and knees, and let worshippers go first. Do not photograph the inner sanctum. The marriage of the two deities is still celebrated here every year. The front of the tower catches the morning sun.'
						}
					],
					highlights: [
						{ name: 'East gopuram', detail: 'The great entrance tower, about 50 m tall.' },
						{
							name: 'Painted ceiling',
							detail: 'The wedding of Shiva and Pampa, and the procession of the sage Vidyaranya.'
						},
						{ name: 'Yali pillars', detail: 'Rearing lion-like beasts on the columns of the main hall.' },
						{
							name: 'Inverted shadow',
							detail: 'An upside-down image of the tower, projected through a slit in a back chamber.'
						},
						{ name: 'Two courtyards', detail: 'A long outer court, then a smaller gateway to the inner one.' },
						{
							name: 'Three-headed Nandi',
							detail: 'An unusual bull, on the left just inside the main entrance.'
						},
						{
							name: 'Bhuvaneshwari shrine',
							detail: 'Dark carved pillars and a doorway older than the empire.'
						},
						{
							name: 'North gateway',
							detail: 'The Kanakagiri tower, leading out towards the temple tank and river.'
						}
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
						},
						{
							file: 'virupaksha-temple-courtyard.jpg',
							width: 960,
							height: 640,
							caption: 'The temple courtyard, with the great tower behind.',
							credit: 'Harishaluru',
							source:
								'https://commons.wikimedia.org/wiki/File:Panoramic_view_of_the_Dwajastambam_and_the_Gopuram_at_Virupaksha_temple,_Hampi.jpg'
						},
						{
							file: 'virupaksha-temple-tank.jpg',
							width: 960,
							height: 723,
							caption: 'The great tower mirrored in the temple tank, 2024.',
							credit: 'Jaganeddala',
							source:
								'https://commons.wikimedia.org/wiki/File:Manmatha_Tank_at_Hampi.jpg'
						},
						{
							file: 'virupaksha-temple-from-the-air.jpg',
							width: 960,
							height: 652,
							caption: 'The temple, its courts and the river from the air, 2017.',
							credit: 'Ms Sarah Welch',
							source:
								'https://commons.wikimedia.org/wiki/File:071017_Virupaksha_temple_complex_aerial_view,_Hampi_Karnataka.jpg'
						}
					],
					tip: 'Find the inverted shadow: a slit in a back chamber projects the gopuram upside down. Arrive before 8 am for the morning puja, or worship.'
				},
				{
					id: 'hampi-bazaar-and-nandi-monolith',
					time: '10:00 am',
					duration: '45 min',
					name: 'Hampi Bazaar and Nandi monolith',
					lat: 15.3339,
					lng: 76.4668,
					description:
						'The street of stone pavilions in front of Virupaksha is about 750 m long. It was lined with fine houses, shops and shelters for pilgrims in the days of the empire. A large monolithic Nandi, cut from a single boulder, faces the temple from the far east end.',
					facts: [
						{ name: 'Size', value: 'About 750 m long and over 30 m wide' },
						{ name: 'Known for', value: 'The chariot festival and the Nandi' },
						{ name: 'Nandi made from', value: 'A single natural boulder' },
						{ name: 'In use', value: 'Yes, for the yearly temple festival' }
					],
					guide: [
						{
							title: 'A street for a god',
							text: 'This is more than a market. It is a chariot street, made wide and straight so that a temple’s god could be pulled along it in a huge wooden car. Several great temples in Hampi had one. This is the finest that survives, and its old festival still fills the road.'
						},
						{
							title: 'What travellers saw',
							text: 'Imagine this road crowded with people. Around 1520 Domingo Paes, from Portugal, wrote of beautiful houses here with balconies and arcades. Pilgrims sheltered in them, and the king had a palace on the same street for his visits. Travellers from Portugal and Persia were amazed by the markets of Vijayanagara, where precious stones, cloth, flowers and horses changed hands.'
						},
						{
							title: 'Reading the pavilions',
							text: 'Begin with your back to the temple tower and walk east. The long rows on both sides are built of granite posts with flat slabs across the top, like a giant building set. Some still have a second storey. Look for the grander fronts among the plain ones. Walls of brick, plaster or wood would have closed off the rooms, and those parts have mostly gone.'
						},
						{
							title: 'Homes until 2011',
							text: 'Visitors often ask who lived here last. After the city fell in 1565 the street emptied, but in modern times families moved into the pavilions and ran homes, shops and cafes. In 2011 the authorities cleared them away to protect the monument. Many families had been here for decades, and people still disagree about how it was done.'
						},
						{
							title: 'The bull at the end',
							text: 'At the far end the crowds thin out. On a raised platform sits Nandi, the bull who carries Shiva, looking back along the whole street towards his master. He was shaped from a boulder that was already here. He is rough, weathered and partly broken, and that is part of his charm. Local people call him Yeduru Basavanna, roughly the bull who sits opposite. Nearby, a two-storey building has smooth, dark pillars in an older style, probably brought from an earlier temple.'
						},
						{
							title: 'Best light and next steps',
							text: 'In the early morning the sun comes from behind the Nandi and lights the front of the temple tower. Stand near the bull and use the two rows of pavilions to lead the eye. Steps beside him climb over the rise towards Achyutaraya Temple. The rocks hold the heat, so carry water.'
						}
					],
					highlights: [
						{
							name: 'Stone pavilions',
							detail: 'Long rows of old shops and shelters on both sides, some two storeys high.'
						},
						{ name: 'Monolithic Nandi', detail: 'A huge bull cut from one boulder, at the far east end.' },
						{ name: 'The long view', detail: 'The whole street, lined up with the Virupaksha tower.' },
						{ name: 'Steps to Achyutaraya', detail: 'The path over the rise, near the Nandi.' },
						{
							name: 'Dark polished pillars',
							detail: 'Older columns reused in the two-storey building at the east end.'
						},
						{ name: 'Lamp post', detail: 'A tall stone post with metal spikes on top, in front of the Nandi.' }
					],
					photos: [
						{
							file: 'hampi-bazaar-and-nandi-monolith-towards-tower.jpg',
							width: 960,
							height: 1308,
							caption: 'Walking towards the Virupaksha tower, 2025.',
							credit: 'Dhavalappa',
							source:
								'https://commons.wikimedia.org/wiki/File:The_Virupaksha_temple.jpg'
						},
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
						'A 2.4 m monolithic Ganesha with a snake tied around his belly, in a pavilion from 1506. The name means “mustard-seed Ganesha”, a joke about his large belly.',
					facts: [
						{ name: 'Pavilion built', value: '1506' },
						{ name: 'Built by', value: 'A trader from Chandragiri' },
						{ name: 'Dedicated to', value: 'Ganesha, the elephant-headed god' },
						{ name: 'Size', value: 'About 2.4 m tall' },
						{ name: 'Material', value: 'One granite boulder' }
					],
					guide: [
						{
							title: 'A mustard seed joke',
							text: 'A mustard seed is one of the tiniest things in an Indian kitchen. This god is about 2.4 m tall and very round. So the local name is either a joke or a fond description of his smooth, round belly. Ganesha is the elephant-headed god who clears obstacles, and people pray to him before a journey or a new piece of work.'
						},
						{
							title: 'Why he wears a snake',
							text: 'The story behind the snake is a favourite in India. Ganesha loved food, and one day he ate so much that his stomach was ready to burst. He caught a snake and tied it round his belly like a belt to hold it together. Stand in front and you can see it clearly in the carving.'
						},
						{
							title: 'What his hands hold',
							text: 'He has four arms. The upper hands hold a goad, the hooked stick used to guide an elephant, and a noose. One lower hand holds his own broken tusk. The other once held a modak, a sweet dumpling, but that hand has been lost. In front, on a separate stone, look for his tiny vehicle, a rat.'
						},
						{
							title: 'Walk round the back',
							text: 'Go round to the back of the statue if you can. The carving there suggests a female figure. It is often explained as Ganesha’s mother, Parvati, with the child sitting in her lap. From the front you would never guess that she is there. Many people miss her.'
						},
						{
							title: 'A trader’s gift',
							text: 'The statue was cut from a boulder on the spot, and the open pavilion was put up round it. An inscription nearby says that a trader from Chandragiri, in today’s Andhra Pradesh, paid for the pavilion in 1506 in memory of a Vijayanagara king. The pillars are plain and square, so nothing distracts from the god.'
						},
						{
							title: 'Footprints just below',
							text: 'A few steps down the slope is a small, simple shrine. Inside, a pair of Vishnu’s footprints is carved into the natural rock, with a serpent curled round them. Back at the pavilion, the open sides let in soft light for most of the day, so photographs are easy. Please do not touch or climb on the statue.'
						}
					],
					highlights: [
						{ name: 'The snake belt', detail: 'Tied round Ganesha’s belly to stop it bursting.' },
						{
							name: 'The back of the statue',
							detail: 'A carved female figure, often explained as his mother, Parvati.'
						},
						{ name: 'Open pavilion', detail: 'Plain square pillars, put up in 1506.' },
						{ name: 'The little rat', detail: 'Ganesha’s vehicle, carved on a separate stone in front.' },
						{ name: 'Vishnu’s footprints', detail: 'Cut into the bedrock inside the small shrine just below.' }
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
					tip: 'Open pavilion with good views; quick stop. Walk all the way round the statue before you leave.'
				},
				{
					id: 'kadalekalu-ganesha',
					time: '11:20 am',
					duration: '20 min',
					name: 'Kadalekalu Ganesha',
					lat: 15.3328,
					lng: 76.4612,
					description:
						'A larger, 4.5 m Ganesha carved from one boulder, with the sanctum built around it. Its belly is said to look like a Bengal gram seed, a kind of chickpea. The tall slender pillars of its hall are among the most elegant in Hampi.',
					facts: [
						{ name: 'Dedicated to', value: 'Ganesha, the elephant-headed god' },
						{ name: 'Size', value: 'About 4.5 m tall' },
						{ name: 'Material', value: 'One granite boulder' },
						{ name: 'Known for', value: 'Tall, slim pillars and a giant statue' }
					],
					guide: [
						{
							title: 'Another joke in stone',
							text: 'The name means the Ganesha like a gram seed, a small Indian chickpea. As with his mustard-seed neighbour down the slope, someone was having fun, because this is one of the largest statues in Hampi. The two are often seen together, but this one has a real temple built round him.'
						},
						{
							title: 'Pillars unlike the rest',
							text: 'From outside, the shrine looks modest, with plain walls and a flat roof. Step into the open hall first and take in the pillars, which are unusually tall and slim for Hampi. Small scenes of gods, dancers and animals are carved on their faces. See if you can find the young Krishna up in a tree. He has stolen the clothes of the cowherd girls while they bathed, and they are asking for them back.'
						},
						{
							title: 'Into the dark room',
							text: 'Now go to the tall doorway and wait a moment for your eyes to adjust. The giant Ganesha almost fills the sanctum, the inner room of the god. In one left hand he holds a sweet, and his trunk curls across to reach it. This small, hungry gesture has survived even though a tusk and other parts are broken.'
						},
						{
							title: 'Rock first, walls later',
							text: 'No one dragged this statue up the hill. The sculptors carved the boulder where it stood, and the walls were raised around it afterwards. We do not have a firm date for it.'
						},
						{
							title: 'The broken belly',
							text: 'Part of the belly has been damaged. Guides often say that raiders smashed it in search of hidden treasure after the city fell in 1565. It is a good story, but nobody recorded what happened, so treat it as a story.'
						},
						{
							title: 'Shade, view and light',
							text: 'The hall faces east and looks over Hampi Bazaar, with Matanga Hill to one side and the river beyond. It is a fine place to rest in the shade. Morning sun reaches furthest into the hall and draws long stripes of shadow from the pillars. For the statue, hold your camera steady rather than using flash.'
						}
					],
					highlights: [
						{ name: 'The giant Ganesha', detail: '4.5 m tall and carved from a single boulder.' },
						{ name: 'Broken belly', detail: 'Guides often blame raiders looking for treasure.' },
						{ name: 'Slender pillars', detail: 'Unusually tall, with small carved scenes on their faces.' },
						{ name: 'Valley view', detail: 'The hall looks over Hampi Bazaar towards Matanga Hill.' },
						{ name: 'The sweet in his hand', detail: 'His trunk still reaches across to taste it.' },
						{ name: 'Krishna in the tree', detail: 'A playful pillar carving of the god with stolen clothes.' }
					],
					photos: [
						{
							file: 'kadalekalu-ganesha-statue.jpg',
							width: 1200,
							height: 675,
							caption: 'The Ganesha, seen through the sanctum door.',
							credit: 'Ajitparthan',
							licence: 'CC BY-SA 3.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Kadalekalu_Ganesa,_Hampi.JPG'
						},
						{
							file: 'kadalekalu-ganesha-hall.jpg',
							width: 1200,
							height: 800,
							caption: 'The open hall, with its tall carved pillars.',
							credit: 'Shagil Muzhappilangad',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Group_of_monuments_at_Hampi_by_Shagil_Kannur_(45).jpg'
						},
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
					tip: 'The hall faces east over Hampi Bazaar and Matanga Hill, so come in the morning if you want sun on the pillars.'
				},
				{
					id: 'krishna-temple-and-krishna-bazaar',
					time: '11:45 am',
					duration: '1 hr',
					name: 'Krishna Temple and Krishna Bazaar',
					lat: 15.3303,
					lng: 76.4605,
					description:
						'Built by Krishnadevaraya in 1513 after his campaign against Udayagiri. The gopuram, or gateway tower, shows soldiers and battle scenes. Opposite runs the broad Krishna Bazaar, with a large stepped tank and central pavilion beside it.',
					facts: [
						{ name: 'Built', value: 'Usually dated to 1513' },
						{ name: 'Built by', value: 'King Krishnadevaraya' },
						{ name: 'Dedicated to', value: 'Krishna as a small child' },
						{ name: 'Known for', value: 'Battle scenes on the gateway' },
						{ name: 'Material', value: 'Granite, with brick and plaster towers' }
					],
					guide: [
						{
							title: 'A temple for a victory',
							text: 'This temple is a victory monument. Krishnadevaraya, the most celebrated of the Vijayanagara kings, fought the Gajapati rulers of Odisha for the hill fort of Udayagiri, now in Andhra Pradesh. He brought home an image of the child Krishna and built this temple to house it. Taking a rival’s god was a sign of power, but the king also gave it an honoured new home.'
						},
						{
							title: 'Start at the east gateway',
							text: 'Stand by the road and look at the great ruined tower. Its base is granite, and the upper part is brick covered with plaster figures. Find the carvings of the ten forms of Vishnu, beginning with Matsya, the fish. Krishna is himself one of the forms in which Vishnu came to earth. Then walk through and turn round. Soldiers with shields, horses and elephants march across the tower’s inner side, facing the courtyard.'
						},
						{
							title: 'The stone that tells it',
							text: 'In the courtyard, find the tall inscribed slab. It records the king’s campaign and the founding of the temple. For historians, a dated stone like this is worth more than any legend. Even so, some writers give the temple’s date as 1515 instead of 1513.'
						},
						{
							title: 'Elephants at the steps',
							text: 'Stone elephants guard the steps up to the main hall. Beyond them are pillars with yalis, rearing lion-like beasts. The sanctum, the innermost room, is empty. The image was damaged, and it was taken to the museum in Chennai about a century ago. The plump child has lost his hands, and one probably held a ball of butter, his favourite food.'
						},
						{
							title: 'A market turned to fields',
							text: 'Cross the road and go down to the old market street, Krishna Bazaar. Festival chariots once rolled between its long rows of stone pavilions. After 1565 the shops fell silent and soil covered the ground. In 1917 an archaeologist found the whole street under crops. It has since been cleared, though banana plants still grow close by.'
						},
						{
							title: 'The quiet stepped tank',
							text: 'Follow the street and look to the left for the temple tank, a deep square pool with stone steps on every side. The steps let people reach the water however low it sank. Tanks like this were used for ritual bathing, and sometimes the gods were taken for a boat ride. The small pavilion stands in the middle. Late afternoon light is soft here, and still water gives good reflections. Watch your footing on the edges.'
						}
					],
					highlights: [
						{
							name: 'Battle scenes',
							detail: 'Soldiers and horses in the plaster of the gateway tower, on the side facing the courtyard.'
						},
						{ name: 'Inscribed slab', detail: 'The king’s own record of his victory, in the courtyard.' },
						{ name: 'Carved elephants', detail: 'Beside the steps of the main hall.' },
						{ name: 'Ten forms of Vishnu', detail: 'Carved on the great east gateway.' },
						{ name: 'Stepped tank', detail: 'Beside the old bazaar across the road, with a central pavilion.' },
						{
							name: 'The empty sanctum',
							detail: 'The child Krishna once here is now in the museum in Chennai.'
						},
						{
							name: 'Old granary',
							detail: 'A plain rectangular building with an Islamic look, probably used to store temple grain.'
						}
					],
					photos: [
						{
							file: 'krishna-temple-and-krishna-bazaar-court.jpg',
							width: 1200,
							height: 900,
							caption: 'The main temple in its court.',
							credit: 'Ms Sarah Welch',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:16th-century_Bala_Krishna_temple,_Kamalapura_Hampi_Hindu_monuments_Karnataka_2.jpg'
						},
						{
							file: 'krishna-temple-and-krishna-bazaar-tank-pavilion.jpg',
							width: 1200,
							height: 800,
							caption: 'The pavilion in the stepped tank at Krishna Bazaar.',
							credit: 'Ingo Mehling',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_Water_Tank_Pavilion.jpg'
						},
						{
							file: 'krishna-temple-and-krishna-bazaar-elephant.jpg',
							width: 1200,
							height: 800,
							caption: 'A stone elephant beside the steps to the hall.',
							credit: 'Ingo Mehling',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_-_Krishna_Temple_-_Mandapa_Elephant_-_2.jpg'
						},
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
						'At 6.7 m the largest monolith in Hampi, carved in 1528. Narasimha sits under a seven-headed serpent. Lakshmi once sat on his lap, but her figure was broken away, probably when the city fell in 1565. Her hand still rests on his back.',
					facts: [
						{ name: 'Built', value: '1528, in the reign of Krishnadevaraya' },
						{ name: 'Dedicated to', value: 'Narasimha, the man-lion form of Vishnu' },
						{ name: 'Size', value: '6.7 m tall' },
						{ name: 'Material', value: 'A single granite boulder' },
						{ name: 'Known for', value: 'The largest statue in Hampi' }
					],
					guide: [
						{
							title: 'Carved where it lay',
							text: 'This giant was not built up from blocks. The sculptors took one granite boulder and cut away everything that was not the god. The king, Krishnadevaraya, had already built the Krishna Temple close by, and he gave land to pay for the statue’s upkeep. An inscription dated April 1529 stands in front of it. It is among the last known records of his reign.'
						},
						{
							title: 'Reading the giant',
							text: 'Stand back at the gate first, to take in the whole shape. Narasimha sits cross-legged on the coils of the serpent Shesha, whose seven hoods rise behind his head like a canopy. Above them is an arch topped by a lion-like face. Then look at the bulging eyes, the wide mouth and the mane.'
						},
						{
							title: 'The man-lion’s story',
							text: 'The story goes that a tyrant could not be killed by man or beast, indoors or outdoors, by day or by night. When he threatened his own son Prahlada, who loved Vishnu, the god burst from a pillar as half man, half lion. He killed the tyrant at dusk, on a doorstep.'
						},
						{
							title: 'Fierce or gentle?',
							text: 'Many people call this statue Ugra Narasimha, the fierce one. But he was carved with his wife Lakshmi, goddess of good fortune, seated on his lap, and that is his calm and generous form. Her body is gone. Her hand remains on his back, with the rings and fingernails still clear. It is hard to see from the front, so ask a guide to show you a photograph.'
						},
						{
							title: 'What was broken and mended',
							text: 'The damage is usually blamed on the armies that sacked the city after the battle of 1565, though nobody recorded the moment. The legs were broken too. Repairs in the 1980s gave him new knees and the stone band that ties them together. Some experts dislike the band, because it makes him look like a god in a yoga pose.'
						},
						{
							title: 'Morning light',
							text: 'The statue faces east, so the early sun falls full on his face. Later in the day the front slips into shade. There is no roof, so even then the light is soft and even. Please stay outside the barrier and do not climb on the stone.'
						}
					],
					highlights: [
						{ name: 'The face', detail: 'Bulging eyes, a mane and a wide lion’s mouth.' },
						{
							name: 'Seven-headed serpent',
							detail: 'Its hoods shelter the statue, and its coils form the seat.'
						},
						{ name: 'Lakshmi’s hand', detail: 'It rests on his back, with rings and fingernails still clear.' },
						{ name: 'The arch', detail: 'Topped by a lion-like face.' },
						{ name: 'The knee band', detail: 'A modern repair from the 1980s, and still argued over.' }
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
					tip: 'Come in the morning if you can, when the sun lights his face. The knees and the band across them are from a later restoration.'
				},
				{
					id: 'badavilinga',
					time: '3:30 pm',
					duration: '15 min',
					name: 'Badavilinga',
					lat: 15.3293,
					lng: 76.4591,
					description:
						'A 3 m Shiva linga standing in water from an ancient channel. Legend says a poor peasant woman had it made, and badava means poor in Kannada. Priests have long climbed onto it to perform the daily worship.',
					facts: [
						{ name: 'Dedicated to', value: 'Shiva' },
						{ name: 'Size', value: 'About 3 m tall' },
						{ name: 'Material', value: 'A single block of stone' },
						{ name: 'Known for', value: 'The largest linga in Hampi' },
						{ name: 'In use', value: 'Yes, a priest worships here' }
					],
					guide: [
						{
							title: 'What a linga is',
							text: 'A linga is the smooth, rounded pillar in which Hindus worship the god Shiva. It is a sign of the god rather than a portrait of him. Most are small enough to wash and dress by hand. This one is taller than any person, and it is the largest in Hampi. It stands on a round base with a spout, a shape linked with the goddess.'
						},
						{
							title: 'Look for three eyes',
							text: 'Stand at the doorway and let your eyes get used to the shade. The stone looks plain at first. Then look for the fine lines cut into its face. They mark the three eyes of Shiva. The third eye is the one that sees beyond the everyday world, and in the stories its fire can burn a god to ash.'
						},
						{
							title: 'Why it stands in water',
							text: 'The floor stays wet because an old water channel runs through the shrine. Worshippers see a story in it. The river Ganga was so strong that her fall from heaven would have split the earth. Shiva caught her in his hair and let her down gently. In many temples a dripping pot hangs over the linga as a reminder. Here a whole stream does the work.'
						},
						{
							title: 'The poor woman’s gift',
							text: 'The story goes that a peasant woman paid for this linga. Another version says that she set up a small stone, and that it grew along with her faith. Nobody can prove either tale. Still, it is a good thought that the biggest linga in a city of kings may be named after somebody poor.'
						},
						{
							title: 'The priest who climbed',
							text: 'For decades an elderly priest came here to worship each day. There was no ladder, so he waded in and climbed the base to reach the top with sacred ash. Pictures of him at work became famous far beyond Hampi. Priests still carry on the daily worship.'
						},
						{
							title: 'Light from above',
							text: 'The shrine is open overhead, so sunlight drops straight onto the stone and ripples over the walls. The doorway faces east, which makes morning the best time for photographs. This is a living shrine. Take off your shoes if you are asked to, stay outside the chamber, and keep the water clean by throwing nothing in.'
						}
					],
					highlights: [
						{ name: 'The linga', detail: 'About 3 m tall, cut from one block of stone.' },
						{ name: 'Three lines', detail: 'They stand for the three eyes of Shiva.' },
						{ name: 'Water on the floor', detail: 'Fed by a channel from the days of the empire.' },
						{ name: 'Open roof', detail: 'Sunlight falls straight on the stone.' },
						{ name: 'Round base', detail: 'Its spout carries away the water poured in worship.' }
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
					tip: 'The doorway faces east, so the light is best in the morning. Around midday, the sun comes straight down through the open roof.'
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
					facts: [
						{ name: 'Built', value: 'Virabhadra image set up in 1545' },
						{ name: 'Built by', value: 'Jangamayya, an army commander' },
						{ name: 'Dedicated to', value: 'Virabhadra, and probably Vishnu across the road' },
						{ name: 'Size', value: 'Virabhadra is 3.6 m tall' },
						{ name: 'In use', value: 'Virabhadra yes, Chandikeshwara no' }
					],
					guide: [
						{
							title: 'Two temples, one bend',
							text: 'The main road squeezes between these two temples and bends sharply as it goes. On one side is a small whitewashed shrine that is busy with worshippers. On the other is a larger, silent temple with superb columns. Seen together, they show what Hampi’s temples were like in use, and what happened when worship stopped. Begin at the tall stone pillar near the Virabhadra temple. It was made to hold lamps, and the road now cuts it off from its own temple. At its foot are carved memorial stones. Some honour men who died in battle. One remembers a wife who died with her husband, a custom called sati, which was banned long ago.'
						},
						{
							title: 'Meet the warrior',
							text: 'Inside stands Virabhadra, with four arms holding a sword, a bow, an arrow and a shield. Local people call him Muddu Viranna. An inscription says that Jangamayya, a commander of the empire, set up the image in 1545. The priests belong to the Lingayats, a community devoted to Shiva that grew up outside the usual Brahmin priesthood.'
						},
						{
							title: 'Daksha’s new head',
							text: 'The story begins with Sati, the wife of Shiva. Her father Daksha held a great ceremony and insulted her husband, and she threw herself into the sacred fire. In his grief Shiva tore out a lock of his hair, and from it sprang Virabhadra, who cut off Daksha’s head. Later Shiva forgave him and brought him back to life, with the head of a goat or ram. Look for him as the small figure beside the giant.'
						},
						{
							title: 'A Vishnu temple in disguise',
							text: 'Now cross the road with care. The name Chandikeshwara suggests Shiva, but the carvings tell another story. Look on the inner pillars for Garuda, the eagle who carries Vishnu, and for Hanuman, the monkey hero. It is believed to have been a Vishnu temple, from about the same date. The inner chamber is empty. Outside, on the north side of the brick tower, try to find a crawling baby Krishna in worn plaster.'
						},
						{
							title: 'Beasts at the front',
							text: 'The front hall is the reason to linger. Its columns are carved as yalis, rearing lion-like beasts with elephants beneath their back feet. Walk along the row slowly, because the details change from one column to the next. Low sun brings out the carving best.'
						},
						{
							title: 'Good manners here',
							text: 'Virabhadra is a living temple. Take off your shoes, dress modestly, and do not take photographs inside. Across the road you may photograph freely.'
						}
					],
					highlights: [
						{ name: 'Virabhadra', detail: 'A 3.6 m figure with sword, bow, arrow and shield.' },
						{ name: 'Daksha', detail: 'The small figure at his side, with the head of a goat or ram.' },
						{
							name: 'Yali columns',
							detail: 'Rearing beasts above elephants, in the front hall of Chandikeshwara.'
						},
						{ name: 'Lamp pillar', detail: 'A tall stone pillar, cut off from its temple by the road.' },
						{ name: 'Memorial stones', detail: 'Carved stones at the foot of the lamp pillar.' },
						{
							name: 'Crawling Krishna',
							detail: 'Worn plaster figure on the north side of the Chandikeshwara tower.'
						}
					],
					tip: 'Most visitors drive straight past both. Watch for traffic when you cross, as the road bends sharply between them.',
					photos: [
						{
							file: 'uddana-virabhadra-and-chandikeshwara-chandikeshwara.jpg',
							width: 1200,
							height: 900,
							caption: 'The Chandikeshwara temple, across the road from Uddana Virabhadra.',
							credit: 'Rohit14400',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Chandikesvara_Temple_opposite_to_Uddana_Veerabhadra_Temple.jpg'
						},
						{
							file: 'uddana-virabhadra-and-chandikeshwara-court.jpg',
							width: 851,
							height: 1200,
							caption: 'The court of the Uddana Virabhadra temple, with its tall lamp pillar.',
							credit: 'Ingo Mehling',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_-_Uddana_Veerabhadra_Temple_-_Court.jpg'
						},
						{
							file: 'uddana-virabhadra-and-chandikeshwara-nandis.jpg',
							width: 1200,
							height: 803,
							caption: 'Three Nandis in the court, still marked in worship.',
							credit: 'Ingo Mehling',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_-_Uddana_Veerabhadra_Temple_-_Cows.jpg'
						}
					]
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
					facts: [
						{ name: 'Known for', value: 'Two boulders that formed a natural arch' },
						{ name: 'Material', value: 'Very ancient granite' },
						{ name: 'Local name', value: 'Akka Tangi Gudda' },
						{ name: 'Changed', value: 'Part of one boulder fell in 2011' }
					],
					guide: [
						{
							title: 'Elder and younger sister',
							text: 'In Kannada, the language of this region, these rocks are called Akka Tangi Gudda. Akka means elder sister, tangi means younger sister, and gudda means hill. No king ordered them and no mason shaped them. Yet for generations they were the landmark that told travellers they had nearly reached Hampi.'
						},
						{
							title: 'Why they became stone',
							text: 'The story goes that two sisters came to visit when the city was at its height. They were jealous of its beauty and spoke badly of it, and the goddess of the place turned them to stone. A kinder version says they only sat down to rest and never got up again. Ask a local person which one they grew up with.'
						},
						{
							title: 'The day the arch broke',
							text: 'The two stones leaned together, making an arch that people could walk under. It gave welcome shade in a hot place. Old photographs show a crack running through one boulder. In 2011 that stone split and part of it crashed down, and traffic was stopped for fear that more would fall. Some people blamed the shaking from vehicles, and others blamed quarrying nearby.'
						},
						{
							title: 'How nature stacks rocks',
							text: 'Visitors often ask who piled up Hampi’s boulders. Nobody did, and it was not an earthquake either. The granite here is among the oldest exposed rock on Earth. It cracked into blocks, and then sun, wind and rain wore away the edges and washed out the loose material. What stayed behind are rounded boulders, balanced where they were left.'
						},
						{
							title: 'The monkeys’ version',
							text: 'Legend has a livelier answer. This is said to be the land of the monkey kings in the Ramayana, the great epic about Prince Rama. The brothers Vali and Sugriva hurled rocks at each other in their quarrel, and the boulders still lie where they landed.'
						},
						{
							title: 'Where to stand',
							text: 'Stay well off the road, which passes very close, and do not go beneath the stones or climb on them. Step back far enough to see both sisters together and look for the place where the piece broke away. Late sun gives the granite a warm colour.'
						}
					],
					highlights: [
						{ name: 'The two boulders', detail: 'Once a natural arch beside the road.' },
						{ name: 'The break', detail: 'Where part of one stone fell in 2011.' },
						{ name: 'Balanced rocks', detail: 'The hills around show the same weathered granite.' },
						{
							name: 'Two legends',
							detail: 'Jealous sisters cursed by a goddess, or tired ones who sat down to rest.'
						},
						{ name: 'Old photographs', detail: 'They show the full arch, with a crack already in one stone.' }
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
					tip: 'Look from a safe distance and keep off the road. Then head back up Hemakuta for sunset.'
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
						'The tallest hill in the Sacred Centre and the best-known sunrise in Hampi. A small Virabhadra temple sits on top. In the Ramayana, Sugriva hid here because Vali could not set foot on the hill.',
					facts: [
						{ name: 'Known for', value: 'The highest viewpoint in the Sacred Centre' },
						{ name: 'Dedicated to', value: 'Virabhadra, a form of Shiva, on the summit' },
						{ name: 'Named after', value: 'The sage Matanga' },
						{ name: 'Climb', value: 'About 25 to 30 minutes' }
					],
					guide: [
						{
							title: 'The centre of everything',
							text: 'Matanga Hill stands in the middle of old Hampi, and the city was laid out around it. Researchers found that a line drawn north to south passes through three points: the Kodandarama Temple by the river, this summit, and the Hazara Rama Temple in the royal quarter. The kings may well have tied their own temple to the holy hill on purpose.'
						},
						{
							title: 'Climbing in the dark',
							text: 'The usual way up is a stepped stone ramp on the west side, and much of it is as old as the empire. Some steps are steep, broken or uneven, so take your time and keep your torch on the ground ahead. Do not follow the rougher side trails before daylight. Wear shoes that grip, and take extra care after rain.'
						},
						{
							title: 'A curse and a refuge',
							text: 'The hill is named after the sage Matanga, who is said to have lived here. In the Ramayana, the great epic about Prince Rama, the monkey king Vali killed a demon in the shape of a buffalo and hurled the body away. Its blood fell on the sage’s home. The angry Matanga swore that Vali would die if he ever came here. So when Vali turned on his brother Sugriva, this was the one place where Sugriva was safe. He was living in exile when Rama met him, and the two became friends.'
						},
						{
							title: 'The temple on top',
							text: 'The plain stone temple at the summit belongs to Virabhadra, the warrior form of Shiva. That may seem odd on a hill from a story about Rama, who is a form of Vishnu. In Hampi the two traditions have always lived side by side. If the shrine is open, take off your shoes and speak softly.'
						},
						{
							title: 'Turn slowly on the summit',
							text: 'Look east first, straight down on Achyutaraya Temple, with its walls set one inside the other and its long bazaar running north. Turn north for the river and the hills beyond it. To the west, the tower of Virupaksha rises over the village. To the south, an old canal winds through green banana fields towards the royal quarter.'
						},
						{
							title: 'When the light arrives',
							text: 'Be at the top before the sun is up, because the best colour often comes first. Then the light catches the boulders and they turn from grey to gold. For a picture of Achyutaraya Temple, wait a little until the sun reaches down into the valley. Keep back from the edges while you look through a camera, and start down before the heat builds.'
						}
					],
					highlights: [
						{ name: 'Sunrise', detail: 'The best-known dawn view in Hampi.' },
						{ name: 'Virabhadra temple', detail: 'The small shrine on the summit.' },
						{ name: 'Achyutaraya from above', detail: 'The whole temple plan, laid out in its valley.' },
						{ name: 'The river bend', detail: 'To the north, with Virupaksha to the west.' },
						{ name: 'Stone steps', detail: 'An old stepped ramp up the west side of the hill.' },
						{ name: 'Canal and banana fields', detail: 'A green ribbon through the rocks to the south.' }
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
						'Built in 1534 under Achyuta Deva Raya, one of the last great temples before the fall. It sits in a hollow between two hills inside two walls, with very fine pillar carvings. Sule Bazaar, the “courtesans’ street”, runs north to the river.',
					facts: [
						{ name: 'Built', value: '1534' },
						{ name: 'Built by', value: 'An officer of King Achyuta Deva Raya' },
						{ name: 'Dedicated to', value: 'Tiruvengalanatha, a form of Vishnu' },
						{ name: 'Style', value: 'Late Vijayanagara' },
						{ name: 'In use', value: 'No, the inner shrine is empty' }
					],
					guide: [
						{
							title: 'A temple with two names',
							text: 'In inscriptions this temple is called Tiruvengalanatha, after the form of Vishnu worshipped at Tirupati, a great pilgrimage town far to the south-east. People came to call it after Achyuta Deva Raya, the king of the time. He did not build it himself. The builder was one of his high officers, often said to be his brother-in-law. A whole new quarter of the city grew up around it.'
						},
						{
							title: 'Through the two gateways',
							text: 'Most Hindu temples face east. This one faces north, along the valley and towards the river. You pass under two ruined gopurams, or gateway towers, one behind the other. Each opens into a walled courtyard, with the smaller court set inside the larger. Covered walks once ran along the inside of both walls. In the outer court many of their pillars now lie where they fell.'
						},
						{
							title: 'Follow the pillars inwards',
							text: 'Inside the second gate, a small chamber faces the main shrine. It once held Garuda, the eagle who carries Vishnu. Behind it is the open hall, with some of the finest pillars in Hampi. At the front, soldiers ride yalis, which are lion-like beasts, and the yalis stand on elephants. Look closer for small scenes: Krishna playing his flute while calves listen, and the child Krishna dancing with a snake held by its tail.'
						},
						{
							title: 'A wedding every year',
							text: 'Two large carved guards with clubs flank the door of the inner shrine. The room beyond is dark and empty, except for bats. To the west is a separate shrine for the goddess. In the north-west corner of the outer court is the marriage hall, where the wedding of the god and goddess was celebrated each year.'
						},
						{
							title: 'The street outside',
							text: 'Now walk out along Sule Bazaar. It is about 50 m wide and close to half a kilometre long. Lines of stone pavilions stood on both sides, and it is remembered as a market for jewels, pearls and ivory. The name means the courtesans’ street, though nobody is sure how it began. Near the temple, look for two stone ramps, which were used for boarding the god’s festival chariot.'
						},
						{
							title: 'The tank and the silence',
							text: 'Near the river end is a stepped tank, with a small pavilion in the middle. Images of the god and goddess were taken there for a boat festival. Then, about 30 years after the temple was finished, the city fell in 1565. The worship stopped and grass took the street. Early morning is quiet and cool here. For the best photograph of the whole plan, look down from Matanga Hill.'
						}
					],
					highlights: [
						{ name: 'Two gateways', detail: 'One after the other, each leading to a walled court.' },
						{ name: 'Marriage hall', detail: 'Where the wedding of the deities was performed each year.' },
						{ name: 'Carved pillars', detail: 'Musicians, animals and scenes of the young Krishna.' },
						{ name: 'Sule Bazaar', detail: 'A broad, grassy street running north to the river.' },
						{ name: 'Stepped tank', detail: 'Beside the bazaar, with a small pavilion in the middle.' },
						{ name: 'Door guards', detail: 'Two large figures with clubs beside the inner shrine.' },
						{
							name: 'Chariot ramps',
							detail: 'Stone ramps near the temple, for boarding the festival chariot.'
						}
					],
					tip: 'Usually near-empty in the morning. Carry a small torch for the dark inner rooms.',
					photos: [
						{
							file: 'achyutaraya-temple-and-sule-bazaar-gateway.jpg',
							width: 1200,
							height: 804,
							caption: 'One of the two gateways on the way into the temple.',
							credit: 'Ingo Mehling',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Achyutaraya_Temple_-_Entrance_Gopuram_-_2.jpg'
						},
						{
							file: 'achyutaraya-temple-and-sule-bazaar-from-above.jpg',
							width: 1200,
							height: 675,
							caption: 'The whole temple from above, with its two walled courts.',
							credit: 'Schüler1000',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Achyutaraya_(Triuvengalantha)_Temple_-Hampi_-Karnataka_-20181016130231.jpg'
						},
						{
							file: 'achyutaraya-temple-and-sule-bazaar-tank.jpg',
							width: 1200,
							height: 800,
							caption: 'The stepped tank beside the bazaar, with its small island pavilion.',
							credit: 'iMahesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Temple_tank_to_South_West_of_the_Achyutaraya_complex.jpg'
						}
					]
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
					facts: [
						{ name: 'Dedicated to', value: 'Rama, with Sita and Lakshmana' },
						{ name: 'Size', value: 'Main figures about 4.5 m tall' },
						{ name: 'Material', value: 'Figures cut from a natural boulder' },
						{ name: 'Known for', value: 'The holiest bathing place in Hampi' },
						{ name: 'In use', value: 'Yes, a living temple' }
					],
					guide: [
						{
							title: 'Where the river turns',
							text: 'Stand on the steps and look at the water. The Tungabhadra is squeezed between two rocky hills here, and it bends sharply to the north. Hindus think of north as the direction of the holy Himalayas, so a river that turns that way is specially sacred. Pilgrims have bathed here for centuries, and many still do.'
						},
						{
							title: 'The story of the discus',
							text: 'A tirtha is a holy bathing place. A chakra is a wheel or discus, the spinning weapon of the god Vishnu. One legend says that Shiva gave Vishnu his discus on this spot. Others say the name comes from the water, which turns in slow circles. The surface can look calm while the current below is strong. In low water, look for the hollows that floods have worn into the rocks.'
						},
						{
							title: 'Rama with his bow',
							text: 'Kodandarama means Rama with his bow. In front of the temple a stone lamp pillar stands under a pipal, or sacred fig tree. Inside, Rama, Sita and Lakshmana stand about 4.5 m tall, all cut into the face of one boulder. The shrine seems to have been built round the figures, so the rock came first and the building second. Much of the rest has been altered in modern times.'
						},
						{
							title: 'Who is the monkey?',
							text: 'Look for the smaller monkey figure beside the family. In most Rama temples it would be Hanuman, but many people here say it is Sugriva. The story goes that Rama killed Vali, the monkey king who had driven out his brother Sugriva, and then crowned Sugriva on this spot.'
						},
						{
							title: 'Carvings along the bank',
							text: 'The boulders downstream are an open-air gallery. A lingam is a rounded stone that stands for Shiva. On one flat rock, sculptors cut a neat grid of small lingas, said to number 1,008, with a smaller group of 108 close by. Another rock shows Vishnu asleep on the coils of a serpent. Some carvings go under water when the river is high, so what you can see changes with the season.'
						},
						{
							title: 'Visiting a living temple',
							text: 'Worship still goes on here, so take off your shoes, dress modestly and keep your voice low. Ask before you photograph the figures or people who are bathing. Do not swim, and keep back from wet rock, because the current is dangerous. Early morning is the best time for pictures, with soft light on the river and few people on the steps.'
						}
					],
					highlights: [
						{ name: 'Rama, Sita and Lakshmana', detail: 'Cut into the face of one boulder, about 4.5 m tall.' },
						{ name: 'Chakratirtha', detail: 'The sacred bathing place at the river’s sharp bend.' },
						{ name: 'Reclining Vishnu', detail: 'Asleep on a serpent, carved in the rocks nearby.' },
						{ name: 'Rows of small lingas', detail: 'Cut in a neat grid into the riverside stone.' },
						{ name: 'Lamp pillar', detail: 'A stone column for lamps, under the tree in front of the temple.' },
						{ name: 'The monkey figure', detail: 'Said by many to be Sugriva, not Hanuman.' }
					],
					tip: 'The riverside carvings are not signposted; ask a guide or local.',
					photos: [
						{
							file: 'kodandarama-temple-and-chakratirtha-riverbank.jpg',
							width: 1200,
							height: 797,
							caption: 'The riverbank at Chakratirtha, with the long pillared walk behind.',
							credit: 'Aleksandr Zykov',
							licence: 'CC BY-SA 2.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi,_India_(21011546188).jpg'
						},
						{
							file: 'kodandarama-temple-and-chakratirtha-river-pavilion.jpg',
							width: 1200,
							height: 795,
							caption: 'A pavilion among the boulders on the water’s edge near Chakratirtha.',
							credit: 'Ashwin Kumar',
							licence: 'CC BY-SA 2.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_Ruins_(20198164885).jpg'
						}
					]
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
					facts: [
						{ name: 'Material', value: 'Split bamboo with a waterproof cover' },
						{ name: 'In use', value: 'Since at least the 1500s' },
						{ name: 'Known for', value: 'Having no front and no back' },
						{ name: 'Once carried', value: 'People, horses, oxen and even cannon' }
					],
					guide: [
						{
							title: 'A basket that floats',
							text: 'A coracle looks like a giant floating basket, and that is nearly what it is. Split bamboo is woven into a wide, shallow bowl, then covered with sheeting and sealed with tar. In older times leather did the same job. Before you climb in, look at the weave on the inside. The crossed strips let the bowl bend a little when it meets a rock.'
						},
						{
							title: 'What a traveller saw',
							text: 'The Portuguese traveller Domingo Paes came here around 1520, when the city was at its height. He wrote that people crossed the river in boats as round as baskets, made of cane and covered in leather. The larger ones could take fifteen or twenty people, and even horses and oxen, though most animals swam. He also noticed that the boats kept turning round because they could not go straight. You will soon see what he meant.'
						},
						{
							title: 'Cannon in a basket',
							text: 'These boats were serious transport. A British officer recorded that in 1812 an army unit took its heavy guns across the Tungabhadra in basket boats, without even lifting them off their carriages. Coracles suited this river well. They are light enough to carry, need very little depth, and can slip between boulders where a long boat would stick.'
						},
						{
							title: 'How the boatman steers',
							text: 'With no front or back, the boat goes wherever the paddle pulls it. The boatman uses a single paddle and draws the water towards him from side to side. If he stops, the boat begins to spin, and he may do that on purpose for fun. Tell him first if you get dizzy.'
						},
						{
							title: 'What to look for',
							text: 'Granite boulders rise straight out of the river, rounded by many thousands of years of weather. Watch the rocks near the waterline for small shrines and carvings, including lingas, the rounded stones that stand for Shiva. Some are hard to see from the path. Ask the boatman to pause beside them.'
						},
						{
							title: 'Staying safe and dry',
							text: 'Ask for a life jacket and wear it. Step into the middle of the boat, sit low, and stay seated. Do not go when the river is high after rain or a release from the dam, even if someone offers. Early or late in the day the light is softer, the rocks glow, and there is less glare. Keep your phone or camera on a strap.'
						}
					],
					highlights: [
						{ name: 'The boat', detail: 'A round bowl of woven bamboo, sealed with tar.' },
						{ name: 'Waterline carvings', detail: 'Small shrines that are hard to see from the path.' },
						{ name: 'Boulder banks', detail: 'Granite rising straight out of the river.' },
						{ name: 'The single paddle', detail: 'It pulls the boat along, and can also set it spinning.' },
						{ name: 'The weave', detail: 'Crossed bamboo strips, best seen from inside the bowl.' }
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
					facts: [
						{ name: 'Dedicated to', value: 'Hanuman, also called Anjaneya' },
						{ name: 'Set up by', value: 'The saint Vyasatirtha, by tradition' },
						{ name: 'Material', value: 'Carved on a granite boulder' },
						{ name: 'Known for', value: 'Hanuman seated in meditation' },
						{ name: 'In use', value: 'Yes, a living shrine' }
					],
					guide: [
						{
							title: 'A quiet Hanuman',
							text: 'Hanuman is the monkey hero of the Ramayana, the great story of Rama. Most images show him flying, fighting or kneeling before Rama. Here he sits still with his legs crossed. He wears a crown. His right hand is raised in the sign of teaching, and his left rests in the sign of meditation. That calm pose makes this shrine special to his followers.'
						},
						{
							title: 'Reading the diagram',
							text: 'A yantra is a sacred diagram used in prayer. This one is a star with six points, made from two crossed triangles, with Hanuman in the centre. Around the star runs a ring of twelve monkeys. Look closely and you will see that each one holds the tail of the next, so the circle has no gap.'
						},
						{
							title: 'The monkey that kept escaping',
							text: 'The story goes that the saint Vyasatirtha used to pray on these rocks. He drew Hanuman in charcoal, but when his prayers ended, the drawing vanished and a live monkey leapt away. This happened for twelve days. At last he drew the yantra round the figure, and Hanuman stayed. The twelve monkeys are said to stand for the twelve days.'
						},
						{
							title: 'The saint behind the story',
							text: 'Vyasatirtha was a real person. He was a scholar, a teacher and a writer of songs, who guided the court of Vijayanagara and was honoured by King Krishnadevaraya. He died in 1539. Tradition says that he set up 732 images of Hanuman, and that this was the first. Followers also sing a short hymn to this Hanuman that is said to be his.'
						},
						{
							title: 'How to visit',
							text: 'This is an active shrine, busiest on Saturdays, a day many people keep for Hanuman. Leave your shoes outside, dress modestly and let worshippers go first. Ask before you take a photograph of the image. It may be covered with coloured paste, cloth or flowers, so the carving can be hard to make out. Real monkeys live here too, so keep food out of sight.'
						},
						{
							title: 'The view outside',
							text: 'Before you go down, stand on the boulders beside the shrine and look over the river. The holy bend of Chakratirtha is below you, with rocky hills beyond. Late afternoon light is kind to the rocks, but leave while you can still see your footing.'
						}
					],
					highlights: [
						{ name: 'Hanuman in meditation', detail: 'Seated cross-legged, not flying or kneeling.' },
						{ name: 'The yantra', detail: 'The six-pointed sacred diagram around him.' },
						{ name: 'Twelve monkeys', detail: 'A ring round the diagram, each holding the next one’s tail.' },
						{ name: 'River view', detail: 'From the boulders beside the shrine.' },
						{ name: 'The two hands', detail: 'The right is raised to teach, the left rests in meditation.' }
					],
					photos: [
						{
							file: 'yantrodharaka-anjaneya-riverside-walk.jpg',
							width: 1200,
							height: 800,
							caption: 'The stone path and pillared walk by the river, near the shrine.',
							credit: 'iMahesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Mandapa_at_Sri_Yantrodharaka_Hanuman_Temple,_Hampi.jpg'
						},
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
						'The Varaha gateway carries the boar, the royal emblem of the Vijayanagara kings. Sugriva’s Cave is where Sita’s jewels were hidden, according to legend; the coloured streaks of Sita Saragu are said to be marks from her sari.',
					facts: [
						{ name: 'Known for', value: 'The royal crest of Vijayanagara' },
						{ name: 'Crest shows', value: 'Boar, sword or dagger, sun and moon' },
						{ name: 'Gateway', value: 'Large, and never finished' },
						{ name: 'The cave', value: 'A natural gap under leaning boulders' }
					],
					guide: [
						{
							title: 'Three stops, one path',
							text: 'This stretch of the riverside path packs several stories into a short walk. The Varaha Temple stands at the river end of the ruined market street that runs down from Achyutaraya’s temple. The cave and the streaked rock are further along, on the way to the Vittala Temple.'
						},
						{
							title: 'Finding the royal crest',
							text: 'Walk into the large gateway of the Varaha Temple and look at the inner walls. A boar stands facing an upright blade, and the sun and moon are above. This was the crest of the Vijayanagara kings, used as a flag or a coat of arms might be elsewhere. They seem to have borrowed the boar from the Chalukyas, a famous older family of kings.'
						},
						{
							title: 'Why a boar',
							text: 'Varaha is the boar form of the god Vishnu. In the story, a demon dragged the earth to the bottom of the ocean, and the boar dived down and lifted it out on his tusks. For a king, whose duty was to protect the land, it was a fitting sign. The sun and moon are often read as a wish that his rule would last as long as they do.'
						},
						{
							title: 'Whose temple was it?',
							text: 'The name is a local one, taken from the crest, and it may mislead. Some experts think that this was really a temple of Shiva. The gateway itself was never finished, so notice how plain some of the stone is. A short walk to the east, a small temple was built over a boulder carved with Vishnu asleep on his serpent.'
						},
						{
							title: 'The cave of the jewels',
							text: 'Further on, look for a gap under leaning boulders, often marked with red and white stripes, which are a sign of a holy place. In the Ramayana, the demon king Ravana carried Sita away through the sky, and she dropped her jewels in a piece of cloth. The story goes that Sugriva, the exiled monkey king, kept them safe in this cave. When Rama came searching for his wife, the jewels showed him that she had passed this way.'
						},
						{
							title: 'Marks on the rock',
							text: 'On the sheet of rock nearby, pale streaks are pointed out as the marks of Sita’s trailing garment. They are natural bands in the stone, but pilgrims have been shown them for generations. Low sun in the morning or late afternoon makes both the streaks and the carved crest easier to see. Mind your head in the cave, take a torch, and treat it as a shrine.'
						}
					],
					highlights: [
						{ name: 'Royal crest', detail: 'Boar, upright dagger, sun and moon, on the Varaha gateway.' },
						{
							name: 'Sugriva’s Cave',
							detail: 'The gap between boulders where, in legend, Sita’s jewels were kept.'
						},
						{ name: 'Sita Saragu', detail: 'Streaks in the rock, said to be marks of her sari.' },
						{ name: 'Unfinished gateway', detail: 'Plain blocks show where the carvers never finished.' },
						{ name: 'Red and white stripes', detail: 'Painted on the rocks to mark the cave as holy.' }
					],
					tip: 'All along the riverside trail.',
					photos: [
						{
							file: 'varaha-temple-sugrivas-cave-sita-saragu-gateway.jpg',
							width: 1200,
							height: 801,
							caption: 'The entrance tower of the Varaha Temple.',
							credit: 'Rohit14400',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Varaha_Temple_(Entrance_tower),_Hampi.jpg'
						},
						{
							file: 'varaha-temple-sugrivas-cave-sita-saragu-hall.jpg',
							width: 1200,
							height: 801,
							caption: 'The hall and sanctum inside the Varaha Temple’s court.',
							credit: 'Rohit14400',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Varaha_Temple_(Rectangular_sanctum),_Hampi.jpg'
						},
						{
							file: 'varaha-temple-sugrivas-cave-sita-saragu-sugrivas-cave.jpg',
							width: 621,
							height: 576,
							caption: 'Sugriva’s Cave, with the streaks on its rock face.',
							credit: 'Dr Murali Mohan Gurram',
							licence: 'CC BY-SA 3.0',
							source:
								'https://commons.wikimedia.org/wiki/File:SUGREEVA%27S_CAVE-Hampi-Dr._Murali_Mohan_Gurram_(1).jpg'
						}
					]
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
						'Stone pillars in the riverbed are the remains of an old bridge towards Anegundi, of uncertain date. The Purandara Mandapa is linked to Purandara Dasa, the father of Carnatic music.',
					facts: [
						{ name: 'Bridge date', value: 'Uncertain: 14th or 16th century' },
						{ name: 'Bridge style', value: 'Rows of single-stone pillars' },
						{ name: 'Hall named after', value: 'Purandara Dasa, singer and saint' },
						{ name: 'Material', value: 'Granite' }
					],
					guide: [
						{
							title: 'A bridge without a deck',
							text: 'Stand on the bank and look out at the rows of stone pillars in the water. They once supported stone beams, and flat slabs were laid across the beams to make the road. Each upright is a single block of granite. The method is the same one used for the long pillared halls of the city’s market streets. Here the builders simply took it into the river.'
						},
						{
							title: 'Choosing the place',
							text: 'The builders chose their spot with care. The river splits here round small rocky islands, so they could cross in shorter steps over shallower water. The crossing led towards Anegundi, on the far bank, an older fortified town that stayed important after the capital moved south. The city was never on one bank alone, and people, animals and goods had to move between the two.'
						},
						{
							title: 'When was it built?',
							text: 'Nobody is sure. A popular account says that a prince called Kampa Bhupa, brother of King Harihara the Second, built it in the 14th century. But the traveller Domingo Paes, who was here around 1520, wrote about crossing in round boats and said nothing of a bridge. For that reason, some historians think it is later. One even doubted that it was ever finished.'
						},
						{
							title: 'The singer’s hall',
							text: 'The low, open hall by the river is a mandapa, which means a pillared hall. It is named after Purandara Dasa. According to tradition he was a rich merchant who gave away everything to become a wandering singer. He is believed to have spent his last years here, and he died in 1564, the year before the city fell. Look on the pillars for a carved singer holding a tamburi, a long-necked string instrument.'
						},
						{
							title: 'Songs still in use',
							text: 'Purandara Dasa wrote in Kannada, the everyday language of the region, so that ordinary people could understand him. Many of his songs end with the name Vittala, the god of the great temple nearby. He also arranged the graded exercises with which students of South Indian classical music, called Carnatic music, still begin. Musicians honour him here on the yearly day of his death.'
						},
						{
							title: 'Water, light and safety',
							text: 'In the monsoon the river can flow right into the hall. If it is wet, stay out, because the stone is slippery and the current is strong. In the dry season it is a calm place to rest. Early and late in the day, the low sun gives the pillars long shadows and clear reflections.'
						}
					],
					highlights: [
						{ name: 'Bridge pillars', detail: 'Rows of stone uprights still standing in the river.' },
						{ name: 'Purandara Mandapa', detail: 'The low, open hall at the water’s edge.' },
						{ name: 'The far bank', detail: 'Looking across towards Anegundi.' },
						{ name: 'The carved singer', detail: 'On a pillar in the hall, holding a tamburi.' },
						{ name: 'Rocky islands', detail: 'The builders used them to shorten the crossing.' }
					],
					photos: [
						{
							file: 'old-bridge-pillars-and-purandara-mandapa-bridge-pillars.jpg',
							width: 1024,
							height: 682,
							caption: 'What is left of the old bridge’s stone pillars.',
							credit: 'Robert Helvie',
							licence: 'CC BY-SA 3.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Virupapuragaddi,_Karnataka,_India_-_panoramio.jpg'
						},
						{
							file: 'old-bridge-pillars-and-purandara-mandapa-purandara-mandapa.jpg',
							width: 1200,
							height: 900,
							caption: 'Purandara Mandapa, with the river high around it.',
							credit: 'Dr Murali Mohan Gurram',
							licence: 'CC BY-SA 3.0',
							source:
								'https://commons.wikimedia.org/wiki/File:PURANDARADASA_MANTAPA-Hampi-Dr._Murali_Mohan_Gurram_(1).jpg'
						},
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
					tip: 'Sit at the hall’s edge with the river at your feet, but only when the water is low.'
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
						'A 5 m stone frame where, by tradition, the king was weighed on special days against gold or precious stones, which were then given to priests and, some say, the poor.',
					facts: [
						{ name: 'Size', value: 'About 5 m high' },
						{ name: 'Material', value: 'Granite' },
						{ name: 'Also called', value: 'Tula Bhara, or Tulapurusha Dana' },
						{ name: 'Known for', value: 'Weighing the king against treasure' }
					],
					guide: [
						{
							title: 'A gift as heavy as a king',
							text: 'The Kannada name is Tula Bhara, which means weighing on a scale. On special days, such as an eclipse, a coronation or the new year, a great pair of scales was hung from this beam. The king sat on one side, and gold or jewels were piled on the other until the two were level. The treasure was then given away, mostly to Brahmins, the priests and scholars.'
						},
						{
							title: 'Look under the beam',
							text: 'Stand beneath the frame and look up. Three stone loops are carved on the underside of the beam. The scales were fixed to these only when they were needed. Now step back and look at the top. The beam carries small stone roofs, like the ones on a gopuram, or temple gateway tower. They make a simple frame look like a sacred doorway.'
						},
						{
							title: 'Finding the king',
							text: 'Look low down, at the base of one pillar. A worn carving shows a king with two queens. Many people think he is Krishnadevaraya with his wives, though no name is carved beside him. The sculpture is small and rough, so most visitors walk straight past. Morning light helps to bring it out.'
						},
						{
							title: 'Did it really happen?',
							text: 'The custom is well recorded. Inscriptions say that Krishnadevaraya made this gift at Amaravati, far to the east, during his wars of the 1510s. His brother Achyutaraya was weighed against pearls at Kanchipuram in 1533. An old Sanskrit book on gifts says that the giver should wear his armour and ornaments and hold his sword. It also warns him not to keep the gold in his house for long.'
						},
						{
							title: 'Faith and theatre',
							text: 'The gift was an act of faith, meant to clear away misfortune. It was also a public show of wealth and generosity, on the road to the city’s most splendid temple. The custom has not died out. In some South Indian temples, people are still weighed against offerings such as fruit, sugar or grain.'
						},
						{
							title: 'Then and now',
							text: 'A photograph taken in 1856 shows the frame almost as you see it, with one more small ornament on top of the beam. For a good picture, use the pillars to frame the two-storey gateway and the ruined temple behind. Please do not climb on the base, because the king’s carving is already very worn.'
						}
					],
					highlights: [
						{ name: 'The stone frame', detail: 'Two granite pillars and a beam, about 5 m high.' },
						{ name: 'Stone loops', detail: 'Three of them under the beam, where the scales were hung.' },
						{
							name: 'The king’s carving',
							detail: 'A worn relief of a king and two queens at the foot of one pillar.'
						},
						{ name: 'Little roofs', detail: 'Small stone towers along the top of the beam.' },
						{ name: 'Two-storey gateway', detail: 'An open stone pavilion just behind the frame.' }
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
						'The most ornate temple in Hampi, enlarged by one ruler after another in the 16th century and probably never finished. The stone chariot is a shrine for Garuda and appears on the ₹50 note. The musical pillars of the main hall are now cordoned off.',
					facts: [
						{ name: 'Built', value: 'Mostly early to mid 16th century' },
						{ name: 'Dedicated to', value: 'Vittala, a form of Vishnu' },
						{ name: 'Gateways', value: '1513, linked to Krishnadevaraya’s queens' },
						{ name: 'Main hall', value: '1554' },
						{ name: 'Known for', value: 'The stone chariot and the musical pillars' }
					],
					guide: [
						{
							title: 'A courtyard of many patrons',
							text: 'Nobody knows for certain who began this temple. Most of what you see was added in the 16th century, when each ruler and noble tried to outdo the last. Two of the gopurams, or gateway towers, are dated to 1513 and linked to the queens of Krishnadevaraya. Go in by the eastern gateway and pause. The walled court is about 150 m long, and its halls stand around the shrine like buildings in a small city.'
						},
						{
							title: 'Why the chariot has elephants',
							text: 'Garuda is the eagle who carries Vishnu, so his shrine was given the form of a chariot and set facing the god. It looks like one carving, but it is built from many granite blocks with very fine joints. Horses once pulled it. The two elephants were moved here later, and you can still find the horses’ tails and back legs behind them. Photographs from 1856 show a brick tower on top, which has since gone. Look beneath the body for faint traces of paint. Please do not climb on it.'
						},
						{
							title: 'The hall that made music',
							text: 'Now face the main hall, or mandapa. It was added in 1554, only eleven years before the city fell. Its outer pillars are clusters of slim columns cut from one block, and many gave out a note when tapped. A popular story says that British officials cut some open to find the secret, and found only solid stone. Tapping has damaged them, so today we look and do not touch.'
						},
						{
							title: 'Horses, traders and puzzles',
							text: 'Walk round the base of the hall. A long line of horses is led by men in foreign dress, a reminder of the trade that supplied the army. Then look for yalis, the lion-like beasts that rear up from the pillars. One small carving is a visual trick. Cover part of it with your hand, without touching the stone, and it becomes a different animal.'
						},
						{
							title: 'The god who left',
							text: 'Vittala is also called Vithoba, and his most loved temple is at Pandharpur in western India. The story goes that his image was brought here from Pandharpur, and that a poet-saint named Bhanudas later carried it home. Whatever the truth, the sanctuary is empty now, and there is no daily worship.'
						},
						{
							title: 'After the city fell',
							text: 'In 1565 the city was looted. Archaeologists have found signs of fire and deliberate breaking in this temple. Before you leave, visit the side halls, including one with a hundred pillars from about 1516. They give welcome shade at midday. For photographs of the chariot, low sun early or late in the day brings out the carving best.'
						}
					],
					highlights: [
						{ name: 'Stone chariot', detail: 'A shrine to Garuda, built from closely fitted granite blocks.' },
						{
							name: 'Musical pillars',
							detail: 'Clusters of slim columns in the main hall. Please do not tap them.'
						},
						{
							name: 'Horse traders',
							detail: 'A long frieze of horses and foreign grooms round the base of the hall.'
						},
						{ name: 'Trick carving', detail: 'One pillar carving that reads as several animals.' },
						{ name: 'Side halls', detail: 'Open pavilions with yali columns around the court.' },
						{
							name: 'Horses’ tails',
							detail: 'Behind the elephants, all that is left of the chariot’s first team.'
						},
						{ name: 'Hundred-pillar hall', detail: 'A large hall on the south side, dated to about 1516.' }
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
						},
						{
							file: 'vittala-temple-and-the-stone-chariot-gateway.jpg',
							width: 960,
							height: 1280,
							caption: 'The ruined eastern gateway, with its broken crown.',
							credit: 'Kaalayathri',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_-_Echos_of_empire.png'
						},
						{
							file: 'vittala-temple-and-the-stone-chariot-slim-pillars.jpg',
							width: 960,
							height: 1280,
							caption: 'Clusters of slim pillars on the main hall, 2024.',
							credit: 'A. Murali',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_8,_Karnataka_12.jpg'
						},
						{
							file: 'vittala-temple-and-the-stone-chariot-elephant.jpg',
							width: 960,
							height: 638,
							caption: 'A stone elephant beside the steps of a hall.',
							credit: 'PrevinNK',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_Heritage_-_Elephant.JPG'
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
						'A market street almost 1 km long, running east from the temple and remembered as a place where horses were traded. A stepped tank lies along it.',
					facts: [
						{ name: 'Built', value: 'Around the 16th century, with the temple' },
						{ name: 'Size', value: 'Almost 1 km long' },
						{ name: 'Style', value: 'Open stone pavilions on both sides' },
						{ name: 'In use', value: 'Until the city fell in 1565' },
						{ name: 'Known for', value: 'Horse trading and chariot processions' }
					],
					guide: [
						{
							title: 'A street for a god',
							text: 'Stand with the temple gateway behind you and look east. This was both a market and a sacred road. At festivals, an image of the god was pulled along it in a tall wooden chariot, while crowds watched from the sides. That is why the street is so wide and so straight. The other great temples of the city have streets like this too, so once you know the pattern you will see it everywhere.'
						},
						{
							title: 'Reading the broken pavilions',
							text: 'The rows of granite pillars on each side were long, open pavilions. Slabs of stone lay across the tops to make flat roofs. Shops, stores and resting places for pilgrims would have filled them, with cloth and mats for shade. Those softer things rotted or burned long ago, so you have to add the colour and noise yourself. Some of the pillars have been set upright again in modern times.'
						},
						{
							title: 'Why horses mattered',
							text: 'Guides remember this as a horse market. A kingdom at war needed horses, and good ones were hard to breed in this climate. They came by sea from Arabia and Persia to ports on the west coast, then travelled inland on foot. The kings paid high prices, and for a time the Portuguese controlled much of the trade. The foreign grooms carved on the temple’s main hall belong to the same story.'
						},
						{
							title: 'The hall of toy horses',
							text: 'Part of the way along the street, look for a ruined temple with horses rearing up from its front pillars, each with a rider. Its Kannada name is Kudure Gombe, which is often translated as toy horse. Most temples here have lions or elephants in this position. Some people think that horse traders paid for it, but there is no proof. Inside, only the empty base of an image remains.'
						},
						{
							title: 'A tank for floating gods',
							text: 'Near the horse pillars is a large stepped tank, called a pushkarani, with a small pavilion in the middle. Temple tanks were used for ritual bathing. In boat festivals, images of the gods were floated across the water to a pavilion like this one. The steps are uneven, so take care, and please do not swim.'
						},
						{
							title: 'Slow down here',
							text: 'Many visitors ride past in the battery car and see almost nothing. Walk at least one way if the heat allows. You may share the street with goats and birds. In the early morning or late afternoon, the pillars throw long shadows across the road, and a low viewpoint makes the rows seem endless. There is little shade, so carry water.'
						}
					],
					highlights: [
						{ name: 'The street', detail: 'Almost 1 km of ruined market pavilions.' },
						{ name: 'Stepped tank', detail: 'With a pavilion at its centre, used for boat festivals.' },
						{ name: 'Birds and goats', detail: 'A quiet place, away from the temple crowds.' },
						{
							name: 'Horse pillars',
							detail: 'Rearing horses with riders on the front of the Kudure Gombe hall.'
						},
						{ name: 'Temple view', detail: 'Look back west along the street to the gateway.' }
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
						},
						{
							file: 'vittala-bazaar-and-tank-street-2024.jpg',
							width: 960,
							height: 1280,
							caption: 'A pavilion and rows of pillars along the street, 2024.',
							credit: 'A. Murali',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_8,_Karnataka_07.jpg'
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
						'Talarigatta was a toll gate on the road to the Anegundi crossing. The graceful Gejjala Mandapa, at the far end of Vittala Bazaar from the temple, is passed by almost everyone.',
					facts: [
						{ name: 'Built', value: 'Vijayanagara period, before 1565' },
						{ name: 'Style', value: 'Two-storey city gate and an open pillared hall' },
						{ name: 'Material', value: 'Granite, with brick and plaster above' },
						{ name: 'Known for', value: 'Collecting tolls on the river road' }
					],
					guide: [
						{
							title: 'The gate on the river road',
							text: 'Talarigatta Gate stood on the main road between the royal quarter and the river crossing to Anegundi. Its name is usually explained as the place where tolls were collected. Traders bringing goods from the north had to stop, answer questions and pay. For many travellers, this narrow opening was their first close look at the capital.'
						},
						{
							title: 'How the gate worked',
							text: 'Stand to one side, well clear of the traffic, because the road still runs through. The gate is built into the city wall, and you can see the line of heavy stones running away on both sides. The passage is tight on purpose. A crowd or an enemy could only come through a few at a time. Now look up. On the upper floor is a small pavilion for the guards, with plaster arches in a style borrowed from the Muslim kingdoms to the north.'
						},
						{
							title: 'Gods at the doorway',
							text: 'City gates in India often had shrines beside them, so that people could pray before a journey or give thanks after it. There are small shrines on both sides of this one. On the northern side, look for a carving of the monkey god Hanuman in his heroic form. If someone is praying, wait quietly and do not photograph them without asking.'
						},
						{
							title: 'A hall without an answer',
							text: 'The Gejjala Mandapa stands near the road at the eastern end of Vittala Bazaar. A mandapa is a pillared hall. No inscription tells us what this one was for. It stands where the chariot street ends, so many think that the image of the god rested here during the yearly festival, before it was taken back to the temple. The raised floor would have let everyone see.'
						},
						{
							title: 'Reading the pillars',
							text: 'Walk all the way round before you step up. Two rings of square pillars hold the roof, one inside the other. Above are the remains of brick and plaster work, which once made the skyline much richer than it is now. Then choose one pillar and look at it from top to bottom. Small figures are carved on its faces, and each side is different.'
						},
						{
							title: 'Take your time',
							text: 'Most people pass both places at speed on the way to the stone chariot. That is a pity, because the stonework here is close to that of the more famous halls, and you may well have it to yourself. Morning and late afternoon light reaches in between the pillars and picks out the small carvings.'
						}
					],
					highlights: [
						{
							name: 'Talarigatta Gate',
							detail: 'A narrow, two-storey toll gate that the road still runs through.'
						},
						{ name: 'Gejjala Mandapa', detail: 'A raised hall with two rings of carved pillars.' },
						{ name: 'Small figures', detail: 'Carved on the hall’s pillars.' },
						{ name: 'Guards’ pavilion', detail: 'On the gate’s upper floor, with plaster arches.' },
						{ name: 'Hanuman shrine', detail: 'On the northern side of the gate.' }
					],
					tip: 'Optional; then take an auto to the Zenana Enclosure on the same ticket.',
					photos: [
						{
							file: 'talarigatta-gate-and-gejjala-mandapa-gate.jpg',
							width: 1200,
							height: 800,
							caption: 'Talarigatta Gate, with the road still running through it.',
							credit: 'Apoorva Ramesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Entrance_to_Historical_World_of_Hampi.jpg'
						},
						{
							file: 'talarigatta-gate-and-gejjala-mandapa-gejjala-mandapa.jpg',
							width: 1200,
							height: 800,
							caption: 'Gejjala Mandapa, on the way to Vittala Temple.',
							credit: 'iMahesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Gejjala_Mandapa_on_the_way_to_Vitthala_temple_(04).jpg'
						}
					]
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
						'A temple usually dated to the 14th century, now several metres below ground after being buried under silt for centuries. The inner shrine is often partly flooded.',
					facts: [
						{ name: 'Built', value: 'Usually dated to the 14th century, in stages' },
						{ name: 'Dedicated to', value: 'Shiva, as Prasanna Virupaksha' },
						{ name: 'Style', value: 'Plain early Vijayanagara' },
						{ name: 'Inscription', value: '1513, a gift of villages' },
						{ name: 'Known for', value: 'Lying below the present ground level' }
					],
					guide: [
						{
							title: 'Not a secret temple',
							text: 'This temple was not built to be hidden. When it was in use, the ground around it was lower. After the city was abandoned, soil and rubbish washed in and piled up until little more than the top could be seen. It was cleared in the 1980s. From the lawns you can hardly tell how large it is. Only when you reach the edge does the whole building appear below you.'
						},
						{
							title: 'The name on the stone',
							text: 'People call it the Underground Shiva Temple, but its proper name is Prasanna Virupaksha. Virupaksha is the form of Shiva worshipped in the great temple by Hampi Bazaar, and Prasanna means pleased or kindly. We know the name from an inscription dated 1513, in the time of King Krishnadevaraya. It records a gift of villages, whose income would have paid for the worship here. The stone slab stands in a more ornate hall outside the south-west part of the wall.'
						},
						{
							title: 'Walking down and in',
							text: 'You enter from the east, as in most temples here. The gopuram, or gateway tower, has lost its upper part. Beyond it are a porch, two pillared halls and then the small, dark inner shrine. Each space is darker and closer than the one before. This is planned, so that you leave the bright world behind as you come near the god. A narrow passage runs round the shrine, for walking round it in prayer.'
						},
						{
							title: 'Plain pillars, great age',
							text: 'Compare the pillars with those of Vittala Temple. Here they are thick and square, with very little carving. That plainness is one reason why experts think that the temple is early. It was not all built at once, though. Extra halls and side shrines were added over the years, and one small shrine still has part of its brick top.'
						},
						{
							title: 'Why it is wet',
							text: 'The floor lies so low that water collects in it, and the inner parts can be flooded for much of the year. Do not wade in to reach the shrine, because you cannot see the floor. The stones are slippery, the ceilings are low and bats live in the dark corners. A small torch helps, but please keep it off the bats.'
						},
						{
							title: 'Quiet and photographs',
							text: 'There is no regular worship today, but it is still a temple, so keep your voice low. For the best picture, stay up on the grass and look down over the flat roofs. When the water inside is still, it reflects the pillars in the light from the doorway.'
						}
					],
					highlights: [
						{ name: 'Sunken temple', detail: 'The roof is about level with the lawns around it.' },
						{ name: 'Wet sanctum', detail: 'The inner shrine, often partly flooded.' },
						{ name: 'Plain pillars', detail: 'The simple, heavy style of an early building.' },
						{ name: 'Broken gateway', detail: 'The eastern gopuram, without its upper part.' },
						{
							name: 'Inscription hall',
							detail: 'An ornate hall outside the wall, with the stone slab of 1513.'
						}
					],
					tip: 'Cool and quiet early in the morning.',
					photos: [
						{
							file: 'underground-shiva-temple-entrance.jpg',
							width: 1200,
							height: 800,
							caption: 'The gateway, down the steps from the garden.',
							credit: 'iMahesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Galigopura_of_Underground_Shiva_Temple.jpg'
						},
						{
							file: 'underground-shiva-temple-flooded-hall.jpg',
							width: 1200,
							height: 800,
							caption: 'The pillared hall, often standing in water.',
							credit: 'Rupeshsarkar',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Prasanna_Virupaksha_Temple_in_Hampi_-_Rupesh_Sarkar_-_1.jpg'
						},
						{
							file: 'underground-shiva-temple-roof-level.jpg',
							width: 1200,
							height: 800,
							caption: 'The temple from the side, with its roof close to the ground.',
							credit: 'iMahesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Perspective_view_of_Underground_Shiva_Temple.jpg'
						}
					]
				},
				{
					id: 'hazara-rama-temple',
					time: '8:10 am',
					duration: '45 min',
					name: 'Hazara Rama Temple',
					lat: 15.3178,
					lng: 76.4688,
					description:
						'The kings’ private chapel. Outer walls show the Mahanavami parade of elephants, horses and dancers; inside the court, the Ramayana is told panel by panel. Four finely carved dark pillars inside show forms of Vishnu and other gods.',
					facts: [
						{ name: 'Built', value: 'Early 15th century' },
						{ name: 'Built by', value: 'King Devaraya I' },
						{ name: 'Dedicated to', value: 'Rama, a form of Vishnu' },
						{ name: 'Known for', value: 'The story of the Ramayana in stone' },
						{ name: 'In use', value: 'No regular worship; the shrine is empty' }
					],
					guide: [
						{
							title: 'The royal family’s temple',
							text: 'This temple is small because it did not need to be large. It stood in the middle of the royal quarter and served the king and his family. Inscriptions name the builder as Devaraya I, who ruled in the early 15th century, and call the god Ramachandra. The popular name is often translated as a thousand Ramas, and the walls soon show you why. A gate just to the south led to the palace enclosure.'
						},
						{
							title: 'Outside, a parade',
							text: 'Begin outside the high wall and read it from the bottom up. Elephants march along the lowest row. Above them come horses with their grooms, then soldiers, then dancing women and musicians. This is the great Mahanavami festival, much as foreign visitors described it. Walk beside the wall and you move with the parade.'
						},
						{
							title: 'Inside, a picture book',
							text: 'Go in through the eastern gateway. The Ramayana is the story of Prince Rama, whose wife Sita is stolen by the demon king Ravana. It is carved on the shrine in three rows. Start at the bottom and walk with the shrine on your right. When you have gone all the way round, move up to the next row. It opens with the old king praying for sons.'
						},
						{
							title: 'Scenes to find',
							text: 'Look for Rama breaking the great bow to win Sita, and for Sita being carried away. Find Hanuman, the monkey hero, leaping over the sea to Lanka. Ravana is easy to spot, as he has ten heads. The smaller shrine beside the main one has more stories. They include Rama’s twin sons, Lava and Kusha, and Vishnu as the man-lion Narasimha.'
						},
						{
							title: 'Four dark pillars',
							text: 'Step into the hall and let your eyes adjust. The room is plain, which makes the four pillars in the middle stand out. They are cut from a dark, fine stone and polished until they shine. The sculptors could carve this stone in much finer detail than granite. In the inner shrine is an empty base with three holes, probably for images of Rama, Sita and his brother Lakshmana.'
						},
						{
							title: 'Old, new and missing',
							text: 'The open hall at the front was added about a hundred years after the temple. The brick and plaster tower has been heavily restored. The images that people once worshipped here are gone. For photographs, low sun from the side makes the shallow carvings stand out. Please do not touch them, because the oil on our hands harms the stone.'
						}
					],
					highlights: [
						{
							name: 'Parade walls',
							detail: 'Elephants, horses, soldiers and dancers in rows on the outer wall.'
						},
						{ name: 'The Ramayana in stone', detail: 'Told in three rows around the main shrine.' },
						{ name: 'Black pillars', detail: 'Four polished columns with forms of Vishnu and other gods.' },
						{ name: 'Lava and Kusha', detail: 'Rama’s twin sons, on the walls of the smaller shrine.' },
						{
							name: 'Empty base',
							detail: 'Three holes where images of Rama, Sita and Lakshmana probably stood.'
						}
					],
					photos: [
						{
							file: 'hazara-rama-temple-temple.jpg',
							width: 1200,
							height: 801,
							caption: 'The main temple, with the smaller shrine on the left.',
							credit: 'Rohit14400',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hazara_Rama_Temple_,_Hampi.jpg'
						},
						{
							file: 'hazara-rama-temple-ramayana-panels.jpg',
							width: 1200,
							height: 800,
							caption: 'Scenes from the Ramayana on the temple wall.',
							credit: 'Jean-Pierre Dalbéra',
							licence: 'CC BY 2.0',
							source:
								'https://commons.wikimedia.org/wiki/File:(12)_Stone_bas_relief_Ramayana_carvings_at_the_Hindu_temple_Hazara_Rama_Vishnu_Avatars_Hampi_Karnataka_India_2014.jpg'
						},
						{
							file: 'hazara-rama-temple-black-pillars.jpg',
							width: 1200,
							height: 900,
							caption: 'The polished black pillars inside the hall.',
							credit: 'Ms Sarah Welch',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:15th_century_Hazara_Rama_temple_square_mandapa_with_four_pillars,_Hampi_Hindu_monuments_Karnataka_2.jpg'
						},
						{
							file: 'hazara-rama-temple-outer-wall.jpg',
							width: 1200,
							height: 900,
							caption: 'Rows of carvings on the outer wall, with elephants at the bottom.',
							credit: 'Ms Sarah Welch',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:15th_century_Hazara_Rama_temple_outer_wall_with_Maha_Ramanavami_procession,_Hampi_Hindu_monuments_Karnataka_2.jpg'
						},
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
						'The seat of royal power; the wooden palaces burned in 1565. The Mahanavami Dibba is a high stone platform from which the king watched Dasara, its sides carved with hunts, dancers and foreign envoys. The Great Stepped Tank was found only in the 1980s.',
					facts: [
						{ name: 'In use', value: '14th century to 1565' },
						{ name: 'Built by', value: 'Several kings, in many stages' },
						{ name: 'Material', value: 'Granite, dark green schist and lost timber' },
						{ name: 'Tank size', value: 'About 22 m wide and nearly 7 m deep' },
						{ name: 'Known for', value: 'The Dasara platform and the stepped tank' }
					],
					guide: [
						{
							title: 'A palace without walls',
							text: 'The kings of Vijayanagara ruled from inside these long walls. What you see is mostly foundations, because the upper parts were timber and burned when the city fell in 1565. Floors were laid over older floors, so we know that the kings kept rebuilding. Just outside the wall, on the west side, look for a heavy door cut from a single slab and carved to look like wood.'
						},
						{
							title: 'The hall of a hundred pillars',
							text: 'West of the great platform is a wide base with a hundred square stone footings in neat rows. Each has a socket that held a wooden pillar. This is thought to be the audience hall, where the king heard requests and gave judgement. Stand among the sockets and imagine the forest of columns.'
						},
						{
							title: 'Climbing the great platform',
							text: 'Dibba means mound, and Mahanavami is the great ninth day of the autumn festival also called Dasara. The platform has three levels, built at different times. Guides give its height as anything from 8 to 12 m. Before you climb, look at the lowest carvings on the south side. They show royal hunts, dancers with sticks, camels, and foreigners in long coats and pointed hats. The west side was later covered in dark green stone. Footings at the top show that a wooden pavilion stood there.'
						},
						{
							title: 'Nine nights of festival',
							text: 'The festival honoured the goddess Durga and her victory over a buffalo demon. It also let the king show his strength to his nobles. The Persian envoy Abdur Razzaq, who came in 1443, wrote of a thousand elephants, singers, dancers and fireworks. The Portuguese traveller Domingo Paes described the festival again about 80 years later.'
						},
						{
							title: 'The tank like a puzzle',
							text: 'Now walk south to the stepped tank, dug out by archaeologists in the 1980s. Its five levels are made of small pyramids of steps. The dark stone is not local. Marks on the blocks told the builders the side, the row and the place of each one, so it was planned elsewhere and put together here. Stone channels brought in the water. Do not climb down.'
						},
						{
							title: 'The dark chamber',
							text: 'South-west of the platform, steps lead down through a narrow passage to a small room of green stone. People call it the secret chamber. It may have been a treasury or a shrine. Use a torch and mind your head. End on top of the platform in early or late light, when the low sun draws out the plan of the whole palace below.'
						}
					],
					highlights: [
						{
							name: 'Mahanavami Dibba',
							detail: 'A three-level platform with carvings of hunts, dancers and envoys.'
						},
						{
							name: 'Great Stepped Tank',
							detail: 'Dark stone steps, some blocks still showing masons’ marks.'
						},
						{ name: 'Audience hall', detail: 'A hundred stone sockets that held wooden pillars.' },
						{ name: 'Underground chamber', detail: 'A dark passage and small room below ground level.' },
						{ name: 'Water channels', detail: 'Raised stone gutters that fed the tanks.' },
						{ name: 'Stone door', detail: 'Cut from a single slab, just outside the enclosure wall.' },
						{ name: 'Great bath', detail: 'A long pool by the southern wall, about 62 m by 22 m.' }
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
						},
						{
							file: 'royal-enclosure-and-mahanavami-dibba-stepped-tank.jpg',
							width: 950,
							height: 713,
							caption: 'The Great Stepped Tank.',
							credit: 'Dharani Prakash',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_aug09_243.jpg'
						}
					],
					tip: 'Look for the secret underground chamber and the masons’ marks on the tank blocks.'
				},
				{
					id: 'queens-bath',
					time: '10:40 am',
					duration: '40 min',
					name: 'Queen’s Bath',
					lat: 15.3134,
					lng: 76.4725,
					description:
						'Plain outside; inside, a 15 m pool ringed by a corridor of balconies and Indo-Islamic vaulted ceilings, each one different. A moat ran all the way round it.',
					facts: [
						{ name: 'Built', value: 'Probably early 16th century' },
						{ name: 'Style', value: 'Indo-Islamic, with arches, vaults and plaster' },
						{ name: 'Size', value: 'About 30 m square, with a pool 1.8 m deep' },
						{ name: 'Known for', value: 'A plain shell with a decorated interior' }
					],
					guide: [
						{
							title: 'A plain box with a secret',
							text: 'From the outside you might take this for a storehouse, and that is part of its charm. Walk round to the entrance and look down at the narrow ditch beside the wall. This was a moat, and it once held water. People crossed it by a small bridge, so it was easy to keep strangers out while the bath was in use. Then step in, and the blank walls give way to arches, balconies and light.'
						},
						{
							title: 'Walk around the pool',
							text: 'The large square pool in the middle is open to the sky, and a covered walk runs all the way round it. Balconies lean out over the water on carved supports, each with small arched windows. Imagine sitting there with your feet above the water on a hot afternoon. On the north side, steps go down to the floor. Near the centre, look for the marks where four pillars stood. They probably held up a small pavilion in the middle of the water.'
						},
						{
							title: 'Look up at the ceilings',
							text: 'Each part of the corridor has its own small vault, and no two are quite the same. The flowers and geometric patterns are not carved stone. They are stucco, a fine lime plaster that was shaped by hand before it set. The pointed arches and vaults come from the Islamic architecture of the Deccan, the high plain of south-central India. Hindu kings here admired that style and used it for their pleasure buildings. The Lotus Mahal has plasterwork so similar that the two are thought to be of the same period.'
						},
						{
							title: 'Where the water came from',
							text: 'Find the stone channel that enters on the east side. It was the last part of a long system of raised channels, called aqueducts. The ground here is solid rock, so nobody could simply dig a well beside the bath. One early archaeologist, Longhurst, thought that bullocks hauled water up from a well further away, and that it then ran here by its own weight.'
						},
						{
							title: 'Was it really for queens?',
							text: 'Nobody knows. The name is a modern one, and no inscription explains the building. It stands well away from the enclosure that is said to have housed the royal women. It may have been a pleasure house for the king and his court, and some writers think that it was a bath for men and travellers. Guides often say that King Achyuta Deva Raya built it, but that is not proved.'
						},
						{
							title: 'Light and shade',
							text: 'The pool is dry today, so the shapes are easy to see. Stand in a corner of the corridor and look along two sides at once. For photographs, come when the sun is high enough to light the pool floor, and use an arch as a dark frame. Please do not touch the plaster, because it crumbles easily.'
						}
					],
					highlights: [
						{ name: 'The pool', detail: '15 m across, 1.8 m deep and open to the sky.' },
						{ name: 'Balconies', detail: 'Leaning out over the water on carved supports.' },
						{ name: 'Plaster vaults', detail: 'A different pattern over each part of the corridor.' },
						{ name: 'The moat', detail: 'A dry ditch round the outside, once crossed by a small bridge.' },
						{ name: 'Water inlet', detail: 'A stone channel on the east side that filled the pool.' },
						{ name: 'Lost pavilion', detail: 'Marks of four pillars near the centre of the pool.' }
					],
					tip: 'The small Chandrashekhara temple next door is almost always empty.',
					photos: [
						{
							file: 'queens-bath-outside.jpg',
							width: 1200,
							height: 796,
							caption: 'The plain outside wall of the Queen’s Bath.',
							credit: 'Jean-Pierre Dalbéra',
							licence: 'CC BY 2.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Le_bain_de_la_Reine_(Hampi,_Inde)_(14296042492).jpg'
						},
						{
							file: 'queens-bath-balconies.jpg',
							width: 1200,
							height: 800,
							caption: 'The balconies over the empty pool.',
							credit: 'Rajeshodayanchal',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Group_of_monuments_at_Hampi_karnataka-35.jpg'
						},
						{
							file: 'queens-bath-pool.jpg',
							width: 1200,
							height: 900,
							caption: 'Inside, where arches and balconies look down on the pool.',
							credit: 'Vinayaraj',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_Queen%27s_Bath_-_hamvrvb102k22_(10).jpg'
						}
					]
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
						'An eight-sided pool with a platform in the middle; a bent city gate with reliefs of Bhima and Draupadi; and a stately Jain temple from 1385 with a lamp pillar cut from a single stone.',
					facts: [
						{ name: 'Temple built', value: '1385, in the reign of Harihara II' },
						{ name: 'Temple built by', value: 'Irugappa, a Jain general and minister' },
						{ name: 'Temple dedicated to', value: 'Kunthunatha, the 17th Jain teacher' },
						{ name: 'Octagonal Bath', value: 'About 24 m across' },
						{ name: 'Known for', value: 'Three quiet sites in very different styles' }
					],
					guide: [
						{
							title: 'Eight sides of water',
							text: 'The Octagonal Bath lies a little below ground level. Water filled the ring between the platform in the middle and the pillared walk around it. The remains of a small pavilion stand on the platform. Look for the small round holes in the wall of the basin, where water flowed in. The bath is simple and geometric, and quite unlike the ornate Queen’s Bath. Do not confuse it with the Octagonal Pavilion, a separate building on the main road.'
						},
						{
							title: 'A gate that slows you down',
							text: 'Bhima’s Gate is a lesson in defence. Walk through the arch and a great wall blocks your way. You must turn, and turn again, before you can leave. Attackers could not charge straight through, and they could not see who was waiting round the corner. Now look up at the arch. It has no curved ring of stones. Each layer of granite sticks out a little further than the one below, until the two sides almost meet. This is called corbelling.'
						},
						{
							title: 'Bhima and Draupadi',
							text: 'The gate is named after its carving of Bhima, the strongest of the five Pandava brothers in the Mahabharata, a great Indian epic. He carries a heavy club and a flower. The story goes that Draupadi, the brothers’ wife, longed for a rare scented blossom, and Bhima crossed forests to bring it to her. Other panels are darker. A powerful man named Kichaka had insulted Draupadi, and Bhima killed him in a fight. Look for Draupadi tying up her hair, a sign that she has been avenged.'
						},
						{
							title: 'The oil-woman’s temple',
							text: 'Ganigitti means the oil-woman, and nobody remembers why the temple has that name. It was built in 1385 by Irugappa, a Jain general who served a Hindu king. Jains follow a path of non-violence, taught by 24 great teachers. This temple honours the 17th, Kunthunatha. His image is gone, but the pedestal remains. Over the doorway, find a small seated Jain figure under three umbrellas, one above the other. Three more, in worn plaster, sit above the porch.'
						},
						{
							title: 'A pillar that keeps records',
							text: 'The tall lamp column in front was cut from one stone. It is square at the base and round towards the top. Its inscription names the king, the builder and the date, which is why we know so much about this temple and so little about its neighbours. Then step back to see the tower. Its flat stone layers shrink as they rise, like a stepped pyramid. That shape looks back to the older temples of Hemakuta Hill.'
						},
						{
							title: 'Before you move on',
							text: 'The temple faces north, so its front is often in shade. Early or late light picks out the steps of the tower from the side. Bhima’s Gate is a short way off along a dirt track, so wear proper shoes and take water.'
						}
					],
					highlights: [
						{ name: 'Octagonal Bath', detail: 'A ring-shaped pool with a platform in the middle.' },
						{ name: 'Bhima’s Gate', detail: 'A bent passage, with reliefs of Bhima and Draupadi.' },
						{ name: 'Lamp column', detail: 'In front of Ganigitti, with an inscription from 1385.' },
						{ name: 'Stepped roof', detail: 'Ganigitti’s pyramid-shaped tower of shrinking stone layers.' },
						{ name: 'Doorway figure', detail: 'A seated Jain teacher under three umbrellas.' },
						{ name: 'Corbelled arch', detail: 'Granite layers that reach towards each other at Bhima’s Gate.' }
					],
					tip: 'Three quiet stops on the road to Kamalapura.',
					photos: [
						{
							file: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple-octagonal-bath.jpg',
							width: 1200,
							height: 675,
							caption: 'The Octagonal Bath, with its platform in the middle.',
							credit: 'iMahesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Octagonal_Bath_during_sunset_(02).jpg'
						},
						{
							file: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple-bhimas-gate.jpg',
							width: 1200,
							height: 800,
							caption: 'Bhima’s Gate.',
							credit: 'Rupeshsarkar',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Bhima%27s_Gate_at_Hampi_-_Rupesh_Sarkar_-_6.jpg'
						},
						{
							file: 'octagonal-bath-bhimas-gate-ganigitti-jain-temple-jain-temple.jpg',
							width: 1200,
							height: 800,
							caption: 'The front of the Ganigitti Jain Temple.',
							credit: 'iMahesh',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Flat_elevation_of_Ganagitti_Sri_Jaina_Basadi.jpg'
						}
					]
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
						'The highlight of this museum, run by the Archaeological Survey of India, is a large scale model of the whole site. There are also sculptures, hero stones, copper-plate grants, coins and weapons.',
					facts: [
						{ name: 'Opened', value: '1972, in the present building' },
						{ name: 'Run by', value: 'Archaeological Survey of India' },
						{ name: 'Collection', value: 'Four galleries around a courtyard' },
						{ name: 'Known for', value: 'A scale model of the whole ruined city' }
					],
					guide: [
						{
							title: 'Start with the model',
							text: 'A visit here helps the ruins make sense. At the entrance you are met by figures of King Krishnadevaraya and two of his queens. Go on to the large model in the courtyard, which shows the river, the ridges and the main monuments. Walk around it and trace the route you have followed so far. You will see how the builders used the hills as natural walls, and why the sacred and royal quarters are set apart. A second, smaller model shows the royal centre in more detail.'
						},
						{
							title: 'From stables to galleries',
							text: 'British officers began to gather loose sculptures from the ruins, and for years they were stored in the Elephant Stables. They moved to this building in 1972. Many pieces come from shrines that have lost their roofs, or have vanished altogether. When you stand in an empty temple elsewhere in Hampi, remember that some of its missing figures may be in a museum.'
						},
						{
							title: 'The many faces of Shiva',
							text: 'The sculpture gallery is strong on Shiva, one of the great Hindu gods. Look at how much he changes. As Virabhadra he is a fierce warrior, armed and angry. As Bhairava he is frightening. As Bhikshatana he is a wandering beggar. In the central hall, a linga, the smooth pillar that stands for Shiva, faces Nandi, his bull. They are set out as they would be in a temple, with a doorway in front.'
						},
						{
							title: 'Stones that remember people',
							text: 'Some of the most moving things here are not gods. Hero stones were put up for men who died fighting, often to protect a village or its cattle. Sati stones remember widows who died on their husbands’ funeral fires, a practice that was banned long ago. Read them slowly, from the bottom upwards. On many such stones the battle is at the foot, and heaven is at the top.'
						},
						{
							title: 'Coins and copper letters',
							text: 'Do not miss the coins, in gold and copper. They are tiny, but they show the wealth of the empire and the gods its kings honoured. Near them are copper plates covered with writing. These were legal papers made to last. When a king gave away land, the gift was cut into metal, and the plates were often held together by a ring.'
						},
						{
							title: 'What the diggers found',
							text: 'The last gallery goes back before the empire, with prehistoric finds from the area. It also has broken porcelain, iron tools and plaster figures from the digs. Photographs show the excavations in the royal area between 1976 and 1998. Compare them with what you saw there. Ask the staff before you take pictures, and give yourself time to look at the model again on your way out.'
						}
					],
					highlights: [
						{ name: 'Site model', detail: 'The whole city, its hills and river, in the courtyard.' },
						{ name: 'Royal statues', detail: 'Krishnadevaraya with two of his queens, at the entrance.' },
						{ name: 'Hero stones', detail: 'Memorials to fallen warriors.' },
						{ name: 'Coins', detail: 'Tiny pieces showing the gods the kings honoured.' },
						{ name: 'Old photographs', detail: 'The royal area being excavated between 1976 and 1998.' },
						{ name: 'Copper plates', detail: 'Royal gifts of land, written on metal.' },
						{ name: 'Shiva sculptures', detail: 'The god as warrior, beggar and terrifying guardian.' }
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
						'A large temple from about 1540 on the edge of Kamalapura, with a huge 64-pillared hall. It shows the late Vijayanagara style without the crowds of Vittala.',
					facts: [
						{ name: 'Built', value: 'About 1540' },
						{ name: 'Built by', value: 'Usually linked to King Achyuta Deva Raya' },
						{ name: 'Dedicated to', value: 'Rama at his coronation' },
						{ name: 'Size', value: 'One of the largest temple enclosures in Hampi' },
						{ name: 'In use', value: 'No longer used for worship' }
					],
					guide: [
						{
							title: 'A temple with its own town',
							text: 'This was once the centre of its own suburb. New districts of the city had their own temples, markets and streets. This one is said to have been named after Varadadevi, the queen of King Achyuta Deva Raya. Two of his inscriptions have been found here, and so the temple is usually dated to his reign, though some writers think that it is a little older. It is dedicated to Rama at the moment of his coronation, which is what Pattabhirama means.'
						},
						{
							title: 'Space before stone',
							text: 'The first thing you feel is space. Visitors usually come in from the south, because the great east gateway is closed. Walk to the middle of the courtyard and turn slowly. A pillared shelter runs along the inside of the outer wall. Pilgrims could rest there, out of the sun. The whole yard was once paved with granite slabs, and some are now missing.'
						},
						{
							title: 'Inside the 64 pillars',
							text: 'Climb the steps to the main hall, between stone yalis, which are imaginary beasts with the look of a lion. The 64 pillars stand in eight rows of eight, like the squares on a chessboard. Those at the edge are the most elaborate. Look for slender columns grouped around a thicker one, much like those at Vittala. On the plainer pillars, every side has small carved panels. Try to find Hanuman, the monkey hero, and Garuda, the eagle who carries Vishnu.'
						},
						{
							title: 'Into the dark shrine',
							text: 'Beyond the open hall is a closed one, with a porch on each side. Behind it is the sanctum, the small inner room where the image of Rama once stood. A dark passage goes around it, so that worshippers could walk in a circle about the god. The room is empty today. The story told here is that the image was destroyed after the empire’s defeat in 1565.'
						},
						{
							title: 'Granite below, brick above',
							text: 'Now look at the east gateway tower, called a gopuram. The lower part is granite, which can carry great weight. The upper floors are brick and lime mortar, which are lighter, and were covered with plaster figures. A few still hold on. In a photograph from 1856, you can see how it looked before modern repairs. The smaller shrine to the north-west was for the goddess, and the hall on the south side was probably used for the yearly wedding of the god and goddess.'
						},
						{
							title: 'When to come',
							text: 'You may well be the only visitor. The temple faces east, so morning sun reaches into the great hall. In the afternoon, stand in the courtyard and photograph the inner side of the gateway, which catches the western light. Watch your step on the uneven paving.'
						}
					],
					highlights: [
						{ name: 'The courtyard', detail: 'One of the largest and emptiest in Hampi.' },
						{ name: 'Main hall', detail: '64 pillars, with clusters of columns along the edge.' },
						{ name: 'Gateway tower', detail: 'With some of its plaster figures still in place.' },
						{ name: 'Pillared shelter', detail: 'A long covered walk inside the outer wall.' },
						{ name: 'Goddess shrine', detail: 'A smaller temple north-west of the main one.' },
						{ name: 'Stone yalis', detail: 'Lion-like beasts beside the steps and on the pillars.' }
					],
					photos: [
						{
							file: 'pattabhirama-temple-gopuram.jpg',
							width: 1200,
							height: 800,
							caption: 'The east gopuram from inside the court.',
							credit: 'Aravindreddy.d',
							licence: 'CC BY-SA 3.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Pattabhirama_Temple_Gopuram.JPG'
						},
						{
							file: 'pattabhirama-temple-main-temple.jpg',
							width: 1200,
							height: 800,
							caption: 'The main temple in its wide paved court.',
							credit: 'Dineshkannambadi',
							licence: 'CC BY-SA 3.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Pattabhirama_temple_in_Hampi_1.JPG'
						},
						{
							file: 'pattabhirama-temple-pavilion.jpg',
							width: 1200,
							height: 900,
							caption: 'The tall pillared pavilion outside the temple.',
							credit: 'Sakthibalan',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Pattabhirama_Temple_12_Pillared_Mandapam_closeup_side_view_1.jpg'
						},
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
						'In the Zenana Enclosure: the Lotus Mahal, a two-storey pavilion with lotus-bud arches, and beside it the Elephant Stables, 11 chambers under domes of alternating shapes, with watchtowers and Guards’ Quarters.',
					facts: [
						{ name: 'Built', value: 'Probably 15th or 16th century' },
						{ name: 'Style', value: 'Indo-Islamic, with Hindu roofs and bases' },
						{ name: 'Material', value: 'Brick, lime mortar and plaster on a stone base' },
						{ name: 'Lotus Mahal', value: 'Two storeys, 24 pillars and nine towers' },
						{ name: 'Elephant Stables', value: 'Eleven chambers in one long row' }
					],
					guide: [
						{
							title: 'Behind the high walls',
							text: 'The high walls and watchtowers here led people to call it the Zenana, the enclosure of the royal women. Look at the wall from the side. It grows thinner as it rises, so it was built for privacy and not to resist an army. Historians are still not sure who really used the place. In the grass you can see the stone base of a large palace. Its upper parts have gone.'
						},
						{
							title: 'Petals of the Lotus Mahal',
							text: 'Walk all the way round the Lotus Mahal before you look closely. Its plan steps in and out on every side, and its arches have many curves, like the petals of an opening bud. Twenty-four pillars hold up the floor above, where the windows once had wooden shutters. Now look at the roof. Eight small pyramids surround a taller one, like the towers of a Hindu temple. Islamic arches below and temple roofs above became the special style of the court.'
						},
						{
							title: 'Palace or meeting room?',
							text: 'No inscription tells us what the Lotus Mahal was for. Guides often speak of queens enjoying the breeze. A map from 1799 calls it the council chamber, where the king met his ministers. The staircase is another puzzle. It looks so awkward that the archaeologist Longhurst thought the builders had forgotten it, and added it at the end.'
						},
						{
							title: 'Eleven rooms for giants',
							text: 'Pass through the wall to reach the Elephant Stables. Stand back in the middle of the lawn to see the whole row. The domes change shape from one to the next, some smooth and some ribbed, in matching pairs on either side of the centre. The broken tower in the middle may once have held musicians. Then step close to an arch and look up into the dome. You will feel very small.'
						},
						{
							title: 'Did elephants live here?',
							text: 'Tradition says that the king’s own elephants were kept here, and the rooms are certainly tall enough. Longhurst had his doubts, because he found no iron rings in the floors or walls for chains. Guides point instead to hooks in the ceilings. The open ground in front was probably used for parades. The building beside it, with a raised veranda, is known as the Guards’ Quarters, but its real use is also uncertain.'
						},
						{
							title: 'Why they survived',
							text: 'The wooden palaces burned after the defeat of 1565, but these buildings of brick, stone and plaster still stand. Much of the plaster decoration has been lost, so please do not touch what is left. The stables face west, and late afternoon light fills the arches. For the Lotus Mahal, stand at a corner, so that you can see two sides at once.'
						}
					],
					highlights: [
						{ name: 'Lotus Mahal', detail: 'Many-curved arches, like an opening lotus bud.' },
						{ name: 'Elephant Stables', detail: 'Eleven domed chambers in a row, facing west.' },
						{ name: 'Guards’ Quarters', detail: 'The long building with a raised veranda.' },
						{ name: 'Watchtowers', detail: 'Along the enclosure walls, with arched openings at the top.' },
						{ name: 'Nine small towers', detail: 'Temple-like pyramids on the roof of the Lotus Mahal.' },
						{ name: 'Palace base', detail: 'The stone platform of a large lost building.' },
						{
							name: 'Changing domes',
							detail: 'Smooth and ribbed shapes, matched on either side of the centre.'
						}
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
						},
						{
							file: 'lotus-mahal-and-elephant-stables-stables-row.jpg',
							width: 950,
							height: 534,
							caption: 'All eleven chambers of the Elephant Stables in one row.',
							credit: 'Dharani Prakash',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_aug09_234.jpg'
						},
						{
							file: 'lotus-mahal-and-elephant-stables-palace-base.jpg',
							width: 960,
							height: 1280,
							caption: 'The stone base of the lost palace, with a watchtower behind, 2024.',
							credit: 'A. Murali',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_locations_2,_Karnataka_10.jpg'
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
						'On Malyavanta Hill, where Rama is said to have waited out the monsoon. The sanctum is built around a carved boulder, and the courtyard walls have unusual fish and sea-creature carvings.',
					facts: [
						{ name: 'Built', value: 'Usually dated to the 16th century' },
						{ name: 'Dedicated to', value: 'Rama, here called Raghunatha' },
						{ name: 'Style', value: 'Vijayanagara, built around a natural boulder' },
						{ name: 'Known for', value: 'The rock that rises through the roof' },
						{ name: 'In use', value: 'A living temple with daily worship' }
					],
					guide: [
						{
							title: 'Waiting for the rain',
							text: 'After a day among ruins, this is a living temple. The Ramayana, one of India’s great epics, tells how Rama searched for his wife Sita, who had been carried off by the demon king Ravana. Hanuman, the monkey hero, was to look for her, but first the monsoon broke and travel became impossible. The story goes that Rama and his brother Lakshmana spent those months on this hill. You may hear the Ramayana being chanted, a tradition that has been kept up here for many years.'
						},
						{
							title: 'A shrine inside a rock',
							text: 'The builders did not clear away the great boulder on the hilltop. They built the temple around it. Inside, the figures are carved on the rock itself. Rama is shown seated and calm, which is unusual, because he most often stands with his bow. Sita and Lakshmana are with him, and Hanuman kneels nearby. Go outside again and look up. The top of the boulder pushes out through the roof, and has a small tower built on it.'
						},
						{
							title: 'Fish on the walls',
							text: 'Many people walk straight past the best carvings. Follow the walls of the courtyard and look for fish, sea monsters and snakes, cut in low relief. In one place, two serpents move towards a disc. It is the sun or the moon, and the scene stands for an eclipse, when a snake was said to swallow the light. Then look into the pillared halls, where the finest figures are.'
						},
						{
							title: 'The arrow and the cleft',
							text: 'Go out behind the temple and climb a little way over the rocks. You will find a natural cleft with water in it. Legend says that an arrow opened it. Some people say it was Rama’s, and others say it was Lakshmana’s. Beside it are rows of small lingas, the rounded stones that stand for the god Shiva, and Nandis, his bulls. All were cut into the living rock.'
						},
						{
							title: 'Empty, then alive again',
							text: 'This temple has not always been busy. The archaeologist Longhurst wrote in the early 20th century that it had stood empty for many years. Then a wandering holy man from Bihar, in northern India, settled here and began the worship again.'
						},
						{
							title: 'Sunset and good manners',
							text: 'Take off your shoes before you go in, dress modestly, and ask before you photograph the shrine or the people praying. Keep your voice low during the chanting. For sunset, go back to the rocks. The view runs west over the whole ruined city. Bring a torch for the way down, and keep back from the edges, because the stone is smooth.'
						}
					],
					highlights: [
						{ name: 'Boulder shrine', detail: 'Rama, Lakshmana, Sita and Hanuman carved on one great rock.' },
						{ name: 'The rock through the roof', detail: 'Topped with a small tower.' },
						{ name: 'Water carvings', detail: 'Fish, sea monsters and snakes on the courtyard walls.' },
						{ name: 'Rock cleft', detail: 'With rows of small lingas and Nandis beside it.' },
						{ name: 'Sunset', detail: 'West over the ruined city.' },
						{ name: 'Eclipse carving', detail: 'Two serpents moving towards the sun or moon.' }
					],
					tip: 'Climb the boulders behind for a peaceful sunset.',
					photos: [
						{
							file: 'malyavanta-raghunatha-gopuram.jpg',
							width: 800,
							height: 1200,
							caption: 'The southern gopuram of the temple.',
							credit: 'Arian Zwegers',
							licence: 'CC BY 2.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi,_Malyavanta_Raghunatha_Temple,_southern_gopuram_(9881325306).jpg'
						},
						{
							file: 'malyavanta-raghunatha-boulder-shrine.jpg',
							width: 1200,
							height: 800,
							caption: 'The small tower on top of the boulder that the shrine is built around.',
							credit: 'Dineshkannambadi',
							licence: 'CC BY-SA 3.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Monolithic_tower_over_shrine_at_Raghunatha_temple_in_Hampi.JPG'
						},
						{
							file: 'malyavanta-raghunatha-hall.jpg',
							width: 1200,
							height: 800,
							caption: 'Carved pillars inside the temple’s hall.',
							credit: 'Rupeshsarkar',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Malyavanta_Raghunatha_Temple_in_Hampi_-_Rupesh_Sarkar_-_17.jpg'
						},
						{
							file: 'malyavanta-raghunatha-cleft.jpg',
							width: 900,
							height: 1200,
							caption: 'The natural cleft in the rock on the hilltop.',
							credit: 'Rajusahu1989',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Malyavanta_Raghunatha_Hills_hampi_Karnatka_IMG_20190901_165804.jpg'
						}
					]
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
					facts: [
						{ name: 'Dedicated to', value: 'Hanuman, the monkey god' },
						{ name: 'Known for', value: 'Its tradition as the birthplace of Hanuman' },
						{ name: 'Climb', value: 'Usually counted as about 575 steps' },
						{ name: 'In use', value: 'A living shrine and place of pilgrimage' }
					],
					guide: [
						{
							title: 'A hill named after a mother',
							text: 'The name means Anjana’s hill, after the mother of Hanuman. He is the monkey god, loved for his strength and loyalty, and he is often called Anjaneya, the son of Anjana. In the Ramayana, the epic poem about Prince Rama, the monkeys have a kingdom called Kishkindha. Tradition places it here, on the north bank of the river.'
						},
						{
							title: 'The boy who chased the sun',
							text: 'The story goes that the young Hanuman saw the rising sun and took it for a ripe fruit. He leapt into the sky to eat it. Indra, the king of the gods, struck him down with a thunderbolt. Many tellings say that it hurt his jaw, and that this gave him his name. It is a good tale to remember if you are here at dawn.'
						},
						{
							title: 'Climbing the white steps',
							text: 'The steps zigzag up between granite boulders, with a few places to rest. They are steep in parts, so go at your own pace. For many people here the climb is an act of devotion, and you may hear them calling out the name of Rama. Counts of the steps vary, so do not worry if yours is different.'
						},
						{
							title: 'Inside the hilltop temple',
							text: 'The temple is small and whitewashed. Look for the image of Hanuman carved into the rock itself, and a little shrine to Rama and his wife Sita. The Ramayana has long been recited aloud here, and visitors may sit quietly and listen. Take off your shoes, dress modestly, and ask before you photograph the shrine or the priests.'
						},
						{
							title: 'Reading the view',
							text: 'Walk to the open rocks and look south. The river lies below you, with fields of rice and banana beside it. Beyond are the ruins of Hampi, and on a clear morning you can pick out the towers of Virupaksha and Vittala. The river and hills made a natural defence, which helps to explain why a capital grew up here. At sunrise the light comes from your left and brings out the shape of every boulder.'
						},
						{
							title: 'Was he really born here?',
							text: 'This is a matter of faith, not something that archaeology can prove. Other places make the same claim, among them Anjaneri in Maharashtra and a hill at Tirumala in Andhra Pradesh. In 2021 the Tirumala temple authorities formally backed their own hill, and many people in Karnataka objected.'
						}
					],
					highlights: [
						{ name: 'White steps', detail: 'About 575 of them, winding between boulders.' },
						{ name: 'Hilltop temple', detail: 'Small, whitewashed and dedicated to Hanuman.' },
						{ name: 'The panorama', detail: 'River, rice fields and the towers of Hampi.' },
						{ name: 'Hanuman in the rock', detail: 'The main image is carved into the stone of the hill.' },
						{ name: 'Rama and Sita shrine', detail: 'A small shrine inside the hilltop temple.' }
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
						},
						{
							file: 'anjanadri-hill-rice-fields.jpg',
							width: 950,
							height: 713,
							caption: 'Rice fields among the boulder hills near Hampi.',
							credit: 'Dharani Prakash',
							source:
								'https://commons.wikimedia.org/wiki/File:Hampi_aug09_56.jpg'
						}
					],
					tip: '30–45 minute climb. Carry water, as there may be none for sale at the top. Monkeys: keep bags closed.'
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
					facts: [
						{ name: 'Known for', value: 'One of the five holy lakes of Hindu tradition' },
						{ name: 'Dedicated to', value: 'Pampa, a form of the goddess Parvati' },
						{ name: 'Setting', value: 'A small valley among boulder hills' },
						{ name: 'In use', value: 'A living place of worship' }
					],
					guide: [
						{
							title: 'One of five holy lakes',
							text: 'Sarovar means lake, and Hindu tradition counts five that are especially holy. The most famous is Manasarovar, far away in Tibet. This one is much smaller, a rectangular tank in a quiet valley with boulder hills on three sides. Its fame comes from its stories, not its size.'
						},
						{
							title: 'The goddess who gave Hampi its name',
							text: 'Pampa is a form of Parvati, the wife of Shiva. The story goes that she prayed and fasted here until Shiva agreed to marry her. Their wedding is still celebrated across the river at Virupaksha. Pampa is also an old name for the river, and the name Hampi grew out of it.'
						},
						{
							title: 'Shabari’s simple gift',
							text: 'Shabari was an old woman who served the sage Matanga and waited years to meet Rama. In the version most people tell, she offered him wild berries, and tasted each one first to be sure that it was sweet. Rama’s brother was shocked, but Rama ate them gladly, because they were given with love. In the oldest Ramayana she simply offers food gathered beside the Pampa. The tasting was added by later storytellers.'
						},
						{
							title: 'Around the water',
							text: 'Start at the edge of the tank, then visit the shrines beside it. One is for Lakshmi, the goddess of good fortune, and one is for Shiva. Look also for Ganesha, the elephant-headed god, under a mango tree. The small cave is shown as the place where Shabari lived. That is a tradition, not a proven fact.'
						},
						{
							title: 'Is this the lake in the epic?',
							text: 'The poem describes the Pampa as a beautiful water full of lotuses, where Rama grieves for his stolen wife, Sita. Soon afterwards he meets Hanuman. Nobody can prove that this tank is the same place, but pilgrims have long believed it.'
						},
						{
							title: 'When the lotuses open',
							text: 'In a good season, leaves and flowers almost hide the water. Lotuses open in the morning and tend to close later in the day, so come early for photographs. Crouch low to set the flowers against the boulders. Take off your shoes at the shrines, leave the flowers unpicked, and keep your voice down when people are praying.'
						}
					],
					highlights: [
						{ name: 'Lotus tank', detail: 'Almost hidden by flowers in season.' },
						{ name: 'Lakshmi temple', detail: 'Beside the water, and still in worship.' },
						{ name: 'Shabari’s cave', detail: 'A small cave linked to the Ramayana story.' },
						{ name: 'Shiva shrine', detail: 'For the god whom Pampa prayed to marry.' },
						{ name: 'Ganesha under the mango tree', detail: 'A small open-air shrine near the tank.' }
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
					tip: 'Quiet in the morning, which is also when the lotuses are open.'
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
						'Often called the first capital, and now a living village among old fort walls. See the Ranganatha Temple, the arched Gagan Mahal, and Huchappayyana Matha with its polished black stone pillars and fine panels of dancers.',
					facts: [
						{ name: 'Known for', value: 'The fortified town that came before Hampi' },
						{ name: 'Name', value: 'Usually explained as the elephant pit' },
						{ name: 'Gagan Mahal', value: 'Usually dated to the 16th century' },
						{ name: 'In use', value: 'A living village with an active temple' }
					],
					guide: [
						{
							title: 'Before there was Hampi',
							text: 'Anegundi is older than Hampi’s empire, and it has outlived it. In the 1320s the armies of the Sultan of Delhi conquered this region. Two brothers, Harihara and Bukka, then rose to power. Accounts of how they did so differ, but the empire is usually said to begin in 1336, and the great capital grew up on the southern bank. The name Anegundi is usually explained as the elephant pit.'
						},
						{
							title: 'Through the old gate',
							text: 'Remains of the gate and stone walls stand at the edge of the village. The river and the rocky hills did much of the work of defence, and the walls filled the gaps. Inside, walk slowly, because this is people’s home and not a museum. Notice the painted doorways and the stone platforms where neighbours sit and talk.'
						},
						{
							title: 'A palace on the square',
							text: 'Gagan Mahal means sky palace. This small brick building has arches, niches and projecting balconies, the same mix of Indian and Islamic styles that you see in the royal quarter. Guides say that royal women watched festivals from it. Its main front faces west, so photograph it in the afternoon.'
						},
						{
							title: 'The god and his chariot',
							text: 'Close by is the temple of Ranganatha, who is the god Vishnu lying on a great serpent. It is still in worship, so leave your shoes outside. Look for the tall wooden temple car near it. At the yearly festival, people pull the god through the streets in it.'
						},
						{
							title: 'Pillars from an older age',
							text: 'Towards the river is Huchappayyana Matha. A matha is a Hindu monastery. Its black pillars are so smooth and round that they seem to have been turned on a lathe. They recall temples built centuries before the empire, and may have been brought from one. Find the panels of dancers, then look up for traces of old painting on the ceiling.'
						},
						{
							title: 'After the empire fell',
							text: 'When the capital was abandoned after the defeat of 1565, life here went on. Descendants of the royal line made Anegundi their home, and the family is still known here. The Kishkinda Trust, founded in 1997, has helped to repair old houses and trained village women to make crafts from banana fibre. Ask before photographing people or their doorways.'
						}
					],
					highlights: [
						{ name: 'Gagan Mahal', detail: 'Arches and balconies on the village square.' },
						{ name: 'Huchappayyana Matha', detail: 'Polished black pillars and panels of dancers.' },
						{ name: 'Ranganatha Temple', detail: 'Still in worship, in the middle of the village.' },
						{ name: 'Temple car', detail: 'The tall wooden chariot used at festivals.' },
						{ name: 'Old gate and walls', detail: 'At the edge of the village.' },
						{ name: 'Painted ceiling', detail: 'Faded traces of painting inside the Huchappayyana Matha.' },
						{
							name: 'Bukka’s Aqueduct',
							detail: 'Rows of stone pillars outside the village that once carried a water channel.'
						}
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
						},
						{
							file: 'anegundi-village-aqueduct.jpg',
							width: 960,
							height: 462,
							caption: 'Bukka’s Aqueduct, which once carried water on stone pillars.',
							credit: 'Chaduvari',
							source:
								'https://commons.wikimedia.org/wiki/File:Bukka_Aqueduct.jpg'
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
					facts: [
						{ name: 'Known for', value: 'Rama’s arrow, and the tombs of nine saints' },
						{ name: 'Oldest tomb', value: 'Padmanabha Tirtha, 14th century' },
						{ name: 'Central tomb', value: 'Vyasatirtha, who died in 1539' },
						{ name: 'In use', value: 'Living shrines and places of pilgrimage' }
					],
					guide: [
						{
							title: 'Rama’s arrow at the river',
							text: 'Chintamani stands where the river bends below a wall of rock. In the Ramayana, Prince Rama promised to help Sugriva win back his throne. While Sugriva fought his brother Vali, Rama shot Vali from a hiding place. People have debated ever since whether that was fair.'
						},
						{
							title: 'Footprints and a cave',
							text: 'Follow the path through the small shrines and halls. On the rock you will be shown a pair of carved footprints, said to mark where Rama stood, with a bow and arrow cut nearby. Beside them is a natural shelter among the boulders. A little further on is the cave where Rama and Sugriva are believed to have met.'
						},
						{
							title: 'A jewel or a thought',
							text: 'Chintamani is the name of a wish-granting jewel in Indian legend. Some link it to the token that Rama gave Hanuman, so that Sita would trust him as a messenger. Others say the name comes from a word for thinking, because Rama made his plans here.'
						},
						{
							title: 'The hall of 64 pillars',
							text: 'Look along the river for an open hall with 64 pillars, set in eight rows of eight. Local tradition calls it the memorial of the great king Krishnadevaraya. No inscription has been found to prove that. When the river is high, water can surround it, so look from the bank.'
						},
						{
							title: 'Nine saints on an island',
							text: 'Nava Brindavana means nine brindavanas. A brindavana is a raised stone tomb, shaped like the stand for a holy basil plant. The saints followed the teacher Madhva, who taught that God and the soul are always separate. Eight tombs form a rough ring around that of Vyasatirtha, the guru, or teacher, of kings. The oldest belongs to Padmanabha Tirtha, Madhva’s own pupil.'
						},
						{
							title: 'Broken and rebuilt',
							text: 'In July 2019 treasure hunters smashed Vyasatirtha’s tomb. Devotees came at once and rebuilt it within a couple of days. Followers believe that the saints are still in meditation here. If you cross, dress modestly, keep quiet, and stay outside the line painted around the tombs. Do not touch them, and follow the priests’ instructions. Ask before taking photographs. Softer light in the late afternoon suits the rocks and river.'
						}
					],
					highlights: [
						{ name: 'Chintamani temple', detail: 'Below a wall of rock at the river bend.' },
						{ name: 'The cave', detail: 'Where Rama and Sugriva are said to have talked.' },
						{ name: 'Nine tombs', detail: 'The Nava Brindavana, on an island in the river.' },
						{ name: 'Rama’s footprints', detail: 'Carved in the rock where he is said to have aimed.' },
						{ name: 'Hall of 64 pillars', detail: 'An open riverside hall linked to Krishnadevaraya.' },
						{
							name: 'Three-in-one Hanuman',
							detail: 'An island image that joins Hanuman, the hero Bhima and the teacher Madhva.'
						}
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
					facts: [
						{ name: 'Type', value: 'Irrigation reservoir, not a natural lake' },
						{ name: 'Water from', value: 'The Tungabhadra dam, by canal' },
						{ name: 'Known for', value: 'Boulder hills, coracles and sunsets' },
						{ name: 'In use', value: 'Stores water for farming' }
					],
					guide: [
						{
							title: 'A young lake among old rocks',
							text: 'After so many temples, this is a place simply to sit still. The lake is modern. It stores water from the Tungabhadra dam, which was finished in the 1950s, and a long bank holds it in on one side. So it is about four centuries younger than the ruins across the river.'
						},
						{
							title: 'How the boulders were made',
							text: 'The hills look as if giants had piled them up, but nobody stacked these rocks. The granite is around 2,500 million years old. It cracked into blocks deep underground, and water seeped along the cracks and slowly rounded the corners. When the softer, rotted rock washed away, the hard cores were left balanced on one another.'
						},
						{
							title: 'Where the water goes',
							text: 'Look at the land around you as you arrive. The bright green fields of rice and banana depend on canals and stored water, while the hills beside them stay dry and bare. Vijayanagara’s builders also lived by moving water through this rocky country. This lake continues an old habit with modern engineering.'
						},
						{
							title: 'Boats like baskets',
							text: 'The round boats are coracles. They were traditionally woven from bamboo or cane and covered with hide. Today the covering is usually plastic sheet and tar. A coracle has no front or back, so it spins easily. Sit low, keep still, ask for a life jacket, and agree the length of the ride first.'
						},
						{
							title: 'Why you must not swim',
							text: 'The water looks calm, but it is deep, with hidden rocks and currents, and people have died here. There are warnings about crocodiles too. Do not swim or jump from the rocks, even if you see others do it. Boulders at the edge can be slippery.'
						},
						{
							title: 'Birds, light and going home',
							text: 'Bring binoculars, and scan the shore and the canal banks in the early morning or late afternoon. For photographs, wait for the low sun, when the boulders glow orange and are mirrored in still water. Then leave in good time. The ferry stops in the evening, and this is a lonely place after dark.'
						}
					],
					highlights: [
						{ name: 'Boulder shores', detail: 'Bare granite hills rising from the water.' },
						{ name: 'Coracles', detail: 'Short rides from the bank.' },
						{ name: 'Birdlife', detail: 'Best in the early morning and late afternoon.' },
						{ name: 'Sunset colours', detail: 'The rocks glow orange and are mirrored in the lake.' },
						{ name: 'The long bank', detail: 'The man-made edge that holds back the water.' }
					],
					tip: 'Do not swim or cliff-jump; there have been drownings. Leave before dark.',
					photos: [
						{
							file: 'sanapur-lake-boulder.jpg',
							width: 1200,
							height: 900,
							caption: 'A boulder on the shore of Sanapur Lake.',
							credit: 'Christopher Soghoian',
							licence: 'CC BY-SA 2.0',
							source:
								'https://commons.wikimedia.org/wiki/File:Sanapur_lake,_Hampi.jpg'
						},
						{
							file: 'sanapur-lake-embankment.jpg',
							width: 1200,
							height: 583,
							caption: 'The reservoir and its embankment.',
							credit: 'VasuVR',
							licence: 'CC BY-SA 4.0',
							source:
								'https://commons.wikimedia.org/wiki/File:HBPA_S_03131301_Sanapur_lake_reservoir_1.jpg'
						}
					]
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
