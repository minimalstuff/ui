import { SameHeightAsButtonExample } from '#components/icon_button/examples/same_height_as_button.example';
import { TooltipExample } from '#components/icon_button/examples/tooltip.example';
import { UnstyledExample } from '#components/icon_button/examples/unstyled.example';
import { IconButton } from '#components/icon_button/icon_button';
import type {
	IconButtonDefaults,
	IconButtonProps,
} from '#components/icon_button/icon_button';
import { ICON_BUTTON_STATES } from '#components/icon_button/icon_button.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `IconButton` the docs set: all but the native attributes, and an icon and a label of their own when none is given. */
type IconButtonDocsProps = IconButtonDefaults &
	Pick<IconButtonProps, 'disabled' | 'pressed'> & {
		icon?: IconButtonProps['icon'];
		'aria-label'?: string;
	};

export const iconButtonDocs = defineComponentDocs<IconButtonDocsProps>({
	name: 'IconButton',
	section: 'Actions',
	summary:
		'A button that holds only an icon, so its accessible name comes from `aria-label`. It matches the height of a `Button` of the same size and can wrap itself in a `Tooltip`.',
	nativeElement: 'button',
	render: (props) => (
		<IconButton icon="i-mdi-cog" aria-label="Settings" {...props} />
	),
	controls: [
		{ kind: 'text', prop: 'icon', initial: 'i-mdi-close' },
		{ kind: 'text', prop: 'aria-label', initial: 'Close' },
		{
			kind: 'choice',
			prop: 'variant',
			options: ['solid', 'outline', 'ghost', 'subtle'],
		},
		{
			kind: 'choice',
			prop: 'color',
			options: ['primary', 'neutral', 'danger', 'success', 'warning', 'info'],
		},
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'toggle', prop: 'pressed' },
		{
			kind: 'toggle',
			prop: 'unstyled',
			disables: ['variant', 'color', 'radius'],
		},
	],
	matrix: { rows: 'variant', columns: 'color' },
	states: ICON_BUTTON_STATES,
	contrastPairs: ['on-tone', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Tooltip',
			description:
				'`tooltip` shows the label on hover and focus: `true` uses `aria-label`, a position moves it, an object sets both.',
			component: TooltipExample,
			source: EXAMPLE_SOURCES['./examples/tooltip.example.tsx'],
		},
		{
			name: 'Same height as a button',
			description:
				'An `IconButton` and a `Button` of one size line up in a toolbar.',
			component: SameHeightAsButtonExample,
			source: EXAMPLE_SOURCES['./examples/same_height_as_button.example.tsx'],
		},
		{
			name: 'Unstyled',
			description: 'The bare element, drawn by the classes of your app.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
