import type { SidebarToggleDefaults } from '#components/sidebar/sidebar_toggle_defaults';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type SidebarToggleState = SidebarToggleDefaults & {
	label: string;
	isOpen?: boolean;
};

function createState(
	name: string,
	props: Readonly<Omit<SidebarToggleState, 'label'>>
): ComponentState<SidebarToggleState> {
	return { name, props: { label: name, ...props } };
}

export const SIDEBAR_TOGGLE_STATES: StateManifest<SidebarToggleState> = {
	component: 'SidebarToggle',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		createState('default open', {}),
		createState('default closed', { isOpen: false }),
		createState('small solid', { size: 'sm', variant: 'solid' }),
		createState('large danger radius full', {
			size: 'lg',
			color: 'danger',
			radius: 'full',
		}),
		createState('unstyled', { unstyled: true }),
	],
};
