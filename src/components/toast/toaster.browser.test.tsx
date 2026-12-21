import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ModalProvider } from '#components/modal_provider/modal_provider';
import { ToasterDemo } from '#components/toast/examples/toaster_demo.example';
import { toast } from '#components/toast/toast';
import type { ToasterPosition } from '#components/toast/toaster';
import { useToastStore } from '#stores/toast_store/toast_store';
import { withViewport } from '#testing/browser_environment.ts';
import { waitForDialogOpen } from '#testing/play_helpers.ts';

const DESKTOP_VIEWPORT = { width: 1024, height: 768 };
const PHONE_VIEWPORT = { width: 390, height: 700 };
const SHORT_VIEWPORT = { width: 320, height: 256 };
const EDGE_OFFSET_PX = 16;
const EDGE_TOLERANCE_PX = 4;
const STACK_SIZE = 5;
const RAISED_OFFSET = '6rem';

function renderToaster(position?: ToasterPosition) {
	return render(
		<>
			<ModalProvider />
			<ToasterDemo position={position} />
		</>
	);
}

function getRegion(): HTMLElement {
	return within(document.body).getByRole('region', { name: 'Notifications' });
}

function getToasts(): HTMLElement[] {
	return within(getRegion()).queryAllByRole('listitem');
}

function getAnnouncer(role: 'status' | 'alert'): HTMLElement {
	const announcer = Array.from(
		document.querySelectorAll<HTMLElement>(`[role="${role}"]`)
	).find((element) => !element.closest('[aria-modal="true"]'));
	if (!announcer) throw new Error(`expected a ${role} announcer`);
	return announcer;
}

async function clickButton(name: string, times = 1): Promise<void> {
	for (let index = 0; index < times; index += 1) {
		await userEvent.click(screen.getByRole('button', { name }));
	}
}

function expectHitBy(element: HTMLElement): void {
	const { left, top, width, height } = element.getBoundingClientRect();
	const hit = document.elementFromPoint(left + width / 2, top + height / 2);
	expect(element.contains(hit)).toBe(true);
}

async function waitForToastCount(count: number): Promise<void> {
	await waitFor(() => expect(getToasts()).toHaveLength(count));
}

