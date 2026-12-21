import type { MenuItemDefaults } from '#components/menu_item/menu_item';
import type { StateManifest } from '#storybook/states/state_manifest.ts';

export type MenuItemState = MenuItemDefaults & {
	icon?: string;
	trailing?: string;
	danger?: boolean;
	disabled?: boolean;
	selected?: boolean;
	href?: string;
	target?: '_blank';
};

const ICON = 'i-mdi-pencil';
const LINK = '#documentation';

export const MENU_ITEM_STATES: StateManifest<MenuItemState> = {
	component: 'MenuItem',
	pseudoStates: ['hover', 'focus-visible', 'active'],
	states: [
		{ name: 'default', props: {} },
		{ name: 'icon', props: { icon: ICON } },
		{ name: 'trailing', props: { trailing: 'Ctrl K' } },
		{ name: 'icon trailing', props: { icon: ICON, trailing: 'Ctrl K' } },
		{ name: 'danger', props: { danger: true } },
		{ name: 'danger icon', props: { danger: true, icon: 'i-mdi-delete' } },
		{ name: 'disabled', props: { disabled: true } },
		{ name: 'danger disabled', props: { danger: true, disabled: true } },
		{ name: 'option selected', props: { selected: true } },
		{ name: 'option unselected', props: { selected: false } },
		{ name: 'option trailing', props: { selected: true, trailing: 'Ctrl K' } },
		{ name: 'option disabled', props: { selected: true, disabled: true } },
		{ name: 'link', props: { href: LINK } },
		{ name: 'link icon', props: { href: LINK, icon: ICON } },
		{ name: 'link trailing', props: { href: LINK, trailing: 'Ctrl K' } },
		{ name: 'link danger', props: { href: LINK, danger: true } },
		{ name: 'link disabled', props: { href: LINK, disabled: true } },
		{ name: 'link external', props: { href: LINK, target: '_blank' } },
		{ name: 'radius lg', props: { radius: 'lg' } },
		{ name: 'radius full', props: { radius: 'full', danger: true } },
		{ name: 'unstyled', props: { unstyled: true, icon: ICON } },
		{
			name: 'unstyled danger',
			props: { unstyled: true, danger: true, trailing: 'Ctrl K' },
		},
		{ name: 'unstyled option', props: { unstyled: true, selected: true } },
		{ name: 'unstyled link', props: { unstyled: true, href: LINK } },
	],
};
