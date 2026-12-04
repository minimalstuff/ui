import type { NoticeDefaults } from '#components/notice/notice';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type NoticeState = NoticeDefaults & {
	hasAction?: boolean;
	isDismissible?: boolean;
	icon?: false;
};

const TONES = ['info', 'success', 'warning', 'danger'] as const;

const LOOKS: readonly ComponentState<NoticeState>[] = TONES.flatMap((tone) => [
	{ name: tone, props: { tone } },
	{ name: `${tone} with action`, props: { tone, hasAction: true } },
	{ name: `${tone} dismissible`, props: { tone, isDismissible: true } },
]);

export const NOTICE_STATES: StateManifest<NoticeState> = {
	component: 'Notice',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		...LOOKS,
		{ name: 'without icon', props: { icon: false } },
		{
			name: 'full',
			props: { tone: 'warning', hasAction: true, isDismissible: true },
		},
		{ name: 'unstyled', props: { unstyled: true, isDismissible: true } },
	],
};
