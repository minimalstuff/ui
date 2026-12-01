import type { Meta, StoryObj } from '@storybook/react-vite';

import { Switch } from '#components/switch/switch';
import { SWITCH_STATES } from '#components/switch/switch.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Switch/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SWITCH_STATES}
			render={({ isLabelled = true, ...props }) => (
				<Switch {...props} label={isLabelled ? 'Notifications' : undefined} />
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SWITCH_STATES),
};
