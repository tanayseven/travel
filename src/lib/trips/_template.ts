import type { Trip } from './types.ts';

// Copy this file to <slug>.ts and fill it in. The trip then appears on the home page.
const trip: Trip = {
	slug: 'my-trip',
	name: 'My trip',
	region: 'State, Country',
	description: 'One or two sentences about the trip.',
	days: [
		{
			title: 'First day',
			summary: 'On foot · about 5 km',
			color: { light: '#a8551b', dark: '#e08a4e' },
			stops: [
				{
					id: 'first-stop',
					time: '9:00 am',
					duration: '1 hr',
					name: 'First stop',
					lat: 0,
					lng: 0,
					description: 'What it is and why it is worth seeing.',
					highlights: [{ name: 'Something to spot', detail: 'Where it is or what it shows.' }],
					facts: [{ name: 'Built', value: '1513' }],
					guide: [
						{ title: 'The first heading', text: 'The longer story, which is also read aloud.' },
						{ title: 'The next heading', text: 'A second paragraph.' }
					],
					tip: 'Something practical.'
				}
			]
		}
	],
	essentials: [{ title: 'Tickets', items: ['What to book ahead.'] }]
};

export default trip;
