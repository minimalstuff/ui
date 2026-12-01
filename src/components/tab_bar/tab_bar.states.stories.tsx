import type { Meta, StoryObj } from '@storybook/react-vite';

import { TabBar } from '#components/tab_bar/tab_bar';
import { TAB_BAR_STATES } from '#components/tab_bar/tab_bar.states';
import { TabBarLink } from '#components/tab_bar/tab_bar_link';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const LINKS = [
	{ label: 'Home', icon: 'ms-icon-info' },
	{ label: 'Search', icon: 'ms-icon-success' },
	{ label: 'Profile', icon: 'ms-icon-warning' },
] as const;

const meta = {
	title: 'Components/TabBar/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={TAB_BAR_STATES}
			render={({ currentIndex, ...props }) => (
				<TabBar
					{...props}
					aria-label={`Navigation ${currentIndex ?? 'none'} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					{LINKS.map(({ label, icon }, index) => (
						<TabBarLink
							key={label}
							href="#"
							icon={icon}
							aria-current={index === currentIndex ? 'page' : undefined}
						>
							{label}
						</TabBarLink>
					))}
				</TabBar>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, TAB_BAR_STATES),
};
