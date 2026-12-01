import type { Meta, StoryObj } from '@storybook/react-vite';
import clsx from 'clsx';
import { expect, waitFor } from 'storybook/test';

import { ContextMenu } from '#components/context_menu/context_menu';
import { CONTEXT_MENU_STATES } from '#components/context_menu/context_menu.states';
import { MenuGroup } from '#components/menu_group/menu_group';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { waitForOverlayOpen } from '#storybook/play_helpers';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const AREA_SELECTOR = '[data-ms-slot="context-menu"]';
const MENU_PANEL_SELECTOR = '[role="menu"][data-state]';
const AREA_SIZE_CLASS_NAME = 'h-40 w-56 border border-dashed p-2 text-sm';
const AREA_OFFSET = 8;

const ignoreClick = (): void => {};

const meta = {
	title: 'Components/ContextMenu/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function openContextMenu(area: HTMLElement): void {
	const { left, top } = area.getBoundingClientRect();
	area.dispatchEvent(
		new MouseEvent('contextmenu', {
			bubbles: true,
			cancelable: true,
			clientX: left + AREA_OFFSET,
			clientY: top + AREA_OFFSET,
		})
	);
}

async function openEveryContextMenu(canvasElement: Element): Promise<void> {
	const areas = Array.from(
		canvasElement.querySelectorAll<HTMLElement>(AREA_SELECTOR)
	);
	areas.forEach(openContextMenu);
	await waitFor(
		async () => {
			const panels =
				canvasElement.ownerDocument.querySelectorAll<HTMLElement>(
					MENU_PANEL_SELECTOR
				);
			await expect(panels).toHaveLength(areas.length);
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
			manifest={CONTEXT_MENU_STATES}
			render={({ className, ...props }) => (
				<ContextMenu
					{...props}
					className={clsx(AREA_SIZE_CLASS_NAME, className)}
					aria-label="Area actions"
					items={
						<>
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
						</>
					}
				>
					Right-click this area
				</ContextMenu>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await openEveryContextMenu(canvasElement);
		await expectStatesRendered(canvasElement, CONTEXT_MENU_STATES);
	},
};
