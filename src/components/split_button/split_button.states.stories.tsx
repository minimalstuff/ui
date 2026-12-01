import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, userEvent, within } from 'storybook/test';

import { MenuItem } from '#components/menu_item/menu_item';
import { SplitButton } from '#components/split_button/split_button';
import { SPLIT_BUTTON_STATES } from '#components/split_button/split_button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const MENU_OPEN_STATE_SELECTOR = '[data-ms-state="menu open"]';
const MENU_TRIGGER_NAME = 'More save options';

const meta = {
	title: 'Components/SplitButton/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SPLIT_BUTTON_STATES}
			render={({ isMenuOpen: _isMenuOpen, ...props }) => (
				<SplitButton
					menuLabel="More save options"
					aria-label="Save"
					menu={
						<>
							<MenuItem onClick={fn()}>Save as draft</MenuItem>
							<MenuItem onClick={fn()}>Save and close</MenuItem>
						</>
					}
					{...props}
				>
					Save
				</SplitButton>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, SPLIT_BUTTON_STATES);
		const menuOpenState = canvasElement.querySelector<HTMLElement>(
			MENU_OPEN_STATE_SELECTOR
		);
		if (!menuOpenState) throw new Error('The menu open state is not rendered');
		await userEvent.click(
			within(menuOpenState).getByRole('button', { name: MENU_TRIGGER_NAME })
		);
	},
};
