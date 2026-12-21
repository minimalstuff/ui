import type { AvatarDefaults } from '#components/avatar/avatar';
import type {
	ComponentState,
	StateManifest,
} from '#testing/states/state_manifest.ts';

type AvatarState = AvatarDefaults & { hasImage?: boolean };

const COLORS = [
	'primary',
	'neutral',
	'danger',
	'success',
	'warning',
	'info',
	'auto',
] as const;
const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

const COLOR_STATES: readonly ComponentState<AvatarState>[] = COLORS.map(
	(color) => ({ name: `color ${color}`, props: { color } })
);

const SIZE_STATES: readonly ComponentState<AvatarState>[] = SIZES.map(
	(size) => ({ name: `size ${size}`, props: { size } })
);

const RADIUS_STATE: ComponentState<AvatarState> = {
	name: 'radius md',
	props: { radius: 'md' },
};

export const AVATAR_STATES: StateManifest<AvatarState> = {
	component: 'Avatar',
	pseudoStates: [],
	states: [
		...COLOR_STATES,
		...SIZE_STATES,
		RADIUS_STATE,
		{ name: 'image', props: { hasImage: true } },
		{ name: 'unstyled', props: { unstyled: true } },
	],
};
