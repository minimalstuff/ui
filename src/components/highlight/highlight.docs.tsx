import { NoMatchesExample } from '#components/highlight/examples/no_matches.example';
import { UnstyledExample } from '#components/highlight/examples/unstyled.example';
import { Highlight } from '#components/highlight/highlight';
import type { HighlightDefaults } from '#components/highlight/highlight';
import { HIGHLIGHT_STATES } from '#components/highlight/highlight.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const SAMPLE_TEXT = 'The quick brown fox jumps';
const SAMPLE_RANGES = [4, 9, 16, 21];

export const highlightDocs = defineComponentDocs<HighlightDefaults>({
	name: 'Highlight',
	section: 'Display',
	summary:
		'Marks the matched parts of a text. `ranges` is a flat list of `[start, end, start, end, ...]` offsets, ascending and not overlapping; each match becomes a `<mark>`.',
	nativeElement: 'span',
	render: (props) => (
		<p>
			<Highlight {...props} text={SAMPLE_TEXT} ranges={SAMPLE_RANGES} />
		</p>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'text', prop: 'markClassName' },
		{ kind: 'toggle', prop: 'unstyled', disables: ['radius'] },
	],
	states: HIGHLIGHT_STATES,
	contrastPairs: ['on-fixed'],
	examples: [
		{
			name: 'No matches',
			description: 'An empty `ranges` renders the text as it is.',
			component: NoMatchesExample,
			source: EXAMPLE_SOURCES['./examples/no_matches.example.tsx'],
		},
		{
			name: 'Unstyled',
			description:
				'`markClassName` draws each match, since the library no longer does.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
