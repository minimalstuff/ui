import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { commands } from 'vitest/browser';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { InDrawerExample } from '#components/menu/examples/in_drawer.example';
import { InModalExample } from '#components/menu/examples/in_modal.example';
import {
	TALL_MENU_ITEM_COUNT,
	TallContentExample,
} from '#components/menu/examples/tall_content.example';
import { UnstyledExample } from '#components/menu/examples/unstyled.example';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import {
	expectDialogCreatesNoContainingBlock,
	expectFocusOn,
	expectMenuReachableInDialog,
	expectWithinViewport,
	getPortalScope,
	openMenu,
	pressKeysAndExpectFocusInDialog,
	waitForDialogOpen,
	waitForMenuReady,
	waitForRemoval,
} from '#testing/play_helpers.ts';
import { withMotionEnabled, withTokens } from '#testing/play_tokens.ts';
import { HoldExitStyle } from '#testing/states/hold_exit_style.tsx';

const TAB = '{Tab}';
const SHIFT_TAB = '{Shift>}{Tab}{/Shift}';
const CLOSED_MENU_SELECTOR = '[role=menu][data-state=closed]';
const SLOW_FADE_DURATION = '2s';
const NEUTRAL_SCALES = ['none', '1'];

const ignoreClick = (): void => undefined;

function DefaultMenu() {
	return (
		<Menu
			trigger={
				<IconButton icon="i-mdi-dots-vertical" aria-label="Options" size="sm" />
			}
		>
			<MenuItem icon="i-mdi-arrow-up" onClick={ignoreClick}>
				Move up
			</MenuItem>
			<MenuItem icon="i-mdi-arrow-down" onClick={ignoreClick}>
				Move down
			</MenuItem>
			<MenuSeparator />
			<MenuItem icon="i-mdi-delete" danger onClick={ignoreClick}>
				Delete
			</MenuItem>
		</Menu>
	);
}

function CountingMenu() {
	const [runCount, setRunCount] = useState(0);

	return (
		<>
			<Menu trigger={<Button>Options</Button>}>
				<MenuItem onClick={() => setRunCount((count) => count + 1)}>
					Run
				</MenuItem>
			</Menu>
			<output aria-label="Run count">{runCount}</output>
		</>
	);
}

async function expectMenuInDialogSurvivesTab(
	body: ReturnType<typeof getPortalScope>,
	dialog: HTMLElement
): Promise<void> {
	await waitForDialogOpen(dialog);

	const openOptionsMenu = () =>
		openMenu(
			within(dialog).getByRole('button', { name: 'Options' }),
			'Options'
		);

	await expectMenuReachableInDialog(await openOptionsMenu(), dialog);

	const expectKeysCloseMenuAndKeepFocus = async (keys: string) => {
		await pressKeysAndExpectFocusInDialog(dialog, keys);
		await waitForRemoval(() => body.queryByRole('menu'));
	};

	await expectKeysCloseMenuAndKeepFocus(TAB);
	await openOptionsMenu();
	await expectKeysCloseMenuAndKeepFocus(SHIFT_TAB);
}

