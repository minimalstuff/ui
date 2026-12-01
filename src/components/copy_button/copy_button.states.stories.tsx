import type { Meta, StoryObj } from '@storybook/react-vite';

import { CopyButton } from '#components/copy_button/copy_button';
import { COPY_BUTTON_STATES } from '#components/copy_button/copy_button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/CopyButton/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={COPY_BUTTON_STATES}
			render={(props) => (
				<CopyButton value="npm install @minimalstuff/ui" {...props} />
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, COPY_BUTTON_STATES),
};
