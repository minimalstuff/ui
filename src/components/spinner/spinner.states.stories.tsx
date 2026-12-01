import type { Meta, StoryObj } from '@storybook/react-vite';

import { Spinner } from '#components/spinner/spinner';
import { SPINNER_STATES } from '#components/spinner/spinner.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Spinner/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SPINNER_STATES}
			render={(props) => <Spinner {...props} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SPINNER_STATES),
};
