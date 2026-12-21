import { ControlledExample } from '#components/select/examples/controlled.example';
import { ManyOptionsExample } from '#components/select/examples/many_options.example';
import { Select } from '#components/select/select';
import type { SelectDefaults, SelectProps } from '#components/select/select';
import { SELECT_STATES } from '#components/select/select.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_LABEL = 'Fruit';

const FRUITS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'orange', label: 'Orange' },
];

/** The props of `Select` the docs set: its look and the text around it, over a fixed list of options. */
type SelectDocsProps = SelectDefaults &
	Pick<
		SelectProps,
		| 'label'
		| 'description'
		| 'error'
		| 'placeholder'
		| 'disabled'
		| 'required'
		| 'defaultValue'
	>;

export const selectDocs = defineComponentDocs<SelectDocsProps>({
	name: 'Select',
	section: 'Forms',
	summary:
		'A native select with its label, description and error. With a `placeholder`, an empty first option stands for no choice.',
	nativeElement: 'select',
	render: (props) => (
		<div className="w-64 max-w-full">
			<Select
				{...props}
				label={props.label ?? DEFAULT_LABEL}
				options={FRUITS}
			/>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: DEFAULT_LABEL },
		{ kind: 'text', prop: 'description' },
		{ kind: 'text', prop: 'error' },
		{ kind: 'text', prop: 'placeholder', initial: 'Choose a fruit...' },
		{ kind: 'toggle', prop: 'required' },
		{ kind: 'toggle', prop: 'disabled' },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: SELECT_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Controlled',
			description: 'With a `value`, the select shows the choice you hold.',
			component: ControlledExample,
			source: EXAMPLE_SOURCES['./examples/controlled.example.tsx'],
		},
		{
			name: 'Many options',
			description: 'A longer list of options, with a placeholder.',
			component: ManyOptionsExample,
			source: EXAMPLE_SOURCES['./examples/many_options.example.tsx'],
		},
	],
});
