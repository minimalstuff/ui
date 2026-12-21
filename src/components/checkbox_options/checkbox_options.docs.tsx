import { CheckboxOptions } from '#components/checkbox_options/checkbox_options';
import type {
	CheckboxOption,
	CheckboxOptionsDefaults,
} from '#components/checkbox_options/checkbox_options';
import { CHECKBOX_OPTIONS_STATES } from '#components/checkbox_options/checkbox_options.states';
import { ControlledExample } from '#components/checkbox_options/examples/controlled.example';
import { DayPickerExample } from '#components/checkbox_options/examples/day_picker.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const PLAIN_OPTIONS: readonly CheckboxOption[] = [
	{ value: 'news', label: 'News' },
	{ value: 'offers', label: 'Offers' },
];

const RICH_OPTIONS: readonly CheckboxOption[] = [
	{
		value: 'news',
		label: 'News',
		description: 'Product announcements',
		icon: 'i-mdi-newspaper',
	},
	{
		value: 'offers',
		label: 'Offers',
		description: 'Discounts and deals',
		icon: 'i-mdi-tag',
	},
];

const ONE_DISABLED_OPTIONS: readonly CheckboxOption[] = [
	{ value: 'news', label: 'News' },
	{ value: 'offers', label: 'Offers', disabled: true },
];

const OPTIONS_BY_CONTENT = {
	plain: PLAIN_OPTIONS,
	rich: RICH_OPTIONS,
	'one-disabled': ONE_DISABLED_OPTIONS,
} as const;

/** The props of `CheckboxOptions` the docs set, and the content a state of the manifest picks. */
type CheckboxOptionsDocsProps = CheckboxOptionsDefaults & {
	/** A state of the manifest: plain options, options with a description and an icon, or one disabled option. */
	content?: 'plain' | 'rich' | 'one-disabled';
	defaultValues?: readonly string[];
	disabled?: boolean;
	required?: boolean;
	error?: string;
	label?: string;
};

export const checkboxOptionsDocs =
	defineComponentDocs<CheckboxOptionsDocsProps>({
		name: 'CheckboxOptions',
		section: 'Forms',
		summary:
			'A group of checkboxes drawn as selectable cards, in a `fieldset` named by its legend. Each option takes a description, an icon, or an `accessibleLabel` when its label is an abbreviation.',
		nativeElement: 'fieldset',
		render: ({ content = 'plain', label, ...props }) => (
			<div className="w-96 max-w-full">
				<CheckboxOptions
					{...props}
					aria-label={label ? undefined : 'Topics'}
					label={label}
					options={OPTIONS_BY_CONTENT[content]}
				/>
			</div>
		),
		controls: [
			{ kind: 'text', prop: 'label', initial: 'Topics' },
			{ kind: 'text', prop: 'error' },
			{
				kind: 'choice',
				prop: 'orientation',
				options: ['vertical', 'horizontal'],
			},
			{ kind: 'toggle', prop: 'disabled' },
			{ kind: 'toggle', prop: 'required' },
			{
				kind: 'choice',
				prop: 'radius',
				options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			},
			{ kind: 'toggle', prop: 'unstyled' },
		],
		matrix: { rows: 'orientation', columns: 'radius' },
		states: CHECKBOX_OPTIONS_STATES,
		contrastPairs: ['ink', 'selected', 'selected-ink', 'focus'],
		examples: [
			{
				name: 'Controlled',
				description:
					'`values` and `onChange` hold the selection, which comes back in option order.',
				component: ControlledExample,
				source: EXAMPLE_SOURCES['./examples/controlled.example.tsx'],
			},
			{
				name: 'Day picker',
				description:
					'Abbreviated labels with an `accessibleLabel` that starts with them, and a `lang` of their own. The row wraps on a narrow screen.',
				component: DayPickerExample,
				source: EXAMPLE_SOURCES['./examples/day_picker.example.tsx'],
			},
		],
	});
