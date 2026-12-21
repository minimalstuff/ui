import { CharacterCount } from '#components/character_count/character_count';
import type {
	CharacterCountDefaults,
	CharacterCountProps,
} from '#components/character_count/character_count';
import { CHARACTER_COUNT_STATES } from '#components/character_count/character_count.states';
import { LimitsExample } from '#components/character_count/examples/limits.example';
import { UnstyledExample } from '#components/character_count/examples/unstyled.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_CURRENT = 5;
const DEFAULT_MAXIMUM = 20;

/** The props of `CharacterCount` the docs set: its look and the labels, over counts of its own when none is given. */
type CharacterCountDocsProps = CharacterCountDefaults &
	Partial<
		Pick<CharacterCountProps, 'current' | 'min' | 'max' | 'showMin' | 'showMax'>
	>;

function hasLimit(props: Readonly<CharacterCountDocsProps>): boolean {
	return props.min !== undefined || props.max !== undefined;
}

export const characterCountDocs = defineComponentDocs<CharacterCountDocsProps>({
	name: 'CharacterCount',
	section: 'Forms',
	summary:
		'The counter of a text field, with a minimum, a maximum or both. `Input` and `Textarea` draw it for you with `showCharCount`: use it alone for a field of your own.',
	render: (props) => (
		<div className="w-48 text-right">
			<CharacterCount
				{...props}
				current={props.current ?? DEFAULT_CURRENT}
				max={hasLimit(props) ? props.max : DEFAULT_MAXIMUM}
			/>
		</div>
	),
	controls: [
		{ kind: 'toggle', prop: 'showMin' },
		{ kind: 'toggle', prop: 'showMax' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: CHARACTER_COUNT_STATES,
	contrastPairs: ['ink', 'tone-ink'],
	examples: [
		{
			name: 'Limits',
			description:
				'At the minimum, at the maximum, over the maximum, and below the minimum: the count changes colour at each limit.',
			component: LimitsExample,
			source: EXAMPLE_SOURCES['./examples/limits.example.tsx'],
		},
		{
			name: 'Unstyled',
			description:
				'Only the structure stays: your classes colour the count and its limits.',
			component: UnstyledExample,
			source: EXAMPLE_SOURCES['./examples/unstyled.example.tsx'],
		},
	],
});
