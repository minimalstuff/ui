import { UnstyledExample } from '#components/theme_toggle/examples/unstyled.example';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import type {
	ThemeToggleDefaults,
	ThemeToggleProps,
} from '#components/theme_toggle/theme_toggle';
import { THEME_TOGGLE_STATES } from '#components/theme_toggle/theme_toggle.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `ThemeToggle` the docs set: its look, the view transition and the tooltip as a plain on/off. */
type ThemeToggleDocsProps = ThemeToggleDefaults &
	Pick<ThemeToggleProps, 'isTransitionEnabled'> & { tooltip?: boolean };

export const themeToggleDocs = defineComponentDocs<ThemeToggleDocsProps>({
	name: 'ThemeToggle',
	section: 'Actions',
	summary:
		'An icon button that cycles the theme between light, dark and system, with a view transition that respects `prefers-reduced-motion`. Its accessible name says the theme it switches to.',
	nativeElement: 'button',
	render: (props) => <ThemeToggle {...props} />,
	controls: [
		{
			kind: 'choice',
			prop: 'variant',
			options: ['solid', 'outline', 'ghost', 'subtle'],
		},
		{ kind: 'choice', prop: 'size', options: ['sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'isTransitionEnabled' },
		{ kind: 'toggle', prop: 'tooltip' },
		{
			kind: 'toggle',
			prop: 'unstyled',
			disables: ['variant', 'radius'],
		},
	],
	states: THEME_TOGGLE_STATES,
	contrastPairs: ['on-tone', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Unstyled',
			description:
				'The bare button keeps its accessible name and the view transition; your classes draw it.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
