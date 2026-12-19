import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor } from 'storybook/test';

import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { DRAWER_STATES } from '#components/drawer/drawer.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { HoldExitStyle } from '#storybook/states/hold_exit_style';
import { StatesGallery } from '#storybook/states/states_gallery';

const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;
const CLOSED_DIALOG_SELECTOR = '[aria-modal="true"][data-state="closed"]';
const DRAWER_PANEL_SELECTOR = '[aria-modal=true][data-state=closed]';
const CLOSING_CONDITIONS = [
	{ motion: 'reduce' },
	{ motion: 'no-preference' },
] as const;

type DrawerStateProps = (typeof DRAWER_STATES.states)[number]['props'];

function ignoreClose(): void {}

function ignoreWidthChange(): void {}

function OpenedDrawer({ state }: Readonly<{ state: DrawerStateProps }>) {
	const {
		label,
		hasFooter = false,
		isDismissible = true,
		isResizable = false,
		...defaults
	} = state;

	return (
		<>
			<span className="text-xs">opens a drawer</span>
			<Drawer
				{...defaults}
				isOpen
				onClose={ignoreClose}
				onWidthChange={isResizable ? ignoreWidthChange : undefined}
				title={label}
				dismissible={isDismissible}
				footer={hasFooter ? <Button>Save</Button> : undefined}
			>
				<p>Content of the drawer.</p>
			</Drawer>
		</>
	);
}

const meta = {
	title: 'Components/Drawer/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={DRAWER_STATES}
			render={(state) => <OpenedDrawer state={state} />}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, DRAWER_STATES);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
					DRAWER_STATES.states.length
				),
			{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
		);
	},
};

function DismissibleDrawer({ side }: Readonly<{ side: 'left' | 'right' }>) {
	const [isOpen, setIsOpen] = useState(true);

	return (
		<Drawer
			isOpen={isOpen}
			onClose={() => setIsOpen(false)}
			title="Drawer"
			side={side}
		>
			<p>Content of the drawer.</p>
		</Drawer>
	);
}

async function closeDrawerAndHold(): Promise<void> {
	await waitFor(
		() => expect(document.querySelector(OPEN_DIALOGS_SELECTOR)).not.toBeNull(),
		{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
	);
	await userEvent.keyboard('{Escape}');
	await waitFor(() =>
		expect(document.querySelector(CLOSED_DIALOG_SELECTOR)).not.toBeNull()
	);
}

export const ClosingLeft: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: CLOSING_CONDITIONS } },
	render: () => (
		<>
			<HoldExitStyle selector={DRAWER_PANEL_SELECTOR} />
			<DismissibleDrawer side="left" />
		</>
	),
	play: closeDrawerAndHold,
};

export const ClosingRight: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: CLOSING_CONDITIONS } },
	render: () => (
		<>
			<HoldExitStyle selector={DRAWER_PANEL_SELECTOR} />
			<DismissibleDrawer side="right" />
		</>
	),
	play: closeDrawerAndHold,
};
