import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '#components/button/button';
import { BUTTON_STATES } from '#components/button/button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Button/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={BUTTON_STATES}
			render={(props) => <Button {...props}>Button</Button>}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, BUTTON_STATES),
};
