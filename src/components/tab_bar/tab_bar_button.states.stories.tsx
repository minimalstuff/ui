import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '#components/badge/badge';
import { TabBar } from '#components/tab_bar/tab_bar';
import { TabBarButton } from '#components/tab_bar/tab_bar_button';
import { TAB_BAR_BUTTON_STATES } from '#components/tab_bar/tab_bar_button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/TabBarButton/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={TAB_BAR_BUTTON_STATES}
			render={({ isExpanded = false, count, ...props }) => (
				<TabBar
					unstyled
					aria-label={`Button ${isExpanded ? 'expanded' : 'idle'} ${count ?? 'no count'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					<TabBarButton
						{...props}
						icon="ms-icon-info"
						aria-expanded={isExpanded}
						badge={
							count === undefined ? undefined : (
								<Badge shape="count" size="xs" color="warning" variant="solid">
									{count}
								</Badge>
							)
						}
					>
						More
					</TabBarButton>
				</TabBar>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, TAB_BAR_BUTTON_STATES),
};
