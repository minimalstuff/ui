import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '#components/badge/badge';
import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailButton } from '#components/nav_rail/nav_rail_button';
import { NAV_RAIL_BUTTON_STATES } from '#components/nav_rail/nav_rail_button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/NavRailButton/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={NAV_RAIL_BUTTON_STATES}
			render={({ isExpanded = false, count, ...props }) => (
				<NavRail
					unstyled
					aria-label={`Button ${isExpanded ? 'expanded' : 'idle'} ${count ?? 'no count'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					<NavRailButton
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
					</NavRailButton>
				</NavRail>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, NAV_RAIL_BUTTON_STATES),
};
