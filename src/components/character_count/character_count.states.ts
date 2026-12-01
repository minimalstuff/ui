import type {
	CharacterCountDefaults,
	CharacterCountProps,
} from '#components/character_count/character_count';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

type CharacterCountState = CharacterCountDefaults &
	Pick<CharacterCountProps, 'current' | 'min' | 'max' | 'showMin' | 'showMax'>;

export const CHARACTER_COUNT_STATES: StateManifest<CharacterCountState> = {
	component: 'CharacterCount',
	pseudoStates: [],
	states: [
		{ name: 'max', props: { current: 5, max: 20 } },
		{ name: 'max at limit', props: { current: 20, max: 20 } },
		{ name: 'max over limit', props: { current: 25, max: 20 } },
		{ name: 'min', props: { current: 8, min: 5 } },
		{ name: 'min at limit', props: { current: 3, min: 5 } },
		{
			name: 'min and max labelled',
			props: { current: 8, min: 5, max: 20, showMin: true, showMax: true },
		},
		{
			name: 'min and max labelled at limit',
			props: { current: 20, min: 5, max: 20, showMin: true, showMax: true },
		},
		{
			name: 'min and max labelled over limit',
			props: { current: 25, min: 30, max: 20, showMin: true, showMax: true },
		},
		{ name: 'max labelled', props: { current: 5, max: 20, showMax: true } },
		{ name: 'min labelled', props: { current: 8, min: 5, showMin: true } },
		{ name: 'unstyled', props: { current: 25, max: 20, unstyled: true } },
	],
};
