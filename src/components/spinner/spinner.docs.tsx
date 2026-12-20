import { CustomClassesExample } from '#components/spinner/examples/custom_classes.example';
import { DecorativeExample } from '#components/spinner/examples/decorative.example';
import { RingOnFilledSurfacesExample } from '#components/spinner/examples/ring_on_filled_surfaces.example';
import { Spinner } from '#components/spinner/spinner';
import type { SpinnerDefaults } from '#components/spinner/spinner';
import { SPINNER_STATES } from '#components/spinner/spinner.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `Spinner` the docs set: its look and what it announces. */
type SpinnerDocsProps = SpinnerDefaults & {
	/** Visible text next to the icon. Without it, the loading label is announced to screen readers only. */
	label?: string;
	/** Hides the spinner from screen readers, next to a text that already states the status. */
	decorative?: boolean;
};

export const spinnerDocs = defineComponentDocs<SpinnerDocsProps>({
	name: 'Spinner',
	section: 'Display',
	summary:
		'A loading indicator announced as a status, unless it is `decorative`. Animated dots by default, or a spinning ring. Under reduced motion the dots become a still icon and the ring pulses in place.',
	nativeElement: 'span',
	render: ({ decorative, label, ...props }) =>
		decorative ? (
			<Spinner {...props} decorative />
		) : (
			<Spinner {...props} label={label} />
		),
	controls: [
		{ kind: 'text', prop: 'label' },
		{ kind: 'choice', prop: 'shape', options: ['dots', 'ring'] },
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{ kind: 'toggle', prop: 'decorative', disables: ['label'] },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	matrix: { rows: 'shape', columns: 'size' },
	states: SPINNER_STATES,
	contrastPairs: ['ink', 'selected'],
	examples: [
		{
			name: 'Ring on filled surfaces',
			description:
				'Inside a button, a link or a badge the ring takes the text colour, so it stays visible on a filled one.',
			component: RingOnFilledSurfacesExample,
			source: EXAMPLE_SOURCES['./examples/ring_on_filled_surfaces.example.tsx'],
		},
		{
			name: 'Decorative',
			description:
				'Next to a text that already says what is going on: hidden from screen readers.',
			component: DecorativeExample,
			source: EXAMPLE_SOURCES['./examples/decorative.example.tsx'],
		},
		{
			name: 'Custom classes',
			description:
				'Every class prop: the root, the icon and the visible label.',
			component: CustomClassesExample,
			source: EXAMPLE_SOURCES['./examples/custom_classes.example.tsx'],
		},
	],
});
