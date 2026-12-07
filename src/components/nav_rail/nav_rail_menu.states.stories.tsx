import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, userEvent, within } from 'storybook/test';

import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { MenuItem } from '#components/menu_item/menu_item';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailMenu } from '#components/nav_rail/nav_rail_menu';
import { NAV_RAIL_MENU_STATES } from '#components/nav_rail/nav_rail_menu.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const MENU_OPEN_STATE_SELECTOR = '[data-ms-state="menu open"]';
const MENU_TRIGGER_NAME = 'Account';

const meta = {
	title: 'Components/NavRailMenu/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={NAV_RAIL_MENU_STATES}
			render={({ isMenuOpen = false, hasAvatar = false, count, ...props }) => (
				<NavRail
					aria-label={`Menu ${isMenuOpen ? 'open' : 'idle'} ${hasAvatar ? 'avatar' : 'icon'} ${count ?? 'no count'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					<NavRailMenu
						{...props}
						label="Account"
						{...(hasAvatar
							? { avatar: <Avatar name="Sonny Dev" decorative size="xs" /> }
							: { icon: 'ms-icon-info' })}
						badge={
							count === undefined ? undefined : (
								<Badge shape="count" size="xs" color="warning" variant="solid">
									{count}
								</Badge>
							)
						}
					>
						<MenuItem onClick={fn()}>Profile</MenuItem>
						<MenuItem onClick={fn()}>Sign out</MenuItem>
					</NavRailMenu>
				</NavRail>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, NAV_RAIL_MENU_STATES);
		const menuOpenState = canvasElement.querySelector<HTMLElement>(
			MENU_OPEN_STATE_SELECTOR
		);
		if (!menuOpenState) throw new Error('The menu open state is not rendered');
		await userEvent.click(
			within(menuOpenState).getByRole('button', { name: MENU_TRIGGER_NAME })
		);
	},
};
