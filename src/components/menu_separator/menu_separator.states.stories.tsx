import type { Meta, StoryObj } from '@storybook/react-vite';

import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { MENU_SEPARATOR_STATES } from '#components/menu_separator/menu_separator.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const ignoreClick = (): void => {};

const meta = {
	title: 'Components/MenuSeparator/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={MENU_SEPARATOR_STATES}
			render={(props) => (
				<div role="menu" aria-label="Separator state" className="min-w-48">
					<MenuItem onClick={ignoreClick}>Profile</MenuItem>
					<MenuSeparator {...props} />
					<MenuItem onClick={ignoreClick}>Sign out</MenuItem>
				</div>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, MENU_SEPARATOR_STATES),
};
