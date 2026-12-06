import type { Meta, StoryObj } from '@storybook/react-vite';

import { NavRail } from '#components/nav_rail/nav_rail';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { NAV_RAIL_LINK_STATES } from '#components/nav_rail/nav_rail_link.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/NavRailLink/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={NAV_RAIL_LINK_STATES}
			render={({ isCurrent, ...props }) => (
				<NavRail
					unstyled
					aria-label={`Link ${isCurrent ? 'current' : 'idle'} ${props.radius ?? 'default'} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					<NavRailLink
						{...props}
						href="#"
						icon="ms-icon-info"
						aria-current={isCurrent ? 'page' : undefined}
					>
						Home
					</NavRailLink>
				</NavRail>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, NAV_RAIL_LINK_STATES),
};
