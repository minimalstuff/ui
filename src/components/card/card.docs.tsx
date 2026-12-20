import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import type { CardProps } from '#components/card/card';
import { CARD_STATES } from '#components/card/card.states';
import { CompactExample } from '#components/card/examples/compact.example';
import { NestedHeadingLevelExample } from '#components/card/examples/nested_heading_level.example';
import { WithActionsExample } from '#components/card/examples/with_actions.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DESCRIPTION_SAMPLE =
	'The address you sign in with, and where recovery links go.';

/** The props of `Card` the docs set, and the two states that add a description or actions. */
type CardDocsProps = Partial<Omit<CardProps, 'actions'>> & {
	hasDescription?: boolean;
	hasActions?: boolean;
};

export const cardDocs = defineComponentDocs<CardDocsProps>({
	name: 'Card',
	section: 'Display',
	summary:
		'A section container: surface, border, radius and padding. A `title` adds the standard header and makes the card a labelled region.',
	nativeElement: 'div',
	render: ({ hasDescription, hasActions, children, ...props }) => (
		<Card
			{...props}
			description={hasDescription ? 'Card description' : props.description}
			actions={hasActions ? <Button size="sm">Edit</Button> : undefined}
		>
			{children ?? 'Card content'}
		</Card>
	),
	controls: [
		{ kind: 'text', prop: 'title', initial: 'Email address' },
		{ kind: 'text', prop: 'description', initial: DESCRIPTION_SAMPLE },
		{ kind: 'text', prop: 'children', initial: 'sonny@example.com' },
		{ kind: 'choice', prop: 'padding', options: ['none', 'sm', 'md', 'lg'] },
		{ kind: 'choice', prop: 'titleSize', options: ['sm', 'md'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: CARD_STATES,
	contrastPairs: ['ink'],
	examples: [
		{
			name: 'With actions',
			description: 'Actions sit opposite the title.',
			component: WithActionsExample,
			source: EXAMPLE_SOURCES['./examples/with_actions.example.tsx'],
		},
		{
			name: 'Nested heading level',
			description:
				'Set `headingLevel` when the card sits under an existing heading.',
			component: NestedHeadingLevelExample,
			source: EXAMPLE_SOURCES['./examples/nested_heading_level.example.tsx'],
		},
		{
			name: 'Compact',
			description:
				'A small title and padding for narrow containers such as drawers.',
			component: CompactExample,
			source: EXAMPLE_SOURCES['./examples/compact.example.tsx'],
		},
	],
});
