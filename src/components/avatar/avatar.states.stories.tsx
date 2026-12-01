import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '#components/avatar/avatar';
import { AVATAR_STATES } from '#components/avatar/avatar.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const PICTURE_SOURCE =
	'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="%2394a3b8"/></svg>';

const meta = {
	title: 'Components/Avatar/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={AVATAR_STATES}
			render={({ hasImage, ...props }) => (
				<Avatar
					{...props}
					name="Ada Lovelace"
					src={hasImage ? PICTURE_SOURCE : undefined}
				/>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, AVATAR_STATES),
};
