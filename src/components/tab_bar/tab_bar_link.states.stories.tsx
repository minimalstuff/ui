import type { Meta, StoryObj } from '@storybook/react-vite';

import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { TAB_BAR_LINK_STATES } from '#components/tab_bar/tab_bar_link.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/TabBarLink/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={TAB_BAR_LINK_STATES}
			render={({ isCurrent, ...props }) => (
				<TabBar
					unstyled
					aria-label={`Link ${isCurrent ? 'current' : 'idle'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					<TabBarLink
						{...props}
						href="#"
						icon="ms-icon-info"
						aria-current={isCurrent ? 'page' : undefined}
					>
						Home
					</TabBarLink>
				</TabBar>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, TAB_BAR_LINK_STATES),
};
