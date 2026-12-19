import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, userEvent, within } from 'storybook/test';

import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { MenuItem } from '#components/menu_item/menu_item';
import { SidebarMenu } from '#components/sidebar/sidebar_menu';
import { SIDEBAR_MENU_STATES } from '#components/sidebar/sidebar_menu.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { SidebarEntryFrame } from '#storybook/states/sidebar_entry_frame';
import { StatesGallery } from '#storybook/states/states_gallery';

type SidebarMenuStateProps =
	(typeof SIDEBAR_MENU_STATES.states)[number]['props'];

const MENU_OPEN_STATE_SELECTOR = '[data-ms-state="menu open"]';

function MenuState({ state }: Readonly<{ state: SidebarMenuStateProps }>) {
	const {
		mode = 'expanded',
		isMenuOpen = false,
		hasAvatar = false,
		count,
		...props
	} = state;
	const name = [
		mode,
		isMenuOpen,
		hasAvatar,
		count,
		props.radius,
		props.unstyled,
	]
		.map(String)
		.join(' ');

	return (
		<SidebarEntryFrame mode={mode} label={`Menu ${name}`}>
			<SidebarMenu
				{...props}
				label="Account"
				{...(hasAvatar
					? { avatar: <Avatar name="Sonny Dev" decorative size="xs" /> }
					: { icon: 'ms-icon-info' })}
				end={
					count === undefined ? undefined : (
						<Badge shape="count" size="xs" variant="solid">
							{count}
						</Badge>
					)
				}
			>
				<MenuItem onClick={fn()}>Profile</MenuItem>
				<MenuItem onClick={fn()}>Sign out</MenuItem>
			</SidebarMenu>
		</SidebarEntryFrame>
	);
}

const meta = {
	title: 'Components/SidebarMenu/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SIDEBAR_MENU_STATES}
			render={(state) => <MenuState state={state} />}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, SIDEBAR_MENU_STATES);
		const menuOpenState = canvasElement.querySelector<HTMLElement>(
			MENU_OPEN_STATE_SELECTOR
		);
		if (!menuOpenState) throw new Error('The menu open state is not rendered');
		await userEvent.click(
			within(menuOpenState).getByRole('button', { name: 'Account' })
		);
	},
};
