import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import {
	BottomSheetTrigger,
	type BottomSheetTriggerProps,
} from '#components/bottom_sheet/bottom_sheet_trigger';
import { CenteredExample } from '#components/bottom_sheet/examples/centered.example';
import { FormWithComboboxExample } from '#components/bottom_sheet/examples/form_with_combobox.example';
import { WithoutHeaderExample } from '#components/bottom_sheet/examples/without_header.example';
import { withViewport } from '#testing/browser_environment.ts';
import {
	expectDialogCreatesNoContainingBlock,
	expectFocusOn,
	expectWithinViewport,
	waitForDialogOpen,
	waitForRemoval,
} from '#testing/play_helpers.ts';

const TABLET_VIEWPORT = { width: 768, height: 1024 };
const PHONE_VIEWPORT = { width: 320, height: 568 };
const TALL_SHEET_CLASS = '[--ms-sheet-height:76svh]';
const COMMENTS_TITLE = 'Comments';
const DRAG_STEP_COUNT = 5;
const DRAG_DISTANCE_PX = 400;
const DRAG_UP_DISTANCE_PX = 150;
const CENTERING_TOLERANCE_PX = 2;

async function openSheet(title = COMMENTS_TITLE): Promise<HTMLElement> {
	await userEvent.click(screen.getByRole('button', { name: 'Open sheet' }));
	const dialog = await within(document.body).findByRole('dialog', {
		name: title,
	});
	await waitForDialogOpen(dialog);
	return dialog;
}

function findHandle(dialog: HTMLElement): HTMLElement | null {
	return dialog.querySelector<HTMLElement>('[data-sheet-handle]');
}

function getHandle(dialog: HTMLElement): HTMLElement {
	const handle = findHandle(dialog);
	if (!handle) throw new Error('The sheet has no handle');
	return handle;
}

function dispatchTouch(
	target: Element,
	type: 'touchstart' | 'touchmove' | 'touchend',
	clientY: number
): void {
	const touch = new Touch({ identifier: 1, target, clientX: 100, clientY });
	target.dispatchEvent(
		new TouchEvent(type, {
			bubbles: true,
			cancelable: true,
			touches: type === 'touchend' ? [] : [touch],
			changedTouches: [touch],
		})
	);
}

async function dragHandleBy(
	handle: HTMLElement,
	distance: number
): Promise<void> {
	const { left, top, width, height } = handle.getBoundingClientRect();
	const clientX = left + width / 2;
	const startY = top + height / 2;
	const pointerSteps = Array.from({ length: DRAG_STEP_COUNT }, (_, index) => ({
		target: handle,
		coords: {
			clientX,
			clientY: startY + ((index + 1) * distance) / DRAG_STEP_COUNT,
		},
	}));

	await userEvent.pointer([
		{
			keys: '[MouseLeft>]',
			target: handle,
			coords: { clientX, clientY: startY },
		},
		...pointerSteps,
		{ keys: '[/MouseLeft]' },
	]);
}

function renderCommentsSheet(props: BottomSheetTriggerProps = {}) {
	return render(
		<BottomSheetTrigger
			height="fixed"
			panelClassName={TALL_SHEET_CLASS}
			{...props}
		/>
	);
}

