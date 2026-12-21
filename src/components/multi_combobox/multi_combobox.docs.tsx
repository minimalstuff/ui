import { AccentInsensitiveExample } from '#components/multi_combobox/examples/accent_insensitive.example';
import { CappedExample } from '#components/multi_combobox/examples/capped.example';
import { DisplayedValuesExample } from '#components/multi_combobox/examples/displayed_values.example';
import { FollowedByButtonExample } from '#components/multi_combobox/examples/followed_by_button.example';
import { OptionLabelOverflowExample } from '#components/multi_combobox/examples/option_label_overflow.example';
import { ThousandsOfOptionsExample } from '#components/multi_combobox/examples/thousands_of_options.example';
import { UnstyledExample } from '#components/multi_combobox/examples/unstyled.example';
import { WideDropdownExample } from '#components/multi_combobox/examples/wide_dropdown.example';
import { MultiCombobox } from '#components/multi_combobox/multi_combobox';
import type {
	MultiComboboxDefaults,
	MultiComboboxProps,
} from '#components/multi_combobox/multi_combobox';
import { MULTI_COMBOBOX_STATES } from '#components/multi_combobox/multi_combobox.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const OPTIONS = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'cherry', label: 'Cherry' },
	{
		value: 'dragon-fruit',
		label: 'Dragon fruit with a very long and descriptive label',
	},
];

/** The props of `MultiCombobox` the docs set: its look, its texts, its state and its caps. The options, the handlers and the controlled values are the page's. */
type MultiComboboxDocsProps = MultiComboboxDefaults &
	Pick<
		MultiComboboxProps,
		| 'label'
		| 'description'
		| 'error'
		| 'placeholder'
		| 'searchPlaceholder'
		| 'noResultsText'
		| 'clearLabel'
		| 'clearText'
		| 'disabled'
		| 'required'
		| 'defaultValues'
		| 'maxSelectedValues'
		| 'maxDisplayedValues'
	>;

export const multiComboboxDocs = defineComponentDocs<MultiComboboxDocsProps>({
	name: 'MultiCombobox',
	section: 'Forms',
	summary:
		'A trigger that shows the selected options as pills and opens a searchable list of checkbox options. Picking an option keeps the list open. For a single value, use `Combobox`.',
	render: (props) => (
		<div className="w-64 max-w-full">
			<MultiCombobox label="Fruits" options={OPTIONS} {...props} />
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: 'Fruits' },
		{ kind: 'text', prop: 'description' },
		{ kind: 'text', prop: 'error' },
		{ kind: 'text', prop: 'placeholder', initial: 'Select fruits...' },
		{ kind: 'text', prop: 'searchPlaceholder' },
		{ kind: 'text', prop: 'noResultsText' },
		{ kind: 'text', prop: 'clearLabel' },
		{ kind: 'text', prop: 'clearText' },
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
	states: MULTI_COMBOBOX_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus', 'selected', 'on-selected'],
	examples: [
		{
			name: 'Capped',
			description:
				'`maxSelectedValues` stops the selection at a number, and `isOptionDisabled` turns options off: here a sort order cannot be picked both ascending and descending.',
			component: CappedExample,
			source: EXAMPLE_SOURCES['./examples/capped.example.tsx'],
		},
		{
			name: 'Displayed values',
			description:
				'`maxDisplayedValues` is how many pills the trigger shows; the rest collapse into a "+N more" chip.',
			component: DisplayedValuesExample,
			source: EXAMPLE_SOURCES['./examples/displayed_values.example.tsx'],
		},
		{
			name: 'Followed by a button',
			description:
				'Tab leaves the list: it closes and focus goes to the next control.',
			component: FollowedByButtonExample,
			source: EXAMPLE_SOURCES['./examples/followed_by_button.example.tsx'],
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
			name: 'Accent insensitive',
			description:
				'`filterOption` replaces the default match: here "cafe" finds "Café".',
			component: AccentInsensitiveExample,
			source: EXAMPLE_SOURCES['./examples/accent_insensitive.example.tsx'],
		},
		{
			name: 'Wide dropdown',
			description:
				'`dropdownClassName` makes the panel wider than the trigger; it stays inside the viewport.',
			component: WideDropdownExample,
			source: EXAMPLE_SOURCES['./examples/wide_dropdown.example.tsx'],
		},
		{
			name: 'Unstyled',
			description:
				'The library draws nothing: no clear button, and your classes style the trigger and the panel.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
