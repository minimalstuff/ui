import type { Meta, StoryObj } from '@storybook/react-vite';

import { AppBar } from '#components/app_bar/app_bar';
import { APP_BAR_STATES } from '#components/app_bar/app_bar.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/AppBar/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={APP_BAR_STATES}
			render={({ hasStart, hasTitle, hasEnd, ...props }) => (
				<article className="w-96">
					<AppBar
						{...props}
						start={hasStart ? 'Back' : undefined}
						title={hasTitle ? 'Page title' : undefined}
						end={hasEnd ? 'Menu' : undefined}
					/>
				</article>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, APP_BAR_STATES),
};
