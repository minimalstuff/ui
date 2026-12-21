import { CharacterCountExample } from '#components/textarea/examples/character_count.example';
import { ErrorWithCharacterCountExample } from '#components/textarea/examples/error_with_character_count.example';
import { Textarea } from '#components/textarea/textarea';
import type {
	TextareaDefaults,
	TextareaProps,
} from '#components/textarea/textarea';
import { TEXTAREA_STATES } from '#components/textarea/textarea.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_LABEL = 'Message';
const DEFAULT_MAXIMUM_LENGTH = 200;

/** The props of `Textarea` the docs set: its look and the text around it. */
type TextareaDocsProps = TextareaDefaults &
	Pick<
		TextareaProps,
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
	>;

function hasLengthLimit(props: Readonly<TextareaDocsProps>): boolean {
	return props.minLength !== undefined || props.maxLength !== undefined;
}

export const textareaDocs = defineComponentDocs<TextareaDocsProps>({
	name: 'Textarea',
	section: 'Forms',
	summary:
		'A multi-line text field with its label, description, error and an optional character count, all linked to the field for assistive technology.',
	nativeElement: 'textarea',
	render: (props) => (
		<div className="w-64 max-w-full">
			<Textarea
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
		{ kind: 'text', prop: 'placeholder', initial: 'Enter your message...' },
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
	states: TEXTAREA_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Character count',
			description:
				'`showCharCount` with `maxLength`: the count is part of the description of the field.',
			component: CharacterCountExample,
			source: EXAMPLE_SOURCES['./examples/character_count.example.tsx'],
		},
		{
			name: 'Error with character count',
			description:
				'The error and the count are both linked to the field, in that order.',
			component: ErrorWithCharacterCountExample,
			source:
				EXAMPLE_SOURCES['./examples/error_with_character_count.example.tsx'],
		},
	],
});
