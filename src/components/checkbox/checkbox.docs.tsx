import { Checkbox } from '#components/checkbox/checkbox';
import type {
	CheckboxDefaults,
	CheckboxProps,
} from '#components/checkbox/checkbox';
import { CHECKBOX_STATES } from '#components/checkbox/checkbox.states';
import { SelectAllExample } from '#components/checkbox/examples/select_all.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_LABEL = 'Accept the terms';

/** The props of `Checkbox` the docs set, with a label of its own unless a state says it has none. */
type CheckboxDocsProps = CheckboxDefaults &
	Partial<
		Pick<
			CheckboxProps,
			| 'label'
			| 'description'
			| 'error'
			| 'disabled'
			| 'required'
			| 'indeterminate'
			| 'defaultChecked'
			| 'aria-label'
		>
	> & {
		/** A state of the manifest: it draws no label, the input is named by `aria-label`. */
		isLabelled?: boolean;
	};

export const checkboxDocs = defineComponentDocs<CheckboxDocsProps>({
	name: 'Checkbox',
	section: 'Forms',
	summary:
		'A native checkbox with a label, a description and an error. Its `card` variant draws the control as a selectable card. Without a visible label, name the input with `aria-label`.',
	nativeElement: 'input',
	render: ({ isLabelled = true, label, ...props }) => (
		<div className="w-80 max-w-full">
			<Checkbox
				{...props}
				label={isLabelled ? (label ?? DEFAULT_LABEL) : undefined}
			/>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: DEFAULT_LABEL },
		{ kind: 'text', prop: 'description' },
		{ kind: 'text', prop: 'error' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'choice', prop: 'variant', options: ['inline', 'card'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'fullWidth' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	matrix: { rows: 'variant', columns: 'radius' },
	states: CHECKBOX_STATES,
	contrastPairs: ['ink', 'selected', 'on-selected', 'focus'],
	examples: [
		{
			name: 'Select all',
			description:
				'A parent checkbox shows the mixed state with `indeterminate` while only some of its children are checked.',
			component: SelectAllExample,
			source: EXAMPLE_SOURCES['./examples/select_all.example.tsx'],
		},
	],
});
