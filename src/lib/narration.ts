import type { Stop } from './trips/types.ts';

export interface Sentence {
	/** Position in the whole narration. */
	index: number;
	text: string;
}

export interface Paragraph {
	kind: 'summary' | 'guide' | 'tip';
	/** Shown above the paragraph, but not read out. */
	title?: string;
	sentences: Sentence[];
}

const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });

/** The text of a stop, split so that it can be read out and highlighted one sentence at a time. */
export function paragraphsOf(stop: Stop): Paragraph[] {
	let index = 0;
	const paragraph = (kind: Paragraph['kind'], text: string, title?: string): Paragraph => ({
		kind,
		title,
		sentences: [...segmenter.segment(text)].map(({ segment }) => ({ index: index++, text: segment }))
	});

	return [
		paragraph('summary', stop.description),
		...(stop.guide ?? []).map(({ title, text }) => paragraph('guide', text, title)),
		...(stop.tip ? [paragraph('tip', stop.tip)] : [])
	];
}

/** Spells out symbols and units that speech engines misread. */
export function speakable(text: string): string {
	return text
		.replace(/₹([\d,]+) note/g, '$1 rupee note')
		.replace(/₹([\d,]+)(?:–([\d,]+))?/g, (_, from, to) => `${from}${to ? ` to ${to}` : ''} rupees`)
		.replace(/(\w)–(\w)/g, '$1 to $2')
		// "A 2.4 metre statue", but "about 50 metres tall".
		.replace(/\b((?:an?|the) (?:\w+, )?[\d.]+) (k?)m\b/gi, (_, start, k) => `${start} ${k ? 'kilo' : ''}metre`)
		.replace(/(\d) km\b/g, '$1 kilometres')
		.replace(/(\d) m\b/g, '$1 metres')
		.replace(/\bASI\b/g, 'A S I');
}
