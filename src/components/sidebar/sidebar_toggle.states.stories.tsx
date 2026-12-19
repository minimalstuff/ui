import type { Meta, StoryObj } from '@storybook/react-vite';

import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { SIDEBAR_TOGGLE_STATES } from '#components/sidebar/sidebar_toggle.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

type ToggleStateProps = (typeof SIDEBAR_TOGGLE_STATES.states)[number]['props'];

function ignoreOpenChange(): void {}

function ToggleState({ state }: Readonly<{ state: ToggleStateProps }>) {
	const { label, isOpen = true, ...defaults } = state;

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={ignoreOpenChange}
			overlayBelow="never"
		>
			<SidebarToggle {...defaults} />
			<span className="text-xs">{label}</span>
			{/* The column the toggle points to with `aria-controls`. */}
			<Sidebar label={label} className="h-8">
				<span className="text-xs">column</span>
			</Sidebar>
		</SidebarProvider>
	);
}

const meta = {
	title: 'Components/SidebarToggle/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SIDEBAR_TOGGLE_STATES}
			render={(state) => <ToggleState state={state} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SIDEBAR_TOGGLE_STATES),
};
