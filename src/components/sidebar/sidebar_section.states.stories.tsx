import type { Meta, StoryObj } from '@storybook/react-vite';

import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarSection } from '#components/sidebar/sidebar_section';
import { SIDEBAR_SECTION_STATES } from '#components/sidebar/sidebar_section.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { SidebarEntryFrame } from '#storybook/states/sidebar_entry_frame';
import { StatesGallery } from '#storybook/states/states_gallery';

const meta = {
	title: 'Components/SidebarSection/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SIDEBAR_SECTION_STATES}
			render={({ mode = 'expanded', ...props }) => (
				<SidebarEntryFrame
					mode={mode}
					label={`Section ${mode} ${props.unstyled ? 'unstyled' : 'styled'}`}
				>
					<SidebarSection {...props} title="Projects">
						<SidebarLink href="#" icon="ms-icon-info">
							Inbox
						</SidebarLink>
					</SidebarSection>
				</SidebarEntryFrame>
			)}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SIDEBAR_SECTION_STATES),
};
