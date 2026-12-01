import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '#components/badge/badge';
import { BADGE_STATES } from '#components/badge/badge.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Badge/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={BADGE_STATES}
			render={(props) => <Badge {...props}>Badge</Badge>}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, BADGE_STATES),
};