describe('BottomSheet', () => {
	it('should open named by its title without a containing block and return focus to the trigger when Escape closes it', async () => {
		renderCommentsSheet();
		const body = within(document.body);
		const trigger = screen.getByRole('button', { name: 'Open sheet' });

		const dialog = await openSheet();
		await expectDialogCreatesNoContainingBlock(dialog);

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(body.queryByRole('dialog')).toBeNull();
		await expectFocusOn(trigger);
	});

	it('should show the exit full screen button and drop the handle when the full screen button is used', async () => {
		renderCommentsSheet({ expandable: true });
		const body = within(document.body);
		const dialog = await openSheet();

		await userEvent.click(body.getByRole('button', { name: 'Full screen' }));

		await body.findByRole('button', { name: 'Exit full screen' });
		expect(findHandle(dialog)).toBeNull();
	});

	it('should have no handle and no close button and ignore Escape when it is not dismissible', async () => {
		renderCommentsSheet({ isDismissible: false });
		const body = within(document.body);
		const dialog = await openSheet();

		expect(findHandle(dialog)).toBeNull();
		expect(body.queryByRole('button', { name: 'Close' })).toBeNull();
		await userEvent.keyboard('{Escape}');

		expect(body.getByRole('dialog', { name: COMMENTS_TITLE })).toBeVisible();
	});

	it('should open the combobox list inside the sheet and within the viewport', async () => {
		render(<FormWithComboboxExample />);
		const body = within(document.body);
		const dialog = await openSheet('Edit address');

		await expectFocusOn(body.getByRole('combobox', { name: 'Country' }));
		await userEvent.keyboard('{ArrowDown}');
		const listbox = await body.findByRole('listbox');

		expect(dialog.contains(listbox)).toBe(true);
		await expectWithinViewport(listbox);
	});

	it('should close when its handle is dragged down', async () => {
		renderCommentsSheet();
		const dialog = await openSheet();

		await dragHandleBy(getHandle(dialog), DRAG_DISTANCE_PX);

		await waitForRemoval(() => within(document.body).queryByRole('dialog'));
		expect(within(document.body).queryByRole('dialog')).toBeNull();
	});

	it('should expand and stay open when its handle is dragged up', async () => {
		renderCommentsSheet({ expandable: true });
		const body = within(document.body);
		const dialog = await openSheet();

		await dragHandleBy(getHandle(dialog), -DRAG_UP_DISTANCE_PX);

		await body.findByRole('button', { name: 'Exit full screen' });
		expect(body.getByRole('dialog', { name: COMMENTS_TITLE })).toBeVisible();
	});

	it('should close when its header is dragged down by touch', async () => {
		renderCommentsSheet();
		const dialog = await openSheet();
		const target = within(dialog).getByRole('heading', {
			name: COMMENTS_TITLE,
		});
		const startY = target.getBoundingClientRect().top;

		dispatchTouch(target, 'touchstart', startY);
		for (let step = 1; step <= DRAG_STEP_COUNT; step += 1) {
			dispatchTouch(
				target,
				'touchmove',
				startY + (step * DRAG_DISTANCE_PX) / DRAG_STEP_COUNT
			);
		}
		dispatchTouch(target, 'touchend', startY + DRAG_DISTANCE_PX);

		await waitForRemoval(() => within(document.body).queryByRole('dialog'));
		expect(within(document.body).queryByRole('dialog')).toBeNull();
	});

	it('should report handle when the handle is tapped and drag when it is dragged down and it has no header', async () => {
		render(<WithoutHeaderExample />);
		const body = within(document.body);
		const status = screen.getByRole('status');

		const tappedDialog = await openSheet('Media actions');
		expect(within(tappedDialog).queryByRole('heading')).toBeNull();
		await userEvent.click(
			within(tappedDialog).getByRole('button', { name: 'Close the actions' })
		);
		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(status).toHaveTextContent('Closed by: handle');

		const draggedDialog = await openSheet('Media actions');
		await dragHandleBy(getHandle(draggedDialog), DRAG_DISTANCE_PX);
		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(status).toHaveTextContent('Closed by: drag');
	});

	it('should sit in the middle of the viewport with rounded corners and no handle when the centered layout opens on a tablet', async () => {
		render(<CenteredExample />);

		await withViewport(TABLET_VIEWPORT, async () => {
			const dialog = await openSheet('Edit entry');

			expect(findHandle(dialog)).toBeNull();
			await waitFor(() => {
				const panel = dialog.getBoundingClientRect();
				expect(
					Math.abs(panel.left - (window.innerWidth - panel.right))
				).toBeLessThan(CENTERING_TOLERANCE_PX);
				expect(
					Math.abs(panel.top - (window.innerHeight - panel.bottom))
				).toBeLessThan(CENTERING_TOLERANCE_PX);
				expect(panel.width).toBeLessThan(window.innerWidth);
			});
			expect(getComputedStyle(dialog).borderBottomLeftRadius).not.toBe('0px');
		});
	});

	it('should stay a full width sheet with a handle and square bottom corners when the centered layout opens on a phone', async () => {
		render(<CenteredExample />);

		await withViewport(PHONE_VIEWPORT, async () => {
			const dialog = await openSheet('Edit entry');

			expect(findHandle(dialog)).not.toBeNull();
			await waitFor(() => {
				const panel = dialog.getBoundingClientRect();
				expect(panel.width).toBe(window.innerWidth);
				expect(Math.round(panel.bottom)).toBe(window.innerHeight);
			});
			expect(getComputedStyle(dialog).borderBottomLeftRadius).toBe('0px');
		});
	});
});
