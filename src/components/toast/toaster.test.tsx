import '@testing-library/jest-dom/vitest';

import {
	act,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from '@testing-library/react';
import { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { Modal } from '#components/modal/modal';
import {
	installExitTransition,
	TEST_EXIT_SETTLE_MS,
} from '#components/shared/exit_test_style';
import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { TOAST_ANNOUNCE_DELAY_MS } from '#components/toast/use_toast_announcer';
import { useGlobalHotkeysStore } from '#stores/global_hotkeys_store/global_hotkeys_store';
import { useToastStore } from '#stores/toast_store/toast_store';

function getRegion() {
	return screen.getByRole('region', { name: 'Notifications' });
}

function getToastTexts(): string[] {
	return within(getRegion())
		.getAllByRole('listitem')
		.map(
			(item) => item.querySelector('[data-ms-toast-text]')?.textContent ?? ''
		);
}

function advance(milliseconds: number): void {
	act(() => {
		vi.advanceTimersByTime(milliseconds);
	});
}

function flushMicrotasks(): Promise<void> {
	return Promise.resolve();
}

afterEach(() => {
	vi.useRealTimers();
	vi.restoreAllMocks();
	useToastStore.getState().resetToasts();
});

describe('Toaster registry', () => {
	test('should render nothing and warn when another Toaster is already mounted', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
		render(
			<>
				<Toaster />
				<Toaster />
			</>
		);

		expect(screen.getAllByRole('region')).toHaveLength(1);
		expect(warn).toHaveBeenCalledTimes(1);
	});

	test('should let the next Toaster take over when the active one unmounts', () => {
		vi.spyOn(console, 'warn').mockImplementation(() => undefined);
		const first = render(<Toaster />);
		render(<Toaster />);

		first.unmount();

		expect(screen.getAllByRole('region')).toHaveLength(1);
	});

	test('should empty the store once the last Toaster unmounts', async () => {
		const view = render(<Toaster />);
		act(() => {
			toast('Saved');
		});

		view.unmount();
		await act(flushMicrotasks);

		expect(useToastStore.getState().entries).toEqual([]);
	});

	test('should keep the toasts when a StrictMode remount unmounts the Toaster briefly', async () => {
		toast('Saved');

		render(
			<StrictMode>
				<Toaster />
			</StrictMode>
		);
		await act(flushMicrotasks);

		expect(getToastTexts()).toEqual(['Saved']);
	});
});

describe('Toaster order', () => {
	test('should list toasts chronologically for a bottom position', () => {
		render(<Toaster position="bottom-left" />);
		act(() => {
			toast('First');
			toast('Second');
		});

		expect(getToastTexts()).toEqual(['First', 'Second']);
	});

	test('should list the newest toast first for a top position', () => {
		render(<Toaster position="top-center" />);
		act(() => {
			toast('First');
			toast('Second');
		});

		expect(getToastTexts()).toEqual(['Second', 'First']);
	});
});

describe('Toaster announcements', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	test('should mark both announcement regions with the toaster-announcer slot', () => {
		render(<Toaster />);
		advance(0);

		for (const role of ['status', 'alert']) {
			expect(screen.getByRole(role)).toHaveAttribute(
				'data-ms-slot',
				'toaster-announcer'
			);
		}
	});

	test('should announce info politely and errors assertively with the text only', () => {
		render(<Toaster />);
		act(() => {
			toast.success('Saved', {
				description: 'All good',
				action: { label: 'Undo', onClick: () => undefined },
			});
			toast.error('Failed');
		});
		advance(TOAST_ANNOUNCE_DELAY_MS);

		expect(screen.getByRole('status').textContent).toBe('Saved All good');
		expect(screen.getByRole('alert').textContent).toBe('Failed');
	});

	test('should announce warnings politely', () => {
		render(<Toaster />);
		act(() => {
			toast.warning('Disk almost full');
		});
		advance(TOAST_ANNOUNCE_DELAY_MS);

		expect(screen.getByRole('status').textContent).toBe('Disk almost full');
		expect(screen.getByRole('alert')).toBeEmptyDOMElement();
	});

	test('should keep the announcers outside the notifications region', () => {
		render(<Toaster />);

		expect(getRegion()).not.toContainElement(screen.getByRole('status'));
		expect(getRegion()).not.toContainElement(screen.getByRole('alert'));
	});

	test('should announce the same id again, even with identical text', () => {
		render(<Toaster />);
		act(() => {
			toast('Synced', { id: 'sync' });
		});
		advance(TOAST_ANNOUNCE_DELAY_MS);
		expect(screen.getByRole('status').textContent).toBe('Synced');

		act(() => {
			toast('Synced', { id: 'sync' });
		});
		expect(screen.getByRole('status')).toBeEmptyDOMElement();
		advance(TOAST_ANNOUNCE_DELAY_MS);

		expect(screen.getByRole('status').textContent).toBe('Synced');
	});

	test('should replace the previous announcement instead of reading the stack', () => {
		render(<Toaster />);
		act(() => {
			toast('First');
		});
		advance(TOAST_ANNOUNCE_DELAY_MS);
		act(() => {
			toast('Second');
		});
		advance(TOAST_ANNOUNCE_DELAY_MS);

		expect(screen.getByRole('status').textContent).toBe('Second');
	});
});