describe('Menu', () => {
	it('should open on ArrowDown, type ahead, close on Escape and reopen on the last item with ArrowUp', async () => {
		const { container } = render(<DefaultMenu />);
		const body = getPortalScope(container);
		const trigger = screen.getByRole('button', { name: 'Options' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		await userEvent.keyboard('{ArrowDown}');
		const menu = await body.findByRole('menu', { name: 'Options' });
		await waitForMenuReady(menu);
		const firstItemStyle = getComputedStyle(within(menu).getByText('Move up'));
		expect(firstItemStyle.outlineStyle).toBe('solid');
		expect(firstItemStyle.outlineWidth).toBe('2px');
		expect(firstItemStyle.outlineOffset).toBe('-2px');

		await userEvent.keyboard('d');
		await expectFocusOn(body.getByText('Delete'));

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('menu'));
		await waitFor(() => expectFocusOn(trigger));

		await userEvent.keyboard('{ArrowUp}');
		const reopenedMenu = await body.findByRole('menu', { name: 'Options' });
		await waitFor(() =>
			expectFocusOn(within(reopenedMenu).getByText('Delete'))
		);
	});

	it('should leave no scale on the closed menu when motion is reduced', async () => {
		render(<DefaultMenu />);
		const menu = await openMenu(
			screen.getByRole('button', { name: 'Options' }),
			'Options'
		);
		const scalesWhenClosed: string[] = [];
		const closedObserver = new MutationObserver(() => {
			if (menu.getAttribute('data-state') !== 'closed') return;
			scalesWhenClosed.push(getComputedStyle(menu).scale);
		});
		closedObserver.observe(menu, {
			attributes: true,
			attributeFilter: ['data-state'],
		});

		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(scalesWhenClosed).toHaveLength(1));
		closedObserver.disconnect();

		expect(NEUTRAL_SCALES).toContain(scalesWhenClosed[0]);
	});

	it('should make a fading menu unreachable by the pointer', async () => {
		await commands.emulateStoryMedia({
			reducedMotion: 'no-preference',
			forcedColors: 'none',
		});
		try {
			render(<CountingMenu />);
			const body = getPortalScope(document.body);

			await withTokens({ '--ms-duration-fast': SLOW_FADE_DURATION }, () =>
				withMotionEnabled(async () => {
					const menu = await openMenu(
						screen.getByRole('button', { name: 'Options' }),
						'Options'
					);
					const item = within(menu).getByRole('menuitem', { name: 'Run' });

					await userEvent.click(item);

					expect(menu).toHaveAttribute('inert');
					const { left, top, width, height } = item.getBoundingClientRect();
					const hit = document.elementFromPoint(
						left + width / 2,
						top + height / 2
					);
					expect(item.contains(hit)).toBe(false);
					expect(screen.getByLabelText('Run count')).toHaveTextContent('1');
					await waitForRemoval(() =>
						body.queryByRole('menu', { hidden: true })
					);
				})
			);
		} finally {
			await commands.emulateStoryMedia({
				reducedMotion: 'reduce',
				forcedColors: 'none',
			});
		}
	});

	it('should close the menu inside a modal on Tab and keep focus in the dialog', async () => {
		const { container } = render(
			<>
				<ModalProvider />
				<InModalExample />
			</>
		);
		const body = getPortalScope(container);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		const dialog = await body.findByRole('dialog', { name: 'Item actions' });

		await expectMenuInDialogSurvivesTab(body, dialog);
		expect(body.queryByRole('menu')).toBeNull();
	});

	it('should close the menu inside a drawer on Tab and keep focus in the dialog', async () => {
		const { container } = render(<InDrawerExample />);
		const body = getPortalScope(container);

		await userEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
		const dialog = await body.findByRole('dialog', { name: 'Item actions' });

		await expectDialogCreatesNoContainingBlock(dialog);
		await expectMenuInDialogSurvivesTab(body, dialog);
		expect(body.queryByRole('menu')).toBeNull();
	});

	it('should apply its own classes to the panel when it is unstyled', async () => {
		const { container } = render(<UnstyledExample />);
		const body = getPortalScope(container);

		await userEvent.click(screen.getByRole('button', { name: 'Options' }));

		const menu = await body.findByRole('menu', { name: 'Options' });
		expect(menu).toHaveClass('bg-indigo-950');
		expect(within(menu).getByRole('menuitem', { name: 'Edit' })).toBeVisible();
	});

	it('should keep a tall menu and its focused item within the viewport', async () => {
		render(<TallContentExample />);
		const menu = await openMenu(
			screen.getByRole('button', { name: 'Open' }),
			'Open'
		);
		await expectWithinViewport(menu);

		await userEvent.keyboard('{End}');
		const lastItem = within(menu).getByRole('menuitem', {
			name: `Action ${TALL_MENU_ITEM_COUNT}`,
		});
		await waitFor(() => expectFocusOn(lastItem));
		await waitFor(() => expectWithinViewport(lastItem));
		expect(lastItem).toHaveFocus();
	});

	it('should stay on screen while it closes when the exit is held', async () => {
		render(
			<>
				<HoldExitStyle selector={CLOSED_MENU_SELECTOR} />
				<DefaultMenu />
			</>
		);
		await openMenu(screen.getByRole('button', { name: 'Options' }), 'Options');

		await userEvent.keyboard('{Escape}');

		await waitFor(() =>
			expect(document.querySelector(CLOSED_MENU_SELECTOR)).not.toBeNull()
		);
	});
});
