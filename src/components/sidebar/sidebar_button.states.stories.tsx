import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '#components/badge/badge';
import { IconButton } from '#components/icon_button/icon_button';
import { SidebarButton } from '#components/sidebar/sidebar_button';
import { SIDEBAR_BUTTON_STATES } from '#components/sidebar/sidebar_button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { SidebarEntryFrame } from '#storybook/states/sidebar_entry_frame';
import { StatesGallery } from '#storybook/states/states_gallery';

type SidebarButtonStateProps =
	(typeof SIDEBAR_BUTTON_STATES.states)[number]['props'];

function ButtonState({ state }: Readonly<{ state: SidebarButtonStateProps }>) {
	const {
		mode = 'expanded',
		isActive = false,
		count,
		hasActions = false,
		...props
	} = state;
	const name = [mode, isActive, count, hasActions, props.radius, props.unstyled]
		.map(String)
		.join(' ');

	return (
		<SidebarEntryFrame mode={mode} label={`Button ${name}`}>
			<SidebarButton
				{...props}
				icon="ms-icon-info"
				aria-pressed={isActive}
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
							aria-label="Search options"
						/>
					) : undefined
				}
			>
				Search
			</SidebarButton>
		</SidebarEntryFrame>
	);
}

const meta = {
	title: 'Components/SidebarButton/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SIDEBAR_BUTTON_STATES}
			render={(state) => <ButtonState state={state} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SIDEBAR_BUTTON_STATES),
};