describe('Toaster', () => {
	it('should show a toast for each tone with its tone', async () => {
		renderToaster();

		await clickButton('Info');
		await clickButton('Success');
		await clickButton('Warning');
		await clickButton('Error');

		await waitForToastCount(4);
		expect(getToasts().map((item) => item.dataset.tone)).toEqual([
			'info',
			'success',
			'warning',
			'danger',
		]);
	});

	it('should keep a timer bar only on the toast that expires by itself', async () => {
		renderToaster();

		await clickButton('Info');
		await clickButton('Warning');
		await clickButton('Error');

		await waitForToastCount(3);
		const [info, warning, error] = getToasts();
		expect(info.querySelector('[data-ms-toast-timer-bar]')).not.toBeNull();
		expect(warning.querySelector('[data-ms-toast-timer-bar]')).toBeNull();
		expect(error.querySelector('[data-ms-toast-timer-bar]')).toBeNull();
	});

	it('should announce a toast again when it is shown a second time with the same id', async () => {
		renderToaster();
		await clickButton('Same id');
		await waitFor(() =>
			expect(getAnnouncer('status')).toHaveTextContent('Synced')
		);
		const status = getAnnouncer('status');
		const announcedContents: string[] = [];
		const announcerObserver = new MutationObserver(() => {
			announcedContents.push(status.textContent ?? '');
		});
		announcerObserver.observe(status, {
			childList: true,
			characterData: true,
			subtree: true,
		});

		await clickButton('Same id');

		await waitFor(() => expect(announcedContents).toEqual(['', 'Synced']));
		announcerObserver.disconnect();
		expect(getToasts()).toHaveLength(1);
	});

	it('should announce an error in the alert region and an info toast in the status region', async () => {
		renderToaster();

		await clickButton('Error');
		await waitFor(() =>
			expect(getAnnouncer('alert')).toHaveTextContent(
				'Could not update the list.'
			)
		);
		expect(getAnnouncer('status')).toBeEmptyDOMElement();

		await clickButton('Info');
		await waitFor(() =>
			expect(getAnnouncer('status').textContent).toBe('The list is up to date.')
		);
		expect(getRegion()).not.toContainElement(getAnnouncer('status'));
	});

	it('should evict the oldest toast of a full stack except the one that has focus', async () => {
		renderToaster();
		await clickButton('Add persistent', STACK_SIZE);
		await waitForToastCount(STACK_SIZE);
		within(getToasts()[0])
			.getByRole('button', { name: 'Close notification' })
			.focus();
		await waitFor(() =>
			expect(useToastStore.getState().entries[0]?.isPinned).toBe(true)
		);

		toast('Persistent 6', { duration: 0 });

		await waitFor(() => {
			const texts = getToasts().map((item) => item.textContent);
			expect(texts).toHaveLength(STACK_SIZE);
			expect(texts[0]).toContain('Persistent 1');
			expect(texts.join(' ')).not.toContain('Persistent 2');
			expect(texts.join(' ')).toContain('Persistent 6');
		});
	});

	it('should move focus to the next toast when the focused one closes', async () => {
		renderToaster();
		await clickButton('Add persistent', 2);
		await waitForToastCount(2);
		const [first, second] = getToasts();
		within(first).getByRole('button', { name: 'Close notification' }).focus();

		await userEvent.keyboard('{Enter}');

		await waitFor(() =>
			expect(second.contains(document.activeElement)).toBe(true)
		);
	});

	it('should keep the close button of a modal clickable under a toast shown from it', async () => {
		renderToaster();
		await clickButton('Open modal');
		const dialog = await within(document.body).findByRole('dialog', {
			name: 'Settings',
		});
		await waitForDialogOpen(dialog);

		await userEvent.click(
			within(dialog).getByRole('button', { name: 'Toast from the modal' })
		);

		await waitForToastCount(1);
		const closeButton = within(dialog).getByRole('button', { name: 'Close' });
		expectHitBy(closeButton);
		const slot = dialog.querySelector('[data-ms-toast-announcer="polite"]');
		await waitFor(() => expect(slot).toHaveTextContent('Saved from the modal'));
		expect(getAnnouncer('status')).toBeEmptyDOMElement();
		await userEvent.click(closeButton);
		await waitFor(() =>
			expect(within(document.body).queryByRole('dialog')).toBeNull()
		);
	});

	it('should keep the footer of a phone sheet clickable under a toast shown from it', async () => {
		renderToaster();

		await withViewport(PHONE_VIEWPORT, async () => {
			await clickButton('Open sheet');
			const dialog = await within(document.body).findByRole('dialog', {
				name: 'Sheet',
			});
			await userEvent.click(
				within(dialog).getByRole('button', { name: 'Toast from the sheet' })
			);

			await waitForToastCount(1);
			await waitFor(() =>
				expect(getRegion().getBoundingClientRect().top).toBeLessThan(
					PHONE_VIEWPORT.height / 2
				)
			);
			expectHitBy(
				within(dialog).getByRole('button', { name: 'Footer action' })
			);
		});
	});

	it('should keep every close button reachable in a short viewport', async () => {
		renderToaster();

		await withViewport(SHORT_VIEWPORT, async () => {
			await clickButton('Add persistent', STACK_SIZE);
			await waitForToastCount(STACK_SIZE);
			const oldestClose = within(getToasts()[0]).getByRole('button', {
				name: 'Close notification',
			});

			oldestClose.focus();

			await waitFor(() => {
				const rect = oldestClose.getBoundingClientRect();
				expect(rect.top).toBeGreaterThanOrEqual(0);
				expect(rect.bottom).toBeLessThanOrEqual(window.innerHeight);
				expectHitBy(oldestClose);
			});
		});
	});

	it('should keep the stack inside the viewport when the bottom offset is raised', async () => {
		renderToaster();

		await withViewport(SHORT_VIEWPORT, async () => {
			document.documentElement.style.setProperty(
				'--ms-toast-offset-bottom',
				RAISED_OFFSET
			);
			try {
				await clickButton('Add persistent', STACK_SIZE);
				await waitForToastCount(STACK_SIZE);

				const rect = getRegion().getBoundingClientRect();

				expect(rect.top).toBeGreaterThanOrEqual(0);
				expect(rect.bottom).toBeLessThanOrEqual(window.innerHeight);
			} finally {
				document.documentElement.style.removeProperty(
					'--ms-toast-offset-bottom'
				);
			}
		});
	});

	it('should jump to the toasts with F8 and close the focused toast with Escape back to the page', async () => {
		renderToaster();
		await clickButton('Add persistent');
		await waitForToastCount(1);
		const pageButton = screen.getByRole('button', { name: 'Info' });
		pageButton.focus();

		await userEvent.keyboard('{F8}');
		await waitFor(() => expect(document.activeElement).toBe(getRegion()));

		await userEvent.tab();
		expect(document.activeElement).toBe(
			within(getToasts()[0]).getByRole('button', {
				name: 'Close notification',
			})
		);

		await userEvent.keyboard('{Escape}');
		await waitForToastCount(0);
		expect(document.activeElement).toBe(pageButton);
	});

	it.each([
		{ position: 'top-left', isTop: true, horizontal: 'left' },
		{ position: 'top-center', isTop: true, horizontal: 'center' },
		{ position: 'top-right', isTop: true, horizontal: 'right' },
		{ position: 'bottom-left', isTop: false, horizontal: 'left' },
		{ position: 'bottom-center', isTop: false, horizontal: 'center' },
		{ position: 'bottom-right', isTop: false, horizontal: 'right' },
	] as const)(
		'should show the toast at the $position corner of the viewport',
		async ({ position, isTop, horizontal }) => {
			renderToaster(position);

			await withViewport(DESKTOP_VIEWPORT, async () => {
				await clickButton('Info');
				await waitForToastCount(1);

				await waitFor(() => {
					const rect = getToasts()[0].getBoundingClientRect();
					const verticalGap = isTop
						? rect.top
						: window.innerHeight - rect.bottom;
					expect(Math.abs(verticalGap - EDGE_OFFSET_PX)).toBeLessThan(
						EDGE_TOLERANCE_PX
					);
					const horizontalGap =
						horizontal === 'left' ? rect.left : window.innerWidth - rect.right;
					const centerGap = Math.abs(
						rect.left + rect.width / 2 - window.innerWidth / 2
					);
					expect(
						horizontal === 'center'
							? centerGap
							: Math.abs(horizontalGap - EDGE_OFFSET_PX)
					).toBeLessThan(EDGE_TOLERANCE_PX);
				});
			});
		}
	);
});
