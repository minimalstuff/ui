import type { Meta, StoryObj } from '@storybook/react-vite';

import { MenuGroup } from '#components/menu_group/menu_group';
import { MENU_GROUP_STATES } from '#components/menu_group/menu_group.states';
import { MenuItem } from '#components/menu_item/menu_item';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const ignoreClick = (): void => {};

const meta = {
	title: 'Components/MenuGroup/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={MENU_GROUP_STATES}
			render={(props) => (
				<div role="menu" aria-label="Group state" className="min-w-48">
					<MenuGroup {...props} label="Account">
						<MenuItem onClick={ignoreClick}>Profile</MenuItem>
						<MenuItem onClick={ignoreClick}>Settings</MenuItem>
					</MenuGroup>
				</div>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, MENU_GROUP_STATES),
};
