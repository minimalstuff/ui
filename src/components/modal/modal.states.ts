import type { ModalDefaults } from '#components/modal/modal';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type ModalState = ModalDefaults & {
	label: string;
	hasTitle?: boolean;
	hasFooter?: boolean;
	isDismissible?: boolean;
	isAlert?: boolean;
};

function createState(
	name: string,
	props: Readonly<Omit<ModalState, 'label'>>
): ComponentState<ModalState> {
	return { name, props: { label: name, ...props } };
}

/** Each state combines several variants: every one stays on screen, and the style check walks every element of every dialog. */
export const MODAL_STATES: StateManifest<ModalState> = {
	component: 'Modal',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		createState('open size sm with footer', { size: 'sm', hasFooter: true }),
		createState('open size md radius none', { size: 'md', radius: 'none' }),
		createState('open size lg fixed height radius xl', {
			size: 'lg',
			height: 'fixed',
			radius: 'xl',
		}),
		createState('open size xl without title not dismissible', {
			size: 'xl',
			hasTitle: false,
			isDismissible: false,
		}),
		createState('open size full alert dialog', {
			size: 'full',
			isAlert: true,
			isDismissible: false,
		}),
		createState('open size full radius lg', { size: 'full', radius: 'lg' }),
		createState('open phone sheet fixed height with footer', {
			phoneLayout: 'sheet',
			height: 'fixed',
			hasFooter: true,
		}),
		createState('open phone sheet unstyled with footer', {
			phoneLayout: 'sheet',
			unstyled: true,
			hasFooter: true,
		}),
	],
};
