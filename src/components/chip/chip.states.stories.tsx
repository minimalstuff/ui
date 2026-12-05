import type { Meta, StoryObj } from '@storybook/react-vite';

import { Chip } from '#components/chip/chip';
import { CHIP_STATES } from '#components/chip/chip.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/Chip/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={CHIP_STATES}
			render={({ pressed = false, hasIcon, hasBadge, ...props }) => (
				<Chip
					{...props}
					pressed={pressed}
					icon={hasIcon ? 'ms-icon-info' : undefined}
					badge={hasBadge ? 12 : undefined}
				>
					Action
				</Chip>
			)}
		/>
	),
	play: ({ canvasElement }) => expectStatesRendered(canvasElement, CHIP_STATES),
};
