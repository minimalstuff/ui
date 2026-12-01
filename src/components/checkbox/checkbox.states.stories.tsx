import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from '#components/checkbox/checkbox';
import { CHECKBOX_STATES } from '#components/checkbox/checkbox.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Checkbox/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={CHECKBOX_STATES}
			render={({ isLabelled = true, ...props }) => (
				<Checkbox
					{...props}
					label={isLabelled ? 'Accept the terms' : undefined}
				/>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, CHECKBOX_STATES),
};
