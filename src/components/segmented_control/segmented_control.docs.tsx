import type { ComponentProps } from 'react';

import { KeyboardExample } from '#components/segmented_control/examples/keyboard.example';
import { WideLabelsExample } from '#components/segmented_control/examples/wide_labels.example';
import { SEGMENTED_CONTROL_STATES } from '#components/segmented_control/segmented_control.states';
import { ViewSegmentedControl } from '#components/segmented_control/view_segmented_control.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

/** The props of `SegmentedControl` the docs set, and what the states of the manifest add: icons and a disabled option. */
type SegmentedControlDocsProps = ComponentProps<typeof ViewSegmentedControl>;

export const segmentedControlDocs =
	defineComponentDocs<SegmentedControlDocsProps>({
		name: 'SegmentedControl',
		section: 'Forms',
		summary:
			'A single choice among a few options, shown side by side. Native radios in a `fieldset`: Tab enters the group once, the arrow keys move and select. The group is always controlled.',
		nativeElement: 'fieldset',
		render: (props) => <ViewSegmentedControl {...props} />,
		controls: [
			{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
			{
				kind: 'choice',
				prop: 'radius',
				options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			},
			{ kind: 'choice', prop: 'labelVisibility', options: ['always', 'wide'] },
			{ kind: 'toggle', prop: 'hasIcons' },
			{ kind: 'toggle', prop: 'fullWidth' },
			{ kind: 'toggle', prop: 'hideLegend' },
			{ kind: 'toggle', prop: 'disabled' },
			{ kind: 'toggle', prop: 'unstyled' },
		],
		matrix: { rows: 'size', columns: 'radius' },
		states: SEGMENTED_CONTROL_STATES,
		contrastPairs: ['ink', 'focus'],
		examples: [
			{
				name: 'Keyboard',
				description:
					'Tab enters the group once and the arrow keys move and select, then Tab leaves it.',
				component: KeyboardExample,
				source: EXAMPLE_SOURCES['./examples/keyboard.example.tsx'],
			},
			{
				name: 'Wide labels',
				description:
					'With `labelVisibility="wide"`, an option that has an icon keeps its label for screen readers only below the `sm` breakpoint.',
				component: WideLabelsExample,
				source: EXAMPLE_SOURCES['./examples/wide_labels.example.tsx'],
			},
		],
	});
