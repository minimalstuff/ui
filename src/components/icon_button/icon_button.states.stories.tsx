import type { Meta, StoryObj } from '@storybook/react-vite';

import { IconButton } from '#components/icon_button/icon_button';
import { ICON_BUTTON_STATES } from '#components/icon_button/icon_button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/IconButton/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={ICON_BUTTON_STATES}
			render={(props) => (
				<IconButton icon="i-mdi-cog" aria-label="Settings" {...props} />
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, ICON_BUTTON_STATES),
};
