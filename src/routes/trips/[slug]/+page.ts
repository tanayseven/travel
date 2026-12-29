import { error } from '@sveltejs/kit';
import { getTrip, trips } from '#lib/trips/index.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => trips.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const trip = getTrip(params.slug);
	if (!trip) error(404, 'Trip not found');
	return { trip };
};
