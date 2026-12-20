import { ComboExample } from '#components/kbd/examples/combo.example';
import { Kbd } from '#components/kbd/kbd';
import type { KbdDefaults, KbdProps } from '#components/kbd/kbd';
import { KBD_STATES } from '#components/kbd/kbd.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `Kbd` the docs set: its look, with a key of its own when none is given. */
type KbdDocsProps = KbdDefaults & { children?: KbdProps['children'] };

export const kbdDocs = defineComponentDocs<KbdDocsProps>({
	name: 'Kbd',
	section: 'Display',
	summary:
		'A key of the keyboard, drawn as a keycap in a monospace font. Join several of them with a `+` to write a shortcut.',
	nativeElement: 'kbd',
	render: (props) => <Kbd {...props}>{props.children ?? 'Ctrl'}</Kbd>,
	controls: [
		{ kind: 'text', prop: 'children', initial: 'Ctrl' },
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: KBD_STATES,
	contrastPairs: ['ink'],
	examples: [
		{
			name: 'Shortcut',
			description: 'Two keys joined by a `+`.',
			component: ComboExample,
			source: EXAMPLE_SOURCES['./examples/combo.example.tsx'],
		},
	],
});
