import type { Meta, StoryObj } from '@storybook/react-vite';

import { MenuItem } from '#components/menu_item/menu_item';
import { MENU_ITEM_STATES } from '#components/menu_item/menu_item.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const ignoreClick = (): void => {};

const meta = {
	title: 'Components/MenuItem/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={MENU_ITEM_STATES}
			render={({ href, target, selected, ...props }) => (
				<div role="menu" aria-label="Item state" className="min-w-48">
					{href === undefined ? (
						<MenuItem {...props} selected={selected} onClick={ignoreClick}>
							Rename
						</MenuItem>
					) : (
						<MenuItem {...props} href={href} target={target}>
							Documentation
						</MenuItem>
					)}
				</div>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, MENU_ITEM_STATES),
};
