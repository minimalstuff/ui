import type { Meta, StoryObj } from '@storybook/react-vite';

import { Textarea } from '#components/textarea/textarea';
import { TEXTAREA_STATES } from '#components/textarea/textarea.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Textarea/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={TEXTAREA_STATES}
			render={(props) => (
				<div style={{ width: '16rem' }}>
					<Textarea label="Message" {...props} />
				</div>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, TEXTAREA_STATES),
};