describe('Toaster announcements over a dialog', () => {
	test('should write into the open dialog slot and not into its own announcer', async () => {
		render(
			<>
				<Modal />
				<Toaster />
			</>
		);
		act(() => {
			void Modal.call({ title: 'Settings', children: 'Body' });
		});
		const dialog = await screen.findByRole('dialog');
		await waitFor(() => expect(dialog).toHaveAttribute('data-state', 'open'));

		act(() => {
			toast('Saved');
		});
		const slot = dialog.querySelector('[data-ms-toast-announcer="polite"]');
		await waitFor(() => expect(slot).toHaveTextContent('Saved'));

		const ownAnnouncer = Array.from(
			document.querySelectorAll('[role="status"]')
		).find((element) => !dialog.contains(element));
		expect(ownAnnouncer).toBeEmptyDOMElement();
	});

	test('should mark the announcement regions of an open dialog with the toaster-announcer slot', async () => {
		render(<Modal />);
		act(() => {
			void Modal.call({ title: 'Settings', children: 'Body' });
		});
		const dialog = await screen.findByRole('dialog');

		for (const role of ['status', 'alert']) {
			expect(within(dialog).getByRole(role)).toHaveAttribute(
				'data-ms-slot',
				'toaster-announcer'
			);
		}
	});
});

describe('Toaster focus on close', () => {
	function showTwoToasts(): [string, string] {
		let ids: [string, string] = ['', ''];
		act(() => {
			ids = [toast('First', { duration: 0 }), toast('Second', { duration: 0 })];
		});
		return ids;
	}

	function getToastButton(index: number): HTMLElement {
		const item = within(getRegion()).getAllByRole('listitem')[index];
		return within(item).getByRole('button', { name: 'Close notification' });
	}

	beforeEach(() => {
		vi.useFakeTimers();
	});

	test('should focus the next toast when the focused one starts closing', () => {
		render(<Toaster />);
		const [firstId] = showTwoToasts();
		act(() => getToastButton(0).focus());

		act(() => toast.dismiss(firstId));

		expect(document.activeElement).toBe(getToastButton(1));
	});

	test('should restore the element focused before the toaster when no toast follows', () => {
		render(
			<>
				<button>Outside</button>
				<Toaster />
			</>
		);
		const [, secondId] = showTwoToasts();
		const outside = screen.getByRole('button', { name: 'Outside' });
		act(() => outside.focus());
		act(() => getToastButton(1).focus());

		act(() => toast.dismiss(secondId));

		expect(document.activeElement).toBe(outside);
	});

	test('should focus the region when there is nowhere else to go', () => {
		render(<Toaster />);
		let id = '';
		act(() => {
			id = toast('Only', { duration: 0 });
		});
		act(() => getToastButton(0).focus());

		act(() => toast.dismiss(id));
		advance(TEST_EXIT_SETTLE_MS);

		expect(document.activeElement).toBe(getRegion());
	});

	test('should leave focus alone when the closing toast is not focused', () => {
		render(
			<>
				<button>Outside</button>
				<Toaster />
			</>
		);
		const [firstId] = showTwoToasts();
		const outside = screen.getByRole('button', { name: 'Outside' });
		act(() => outside.focus());

		act(() => toast.dismiss(firstId));

		expect(document.activeElement).toBe(outside);
	});
});

