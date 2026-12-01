import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from '#components/input/input';
import { INPUT_STATES } from '#components/input/input.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Input/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={INPUT_STATES}
			render={(props) => (
				<div style={{ width: '16rem' }}>
					<Input label="Name" {...props} />
				</div>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, INPUT_STATES),
};
