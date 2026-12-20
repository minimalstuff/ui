import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SIDEBAR_LINK_STATES } from '#components/sidebar/sidebar_link.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { SidebarEntryFrame } from '#storybook/states/sidebar_entry_frame';
import { StatesGallery } from '#storybook/states/states_gallery';

type SidebarLinkStateProps =
	(typeof SIDEBAR_LINK_STATES.states)[number]['props'];

function LinkState({ state }: Readonly<{ state: SidebarLinkStateProps }>) {
	const {
		mode = 'expanded',
		isActive = false,
		count,
		hasActions = false,
		hasIcon = true,
		...props
	} = state;
	const name = [
		mode,
		isActive,
		count,
		hasActions,
		hasIcon,
		props.radius,
		props.unstyled,
	]
		.map(String)
		.join(' ');

	return (
		<SidebarEntryFrame mode={mode} label={`Link ${name}`}>
			<SidebarLink
				{...props}
				href="#"
				icon={hasIcon ? 'ms-icon-info' : undefined}
				aria-current={isActive ? 'page' : undefined}
				end={
					count === undefined ? undefined : (
						<Badge shape="count" size="xs" variant="solid">
							{count}
						</Badge>
					)
				}
				actions={
					hasActions ? (
						<IconButton
							size="xs"
							icon="ms-icon-info"
							aria-label="Inbox options"
						/>
					) : undefined
				}
			>
				Inbox
			</SidebarLink>
		</SidebarEntryFrame>
	);
}

const meta = {
	title: 'Components/SidebarLink/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SIDEBAR_LINK_STATES}
			render={(state) => <LinkState state={state} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SIDEBAR_LINK_STATES),
};