describe('Toaster timer bar', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	test('should pause the bar while the toast is hovered', () => {
		render(<Toaster />);
		act(() => {
			toast('Saved', { duration: 1000 });
		});
		const item = within(getRegion()).getByRole('listitem');
		const bar = item.querySelector('[data-ms-toast-timer-bar]');
		expect(bar).toHaveAttribute('data-running', 'true');

		fireEvent.pointerEnter(item, { pointerType: 'mouse' });

		expect(bar).toHaveAttribute('data-running', 'false');
		expect(bar).toHaveStyle({ animationPlayState: 'paused' });
	});

	test('should not pause the bar when a touch pointer enters the toast', () => {
		render(<Toaster />);
		act(() => {
			toast('Saved', { duration: 1000 });
		});
		const item = within(getRegion()).getByRole('listitem');
		const bar = item.querySelector('[data-ms-toast-timer-bar]');

		fireEvent.pointerEnter(item, { pointerType: 'touch' });

		expect(bar).toHaveAttribute('data-running', 'true');
	});

	test('should render no bar for a toast that stays until dismissed', () => {
		render(<Toaster />);
		act(() => {
			toast.error('Failed');
		});

		expect(
			getRegion().querySelector('[data-ms-toast-timer-bar]')
		).not.toBeInTheDocument();
	});
});

describe('Toaster loading icon', () => {
	function getIcons(): Element[] {
		return Array.from(
			getRegion().querySelectorAll('[data-ms-slot="toaster-icon"]')
		);
	}

	test('should draw the hidden spinner instead of the tone icon when loading', () => {
		render(<Toaster />);
		act(() => {
			toast.loading('Reconnecting');
		});

		const [animated, still] = getIcons();

		expect(getIcons()).toHaveLength(2);
		expect(animated).toHaveClass(
			'ms-icon-loading-dots',
			'ms-spinner-animated',
			'ms-text-info-ink'
		);
		expect(still).toHaveClass('ms-icon-loading', 'ms-spinner-static');
		expect(animated).toHaveAttribute('aria-hidden', 'true');
		expect(still).toHaveAttribute('aria-hidden', 'true');
	});

	test('should draw the tone icon once a success replaces the loading toast', () => {
		render(<Toaster />);
		act(() => {
			toast.loading('Reconnecting', { id: 'connection' });
		});

		act(() => {
			toast.success('Reconnected', { id: 'connection' });
		});

		expect(getIcons()).toHaveLength(1);
		expect(getIcons()[0]).toHaveClass('ms-icon-success');
	});

	test('should draw no icon for an unstyled loading toast', () => {
		render(<Toaster unstyled />);
		act(() => {
			toast.loading('Reconnecting');
		});

		expect(getIcons()).toEqual([]);
	});
});

describe('Toaster radius and unstyled', () => {
	function showEntry(overrides: { radius?: 'xl'; unstyled?: boolean }) {
		act(() => {
			useToastStore.getState().showToast({
				id: 'entry',
				message: 'Saved',
				tone: 'info',
				duration: 0,
				...overrides,
			});
		});
		return within(getRegion()).getByRole('listitem');
	}

	test('should read the panel radius family and the styled look by default', () => {
		render(<Toaster />);

		const item = showEntry({});

		expect(item).toHaveClass('ms-rounded-panel', 'ms-shadow-floating');
	});

	test('should prefer the Toaster radius over the default', () => {
		render(<Toaster radius="md" />);

		expect(showEntry({})).toHaveClass('ms-rounded-md');
	});

	test('should prefer the entry radius over the Toaster radius', () => {
		render(<Toaster radius="md" />);

		expect(showEntry({ radius: 'xl' })).toHaveClass('ms-rounded-xl');
	});

	test('should strip the styling when the Toaster is unstyled', () => {
		render(<Toaster unstyled />);

		const item = showEntry({});

		expect(item).not.toHaveClass('ms-shadow-floating');
		expect(
			within(item).getByRole('button', { name: 'Close notification' })
		).toBeInTheDocument();
	});

	test('should prefer the entry unstyled flag over the Toaster', () => {
		render(<Toaster unstyled />);

		expect(showEntry({ unstyled: false })).toHaveClass('ms-shadow-floating');
	});
});

