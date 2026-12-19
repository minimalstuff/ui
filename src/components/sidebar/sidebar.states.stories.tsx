import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Sidebar } from '#components/sidebar/sidebar';
import { SIDEBAR_STATES } from '#components/sidebar/sidebar.states';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import type { SidebarSide } from '#components/sidebar/sidebar_side';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import { getPortalScope, waitForDialogOpen } from '#storybook/play_helpers';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { HoldExitStyle } from '#storybook/states/hold_exit_style';
import { StatesGallery } from '#storybook/states/states_gallery';

type SidebarStateProps = (typeof SIDEBAR_STATES.states)[number]['props'];

function ignoreOpenChange(): void {}

function ignoreWidthChange(): void {}

function ColumnState({ state }: Readonly<{ state: SidebarStateProps }>) {
	const {
		label,
		isOpen = true,
		hasHeaderAndFooter = false,
		isResizable = false,
		overlayBelow = 'never',
		...defaults
	} = state;

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={ignoreOpenChange}
			overlayBelow={overlayBelow}
		>
			<div className="flex h-48 w-96 gap-2">
				<Sidebar
					{...defaults}
					label={label}
					header={hasHeaderAndFooter ? 'Workspace' : undefined}
					footer={hasHeaderAndFooter ? 'Signed in' : undefined}
					onWidthChange={isResizable ? ignoreWidthChange : undefined}
				>
					<a href="#item">Item</a>
				</Sidebar>
				<span className="text-xs">{label}</span>
			</div>
		</SidebarProvider>
	);
}

const meta = {
	title: 'Components/Sidebar/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={SIDEBAR_STATES}
			render={(state) => <ColumnState state={state} />}
		/>
	),
	play: ({ canvasElement }) =>
		expectStatesRendered(canvasElement, SIDEBAR_STATES),
};

function OverlaySidebar({ side }: Readonly<{ side: SidebarSide }>) {
	return (
		<SidebarProvider isOpen onOpenChange={ignoreOpenChange} overlayBelow="xl">
			<SidebarToggle />
			<Sidebar
				label="Over the page"
				side={side}
				header="Workspace"
				footer="Signed in"
			>
				<a href="#item">Item</a>
			</Sidebar>
		</SidebarProvider>
	);
}

async function openOverlay(canvasElement: HTMLElement): Promise<void> {
	await userEvent.click(within(canvasElement).getByRole('button'));
	await waitForDialogOpen(
		await getPortalScope(canvasElement).findByRole('dialog')
	);
}

const COLLAPSING_COLUMN_SELECTOR = '[data-ms-slot=sidebar][data-state=closed]';

function CollapsingSidebar() {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			overlayBelow="never"
		>
			<HoldExitStyle selector={COLLAPSING_COLUMN_SELECTOR} />
			<SidebarToggle />
			<Sidebar label="Collapsing">
				<a href="#item">Item</a>
			</Sidebar>
		</SidebarProvider>
	);
}

/** The column held while it narrows, the only time it carries its transition. */
export const Collapsing: Story = {
	parameters: {
		styleCheck: {
			conditions: [{ motion: 'reduce' }, { motion: 'no-preference' }],
		},
	},
	render: () => <CollapsingSidebar />,
	play: async ({ canvasElement }) => {
		await userEvent.click(within(canvasElement).getByRole('button'));
		await expect(
			canvasElement.querySelector(COLLAPSING_COLUMN_SELECTOR)
		).toHaveClass('ms-sidebar-transition');
	},
};

export const OverlayLeft: Story = {
	parameters: { styleCheck: { conditions: [{ viewportWidth: 400 }] } },
	render: () => <OverlaySidebar side="left" />,
	play: ({ canvasElement }) => openOverlay(canvasElement),
};

export const OverlayRight: Story = {
	...OverlayLeft,
	render: () => <OverlaySidebar side="right" />,
};
