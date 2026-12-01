import type { Meta, StoryObj } from '@storybook/react-vite';

import { Kbd } from '#components/kbd/kbd';
import { KBD_STATES } from '#components/kbd/kbd.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Kbd/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={KBD_STATES}
			render={(props) => <Kbd {...props}>Ctrl</Kbd>}
		/>
	),
	play: ({ canvasElement }) => expectStatesRendered(canvasElement, KBD_STATES),
};
