import { CharacterCountExample } from '#components/input/examples/character_count.example';
import { ControlledCharacterCountExample } from '#components/input/examples/controlled_character_count.example';
import { ErrorWithCharacterCountExample } from '#components/input/examples/error_with_character_count.example';
import { ExternalDescriptionExample } from '#components/input/examples/external_description.example';
import { WithEndExample } from '#components/input/examples/with_end.example';
import { WithStartIconExample } from '#components/input/examples/with_start_icon.example';
import { WithStartIconAndEndExample } from '#components/input/examples/with_start_icon_and_end.example';
import { WithStartIconAsSvgExample } from '#components/input/examples/with_start_icon_as_svg.example';
import { Input } from '#components/input/input';
import type { InputDefaults, InputProps } from '#components/input/input';
import { INPUT_STATES } from '#components/input/input.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_LABEL = 'Name';
const DEFAULT_MAXIMUM_LENGTH = 20;

/** The props of `Input` the docs set: its look and the text around it. */
type InputDocsProps = InputDefaults &
	Pick<
		InputProps,
		| 'label'
		| 'description'
		| 'error'
		| 'placeholder'
		| 'disabled'
		| 'required'
		| 'defaultValue'
		| 'minLength'
		| 'maxLength'
		| 'showCharCount'
		| 'startIcon'
	>;

function hasLengthLimit(props: Readonly<InputDocsProps>): boolean {
	return props.minLength !== undefined || props.maxLength !== undefined;
}

export const inputDocs = defineComponentDocs<InputDocsProps>({
	name: 'Input',
	section: 'Forms',
	summary:
		'A text field with its label, description, error and an optional character count, all linked to the field for assistive technology.',
	nativeElement: 'input',
	render: (props) => (
		<div className="w-64 max-w-full">
			<Input
				{...props}
				label={props.label ?? DEFAULT_LABEL}
				maxLength={
					props.showCharCount && !hasLengthLimit(props)
						? DEFAULT_MAXIMUM_LENGTH
						: props.maxLength
				}
			/>
		</div>
	),
	controls: [
		{ kind: 'text', prop: 'label', initial: DEFAULT_LABEL },
		{ kind: 'text', prop: 'description' },
		{ kind: 'text', prop: 'error' },
		{ kind: 'text', prop: 'placeholder', initial: 'Type here' },
		{ kind: 'text', prop: 'startIcon' },
		{ kind: 'toggle', prop: 'showCharCount' },
		{ kind: 'toggle', prop: 'required' },
		{ kind: 'toggle', prop: 'disabled' },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: INPUT_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Character count',
			description:
				'`showCharCount` with `minLength` and `maxLength`: the count is part of the description of the field, so a screen reader reads it again as it changes.',
			component: CharacterCountExample,
			source: EXAMPLE_SOURCES['./examples/character_count.example.tsx'],
		},
		{
			name: 'Controlled character count',
			description:
				'With a `value`, the count follows the value you pass, not what was typed.',
			component: ControlledCharacterCountExample,
			source:
				EXAMPLE_SOURCES['./examples/controlled_character_count.example.tsx'],
		},
		{
			name: 'Error with character count',
			description:
				'The error and the count are both linked to the field, in that order.',
			component: ErrorWithCharacterCountExample,
			source:
				EXAMPLE_SOURCES['./examples/error_with_character_count.example.tsx'],
		},
		{
			name: 'Start icon',
			description:
				'`startIcon` draws a decorative icon at the start of the field, inside its frame. It is hidden from screen readers and does not change the name of the field.',
			component: WithStartIconExample,
			source: EXAMPLE_SOURCES['./examples/with_start_icon.example.tsx'],
		},
		{
			name: 'Start icon as an svg',
			description:
				'An element such as an `<svg>` works as well as an icon class, at the same size.',
			component: WithStartIconAsSvgExample,
			source: EXAMPLE_SOURCES['./examples/with_start_icon_as_svg.example.tsx'],
		},
		{
			name: 'End content',
			description:
				'`end` puts content at the end of the field, such as a `Kbd` that tells the shortcut focusing it. It is inert: clicks go through to the field, so put no button here.',
			component: WithEndExample,
			source: EXAMPLE_SOURCES['./examples/with_end.example.tsx'],
		},
		{
			name: 'Start icon and end',
			description:
				'The icon and the end content are decoration: the field keeps its label as name and takes every click.',
			component: WithStartIconAndEndExample,
			source: EXAMPLE_SOURCES['./examples/with_start_icon_and_end.example.tsx'],
		},
		{
			name: 'External description',
			description:
				'An `aria-describedby` of your own stays linked next to the error of the field.',
			component: ExternalDescriptionExample,
			source: EXAMPLE_SOURCES['./examples/external_description.example.tsx'],
		},
	],
});
