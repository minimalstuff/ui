import type { Meta, StoryObj } from '@storybook/react-vite';

import { CharacterCount } from '#components/character_count/character_count';
import { CHARACTER_COUNT_STATES } from '#components/character_count/character_count.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/CharacterCount/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={CHARACTER_COUNT_STATES}
			render={(props) => (
				<div style={{ width: '12rem' }}>
					<CharacterCount {...props} />
				</div>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, CHARACTER_COUNT_STATES),
};
