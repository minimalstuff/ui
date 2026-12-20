import { CopyButton } from '#components/copy_button/copy_button';
import type {
	CopyButtonDefaults,
	CopyButtonProps,
} from '#components/copy_button/copy_button';
import { COPY_BUTTON_STATES } from '#components/copy_button/copy_button.states';
import { CustomControlExample } from '#components/copy_button/examples/custom_control.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_VALUE = 'npm install @minimalstuff/ui';

/** The props of `CopyButton` the docs set: the text to copy, the name of the default control and its look. */
type CopyButtonDocsProps = CopyButtonDefaults &
	Pick<CopyButtonProps, 'label'> & {
		value?: CopyButtonProps['value'];
		/** A state of the manifest: the button is clicked once the page is up, to show the copied indicator. */
		isCopied?: boolean;
	};

export const copyButtonDocs = defineComponentDocs<CopyButtonDocsProps>({
	name: 'CopyButton',
	section: 'Actions',
	summary:
		'An icon button that copies a string to the clipboard, swaps its icon for a check and announces it. A render prop hands you `copied` and `copy` to draw the control yourself.',
	nativeElement: 'button',
	render: ({ isCopied: _isCopied, ...props }) => (
		<CopyButton value={DEFAULT_VALUE} {...props} />
	),
	controls: [
		{ kind: 'text', prop: 'value', initial: DEFAULT_VALUE },
		{ kind: 'text', prop: 'label' },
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
		{
			kind: 'toggle',
			prop: 'unstyled',
			disables: ['variant', 'color', 'radius'],
		},
	],
	matrix: { rows: 'variant', columns: 'color' },
	states: COPY_BUTTON_STATES,
	contrastPairs: ['on-tone', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Custom control',
			description:
				'A render prop draws the control: the look options are then yours to apply.',
			component: CustomControlExample,
			source: EXAMPLE_SOURCES['./examples/custom_control.example.tsx'],
		},
	],
});
