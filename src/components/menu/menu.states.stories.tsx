import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';

import { IconButton } from '#components/icon_button/icon_button';
import { Menu } from '#components/menu/menu';
import { MENU_STATES } from '#components/menu/menu.states';
import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { waitForOverlayOpen } from '#storybook/play_helpers';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { HoldExitStyle } from '#storybook/states/hold_exit_style';
import { StatesGallery } from '#storybook/states/states_gallery';

const MENU_TRIGGER_SELECTOR = '[aria-haspopup="menu"]';
const MENU_PANEL_SELECTOR = '[role="menu"][data-state]';
const CLOSED_MENU_SELECTOR = '[role=menu][data-state=closed]';
const PANEL_SLOT_SIZE_CLASS_NAME = 'min-h-56 min-w-56';

const ignoreClick = (): void => {};

const meta = {
	title: 'Components/Menu/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

async function openEveryMenu(canvasElement: Element): Promise<void> {
	const triggers = Array.from(
		canvasElement.querySelectorAll<HTMLElement>(MENU_TRIGGER_SELECTOR)
	);
	triggers.forEach((trigger) => trigger.click());
	await waitFor(
		async () => {
			const panels =
				canvasElement.ownerDocument.querySelectorAll<HTMLElement>(
					MENU_PANEL_SELECTOR
				);
			await expect(panels).toHaveLength(triggers.length);
		},
		{ timeout: 10_000 }
	);
	const panels = Array.from(
		canvasElement.ownerDocument.querySelectorAll<HTMLElement>(
			MENU_PANEL_SELECTOR
		)
	);
	await Promise.all(panels.map(waitForOverlayOpen));
}

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={MENU_STATES}
			render={(props) => (
				<div className={PANEL_SLOT_SIZE_CLASS_NAME}>
					<Menu
						{...props}
						trigger={
							<IconButton icon="i-mdi-dots-vertical" aria-label="Options" />
						}
					>
						<MenuGroup label="Edit">
							<MenuItem
								icon="i-mdi-pencil"
								trailing="Ctrl E"
								onClick={ignoreClick}
							>
								Rename
							</MenuItem>
							<MenuItem selected onClick={ignoreClick}>
								Pinned
							</MenuItem>
							<MenuItem disabled onClick={ignoreClick}>
								Archive
							</MenuItem>
						</MenuGroup>
						<MenuSeparator />
						<MenuItem href="#documentation">Documentation</MenuItem>
						<MenuItem danger icon="i-mdi-delete" onClick={ignoreClick}>
							Delete
						</MenuItem>
					</Menu>
				</div>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await openEveryMenu(canvasElement);
		await expectStatesRendered(canvasElement, MENU_STATES);
	},
};

export const Closing: Story = {
	render: () => (
		<>
			<HoldExitStyle selector={CLOSED_MENU_SELECTOR} />
			<Menu
				trigger={<IconButton icon="i-mdi-dots-vertical" aria-label="Options" />}
			>
				<MenuItem onClick={ignoreClick}>Rename</MenuItem>
			</Menu>
		</>
	),
	play: async ({ canvasElement }) => {
		await openEveryMenu(canvasElement);
		await userEvent.keyboard('{Escape}');
		await waitFor(() =>
			expect(
				canvasElement.ownerDocument.querySelector(CLOSED_MENU_SELECTOR)
			).not.toBeNull()
		);
	},
};
