import type { Meta, StoryObj } from '@storybook/react-vite';

import { ThemeToggle } from '#components/theme_toggle/theme_toggle';
import { THEME_TOGGLE_STATES } from '#components/theme_toggle/theme_toggle.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/ThemeToggle/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={THEME_TOGGLE_STATES}
			render={(props) => <ThemeToggle {...props} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, THEME_TOGGLE_STATES),
};
