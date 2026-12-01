import type { CardDefaults } from '#components/card/card';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type CardState = CardDefaults & {
	title?: string;
	hasDescription?: boolean;
	hasActions?: boolean;
};

const PADDINGS = ['none', 'sm', 'md', 'lg'] as const;

const PADDING_STATES: readonly ComponentState<CardState>[] = PADDINGS.map(
	(padding) => ({ name: `padding ${padding}`, props: { padding } })
);

export const CARD_STATES: StateManifest<CardState> = {
	component: 'Card',
	pseudoStates: [],
	states: [
		...PADDING_STATES,
		{ name: 'titled', props: { title: 'Titled card' } },
		{
			name: 'titled small',
			props: { title: 'Small titled card', titleSize: 'sm' },
		},
		{
			name: 'titled with description',
			props: { title: 'Described card', hasDescription: true },
		},
		{
			name: 'titled with actions',
			props: { title: 'Card with actions', hasActions: true },
		},
		{ name: 'radius full', props: { radius: 'full' } },
		{
			name: 'unstyled',
			props: { unstyled: true, title: 'Unstyled card' },
		},
	],
};
