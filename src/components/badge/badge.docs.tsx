import { Badge } from '#components/badge/badge';
import type { BadgeDefaults, BadgeProps } from '#components/badge/badge';
import { BADGE_STATES } from '#components/badge/badge.states';
import { CountsExample } from '#components/badge/examples/counts.example';
import { CustomToneExample } from '#components/badge/examples/custom_tone.example';
import { UnstyledExample } from '#components/badge/examples/unstyled.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `Badge` the docs set: its look, with a label of its own when none is given. */
type BadgeDocsProps = BadgeDefaults & {
	children?: BadgeProps['children'];
};

export const badgeDocs = defineComponentDocs<BadgeDocsProps>({
	name: 'Badge',
	section: 'Display',
	summary:
		'A short label, or with `shape="count"` a counter of fixed height. A number alone says nothing: give its context in the text around it.',
	nativeElement: 'span',
	render: (props) => <Badge {...props}>{props.children ?? 'Badge'}</Badge>,
	controls: [
		{ kind: 'text', prop: 'children', initial: 'Badge' },
		{
			kind: 'choice',
			prop: 'variant',
			options: ['solid', 'outline', 'subtle'],
		},
		{
			kind: 'choice',
			prop: 'color',
			options: ['primary', 'neutral', 'success', 'danger', 'warning', 'info'],
		},
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{ kind: 'choice', prop: 'shape', options: ['label', 'count'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	matrix: { rows: 'variant', columns: 'color' },
	states: BADGE_STATES,
	contrastPairs: ['on-tone', 'tone-ink'],
	examples: [
		{
			name: 'Counts',
			description:
				'A count has a fixed height per size, and a one-digit count is as wide as it is tall.',
			component: CountsExample,
			source: EXAMPLE_SOURCES['./examples/counts.example.tsx'],
		},
		{
			name: 'Custom tone',
			description:
				'`--ms-badge-bg`, `--ms-badge-color` and `--ms-badge-border-color` win over `color` and `variant`.',
			component: CustomToneExample,
			source: EXAMPLE_SOURCES['./examples/custom_tone.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'Only the layout classes stay: your classes draw the rest.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
