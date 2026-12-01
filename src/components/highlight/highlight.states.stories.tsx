import type { Meta, StoryObj } from '@storybook/react-vite';

import { Highlight } from '#components/highlight/highlight';
import { HIGHLIGHT_STATES } from '#components/highlight/highlight.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const MATCH_RANGES = [4, 9, 16, 21];

const meta = {
	title: 'Components/Highlight/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={HIGHLIGHT_STATES}
			render={(props) => (
				<p>
					<Highlight
						{...props}
						text="The quick brown fox jumps"
						ranges={MATCH_RANGES}
					/>
				</p>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, HIGHLIGHT_STATES),
};
