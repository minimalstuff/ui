import type { KbdDefaults } from '#components/kbd/kbd';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

export const KBD_STATES: StateManifest<KbdDefaults> = {
	component: 'Kbd',
	pseudoStates: [],
	states: [
		...SIZES.map((size) => ({ name: `size ${size}`, props: { size } })),
		{ name: 'radius full', props: { radius: 'full' } },
		{ name: 'unstyled', props: { unstyled: true } },
		{ name: 'unstyled size lg', props: { unstyled: true, size: 'lg' } },
	],
};
