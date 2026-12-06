import type { Meta, StoryObj } from '@storybook/react-vite';

import { NavRail } from '#components/nav_rail/nav_rail';
import { NAV_RAIL_STATES } from '#components/nav_rail/nav_rail.states';
import { NavRailLink } from '#components/nav_rail/nav_rail_link';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const LINKS = [
	{ label: 'Home', icon: 'ms-icon-info' },
	{ label: 'Search', icon: 'ms-icon-success' },
	{ label: 'Profile', icon: 'ms-icon-warning' },
] as const;

const meta = {
	title: 'Components/NavRail/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={NAV_RAIL_STATES}
			render={({ currentIndex, hasHeaderAndFooter, ...props }) => (
				<NavRail
					{...props}
					aria-label={`Navigation ${currentIndex ?? 'none'} ${hasHeaderAndFooter ? 'full' : 'list'} ${props.unstyled ? 'unstyled' : 'styled'}`}
					header={hasHeaderAndFooter ? <span>Logo</span> : undefined}
					footer={
						hasHeaderAndFooter ? (
							<NavRailLink href="#" icon="ms-icon-info">
								Settings
							</NavRailLink>
						) : undefined
					}
				>
					{LINKS.map(({ label, icon }, index) => (
						<NavRailLink
							key={label}
							href="#"
							icon={icon}
							aria-current={index === currentIndex ? 'page' : undefined}
						>
							{label}
						</NavRailLink>
					))}
				</NavRail>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, NAV_RAIL_STATES),
};
