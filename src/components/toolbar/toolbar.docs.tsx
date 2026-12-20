import { IconButton } from '#components/icon_button/icon_button';
import { HorizontalExample } from '#components/toolbar/examples/horizontal.example';
import { UnstyledExample } from '#components/toolbar/examples/unstyled.example';
import { VerticalExample } from '#components/toolbar/examples/vertical.example';
import { WithDisabledItemsExample } from '#components/toolbar/examples/with_disabled_items.example';
import { Toolbar } from '#components/toolbar/toolbar';
import type { ToolbarDefaults } from '#components/toolbar/toolbar';
import { TOOLBAR_STATES } from '#components/toolbar/toolbar.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

export const toolbarDocs = defineComponentDocs<ToolbarDefaults>({
	name: 'Toolbar',
	section: 'Display',
	summary:
		'A group of controls with one tab stop: the arrow keys move focus between its items, Home and End jump to the first and the last, and disabled items are skipped. Name it with `aria-label`.',
	nativeElement: 'div',
	render: (props) => (
		<Toolbar
			{...props}
			aria-label={`Formatting ${props.orientation ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<IconButton icon="i-mdi-format-bold" aria-label="Bold" />
			<IconButton icon="i-mdi-format-italic" aria-label="Italic" />
			<IconButton icon="i-mdi-format-underline" aria-label="Underline" />
		</Toolbar>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'orientation',
			options: ['horizontal', 'vertical'],
		},
		{ kind: 'text', prop: 'className' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: TOOLBAR_STATES,
	contrastPairs: ['on-tone', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Horizontal',
			description: 'Left and right arrows move focus, and wrap around.',
			component: HorizontalExample,
			source: EXAMPLE_SOURCES['./examples/horizontal.example.tsx'],
		},
		{
			name: 'Vertical',
			description: 'Up and down arrows move focus.',
			component: VerticalExample,
			source: EXAMPLE_SOURCES['./examples/vertical.example.tsx'],
		},
		{
			name: 'With disabled items',
			description: 'The arrow keys skip a disabled item.',
			component: WithDisabledItemsExample,
			source: EXAMPLE_SOURCES['./examples/with_disabled_items.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'Your classes lay the items out.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