describe('Toaster keyboard', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		useGlobalHotkeysStore.setState({ globalHotkeysEnabled: true });
	});

	function renderWithOutsideButton() {
		render(
			<>
				<button>Outside</button>
				<Toaster />
			</>
		);
		const outside = screen.getByRole('button', { name: 'Outside' });
		act(() => outside.focus());
		return outside;
	}

	function showPersistentToast(): string {
		let id = '';
		act(() => {
			id = toast('Saved', { duration: 0 });
		});
		return id;
	}

	test('should dismiss the toast and stop the event when Escape is pressed on it', () => {
		render(<Toaster />);
		showPersistentToast();
		const documentListener = vi.fn<(event: KeyboardEvent) => void>();
		document.addEventListener('keydown', documentListener);
		const item = within(getRegion()).getByRole('listitem');

		fireEvent.keyDown(item, { key: 'Escape' });
		document.removeEventListener('keydown', documentListener);

		expect(useToastStore.getState().entries[0]?.isClosing).toBe(true);
		expect(documentListener).not.toHaveBeenCalled();
	});

	test('should ignore Escape on a closing toast', () => {
		render(<Toaster />);
		const id = showPersistentToast();
		const item = within(getRegion()).getByRole('listitem');
		act(() => toast.dismiss(id));
		const documentListener = vi.fn<(event: KeyboardEvent) => void>();
		document.addEventListener('keydown', documentListener);

		fireEvent.keyDown(item, { key: 'Escape' });
		document.removeEventListener('keydown', documentListener);

		expect(documentListener).toHaveBeenCalledTimes(1);
	});

	test('should focus the region when F8 is pressed', () => {
		renderWithOutsideButton();
		showPersistentToast();

		fireEvent.keyDown(document, { key: 'F8' });

		expect(document.activeElement).toBe(getRegion());
	});

	test('should restore the previous focus when F8 is pressed again', () => {
		const outside = renderWithOutsideButton();
		showPersistentToast();
		fireEvent.keyDown(document, { key: 'F8' });

		fireEvent.keyDown(document, { key: 'F8' });

		expect(document.activeElement).toBe(outside);
	});

	test.each([
		['a modifier is held', { key: 'F8', shiftKey: true }],
		['Ctrl is held', { key: 'F8', ctrlKey: true }],
	])('should ignore F8 when %s', (_label, eventInit) => {
		const outside = renderWithOutsideButton();
		showPersistentToast();

		fireEvent.keyDown(document, eventInit);

		expect(document.activeElement).toBe(outside);
	});

	test('should ignore F8 when another handler already prevented it', () => {
		const outside = renderWithOutsideButton();
		showPersistentToast();
		const prevent = (event: KeyboardEvent) => event.preventDefault();
		document.addEventListener('keydown', prevent, { capture: true });

		fireEvent.keyDown(document, { key: 'F8' });
		document.removeEventListener('keydown', prevent, { capture: true });

		expect(document.activeElement).toBe(outside);
	});

	test('should ignore F8 when there is no toast', () => {
		const outside = renderWithOutsideButton();

		fireEvent.keyDown(document, { key: 'F8' });

		expect(document.activeElement).toBe(outside);
	});

	test('should ignore F8 when global hotkeys are disabled', () => {
		const outside = renderWithOutsideButton();
		showPersistentToast();
		useGlobalHotkeysStore.setState({ globalHotkeysEnabled: false });

		fireEvent.keyDown(document, { key: 'F8' });

		expect(document.activeElement).toBe(outside);
	});

	test('should advertise the shortcut on the region without renaming it', () => {
		render(<Toaster />);

		expect(getRegion()).toHaveAttribute('aria-keyshortcuts', 'F8');
	});
});

beforeEach(() => installExitTransition());
