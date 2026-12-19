import type { ConfirmModalDefaults } from '#components/modal/confirm_modal';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type ConfirmModalState = ConfirmModalDefaults & {
	label: string;
	hasDescription?: boolean;
	isLoading?: boolean;
};

function createState(
	name: string,
	props: Readonly<Omit<ConfirmModalState, 'label'>>
): ComponentState<ConfirmModalState> {
	return { name, props: { label: name, hasDescription: true, ...props } };
}

export const CONFIRM_MODAL_STATES: StateManifest<ConfirmModalState> = {
	component: 'ConfirmModal',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		createState('color primary without description', {
			confirmColor: 'primary',
			hasDescription: false,
			radius: 'none',
		}),
		createState('color danger', { confirmColor: 'danger' }),
		createState('color success radius xl', {
			confirmColor: 'success',
			radius: 'xl',
		}),
		createState('color info', { confirmColor: 'info' }),
		createState('confirming', { isLoading: true }),
	],
};
