import { ControlledExample } from '#components/radio_options/examples/controlled.example';
import { HorizontalWithDescriptionsExample } from '#components/radio_options/examples/horizontal_with_descriptions.example';
import { HorizontalWithIconsExample } from '#components/radio_options/examples/horizontal_with_icons.example';
import { WithLanguagesExample } from '#components/radio_options/examples/with_languages.example';
import { RadioOptions } from '#components/radio_options/radio_options';
import type {
	RadioOption,
	RadioOptionsDefaults,
} from '#components/radio_options/radio_options';
import { RADIO_OPTIONS_STATES } from '#components/radio_options/radio_options.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const PLAIN_OPTIONS: readonly RadioOption[] = [
	{ value: 'standard', label: 'Standard' },
	{ value: 'express', label: 'Express' },
];

const RICH_OPTIONS: readonly RadioOption[] = [
	{
		value: 'standard',
		label: 'Standard',
		description: 'Delivered in five days',
		icon: 'i-mdi-truck',
	},
	{
		value: 'express',
		label: 'Express',
		description: 'Delivered tomorrow',
		icon: 'i-mdi-flash',
	},
];

const ONE_DISABLED_OPTIONS: readonly RadioOption[] = [
	{ value: 'standard', label: 'Standard' },
	{ value: 'express', label: 'Express', disabled: true },
];

const OPTIONS_BY_CONTENT = {
	plain: PLAIN_OPTIONS,
	rich: RICH_OPTIONS,
	'one-disabled': ONE_DISABLED_OPTIONS,
} as const;

/** The props of `RadioOptions` the docs set, and the content a state of the manifest picks. */
type RadioOptionsDocsProps = RadioOptionsDefaults & {
	/** A state of the manifest: plain options, options with a description and an icon, or one disabled option. */
	content?: 'plain' | 'rich' | 'one-disabled';
	defaultValue?: string;
	disabled?: boolean;
	required?: boolean;
	error?: string;
	label?: string;
};

export const radioOptionsDocs = defineComponentDocs<RadioOptionsDocsProps>({
	name: 'RadioOptions',
	section: 'Forms',
	summary:
		'A group of radios drawn as selectable cards, in a `fieldset` named by its legend. Tab enters the group once and the arrow keys move and select. Each option takes a description or an icon.',
	nativeElement: 'fieldset',
	render: ({ content = 'plain', label, ...props }) => (
		<div className="w-96 max-w-full">
			<RadioOptions
				{...props}
				aria-label={label ? undefined : 'Delivery method'}
				label={label}
				options={OPTIONS_BY_CONTENT[content]}
			/>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: 'Delivery' },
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
	states: RADIO_OPTIONS_STATES,
	contrastPairs: ['ink', 'selected', 'selected-ink', 'focus'],
	examples: [
		{
			name: 'Controlled',
			description: '`value` and `onChange` hold the selection.',
			component: ControlledExample,
			source: EXAMPLE_SOURCES['./examples/controlled.example.tsx'],
		},
		{
			name: 'With languages',
			description:
				'An option whose language differs from the page sets `lang` on its label.',
			component: WithLanguagesExample,
			source: EXAMPLE_SOURCES['./examples/with_languages.example.tsx'],
		},
		{
			name: 'Horizontal with descriptions',
			description: 'Cards of equal width, each with an icon and a description.',
			component: HorizontalWithDescriptionsExample,
			source:
				EXAMPLE_SOURCES['./examples/horizontal_with_descriptions.example.tsx'],
		},
		{
			name: 'Horizontal with icons',
			description: 'Short labels with an icon fit on one row.',
			component: HorizontalWithIconsExample,
			source: EXAMPLE_SOURCES['./examples/horizontal_with_icons.example.tsx'],
		},
	],
});
