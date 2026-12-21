import { Combobox } from '#components/combobox/combobox';
import type {
	ComboboxDefaults,
	ComboboxProps,
} from '#components/combobox/combobox';
import { COMBOBOX_STATES } from '#components/combobox/combobox.states';
import { AccentInsensitiveExample } from '#components/combobox/examples/accent_insensitive.example';
import { ControlledExample } from '#components/combobox/examples/controlled.example';
import { InFormExample } from '#components/combobox/examples/in_form.example';
import { LongListExample } from '#components/combobox/examples/long_list.example';
import { OptionLabelOverflowExample } from '#components/combobox/examples/option_label_overflow.example';
import { ThousandsOfOptionsExample } from '#components/combobox/examples/thousands_of_options.example';
import { UnstyledExample } from '#components/combobox/examples/unstyled.example';
import { WideDropdownExample } from '#components/combobox/examples/wide_dropdown.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{
		value: 'dragon-fruit',
		label: 'Dragon fruit with a very long and descriptive label',
	},
];

/** The props of `Combobox` the docs set: its look, its texts and its state. The options, the handlers and the controlled value are the page's. */
type ComboboxDocsProps = ComboboxDefaults &
	Pick<
		ComboboxProps,
		| 'label'
		| 'description'
		| 'error'
		| 'placeholder'
		| 'noResultsText'
		| 'disabled'
		| 'required'
		| 'defaultValue'
	>;

export const comboboxDocs = defineComponentDocs<ComboboxDocsProps>({
	name: 'Combobox',
	section: 'Forms',
	summary:
		'A text field that filters a list of options as you type and selects one of them. For several values at once, use `MultiCombobox`.',
	render: (props) => (
		<div className="w-64 max-w-full">
			<Combobox label="Fruit" options={OPTIONS} {...props} />
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: 'Fruit' },
		{ kind: 'text', prop: 'description' },
		{ kind: 'text', prop: 'error' },
		{ kind: 'text', prop: 'placeholder', initial: 'Search a fruit...' },
		{ kind: 'text', prop: 'noResultsText' },
		{
			kind: 'choice',
			prop: 'optionLabelOverflow',
			options: ['wrap', 'wrap-active', 'truncate'],
		},
		{ kind: 'text', prop: 'dropdownClassName' },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'required' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: COMBOBOX_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Controlled',
			description:
				'`value` and `onChange` hold the selection in your state; an empty string selects nothing.',
			component: ControlledExample,
			source: EXAMPLE_SOURCES['./examples/controlled.example.tsx'],
		},
		{
			name: 'Long list',
			description:
				'The list scrolls, the active option stays in view, and PageDown and PageUp move by a page.',
			component: LongListExample,
			source: EXAMPLE_SOURCES['./examples/long_list.example.tsx'],
		},
		{
			name: 'Thousands of options',
			description:
				'With `optionLabelOverflow="wrap-active"` only the visible options are mounted, so a list of thousands opens and scrolls without lag.',
			component: ThousandsOfOptionsExample,
			source: EXAMPLE_SOURCES['./examples/thousands_of_options.example.tsx'],
		},
		{
			name: 'Option label overflow',
			description:
				'In a narrow field the labels are truncated with a native tooltip, except the active option, which wraps in full.',
			component: OptionLabelOverflowExample,
			source: EXAMPLE_SOURCES['./examples/option_label_overflow.example.tsx'],
		},
		{
			name: 'In a form',
			description:
				'Enter with no active option, or with a query that matches nothing, submits the form.',
			component: InFormExample,
			source: EXAMPLE_SOURCES['./examples/in_form.example.tsx'],
		},
		{
			name: 'Accent insensitive',
			description:
				'`filterOption` replaces the default match: here "cafe" finds "Café".',
			component: AccentInsensitiveExample,
			source: EXAMPLE_SOURCES['./examples/accent_insensitive.example.tsx'],
		},
		{
			name: 'Wide dropdown',
			description:
				'`dropdownClassName` makes the panel wider than the field; it stays inside the viewport.',
			component: WideDropdownExample,
			source: EXAMPLE_SOURCES['./examples/wide_dropdown.example.tsx'],
		},
		{
			name: 'Unstyled',
			description:
				'The library draws nothing: no search icon, no clear button, and your classes style the field and the panel.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
