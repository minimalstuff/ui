import '@testing-library/jest-dom/vitest';

import {
	act,
	fireEvent,
	render,
	renderHook,
	screen,
	within,
} from '@testing-library/react';
import { useEffect } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import {
	installExitTransition,
	TEST_EXIT_SETTLE_MS,
} from '#components/shared/exit_test_style';
import { ToastProvider } from '#components/toast/toast_provider';
import { type ToastApi } from '#components/toast/toast_types';
import { useToast } from '#components/toast/use_toast';
import { TOAST_ANNOUNCE_DELAY_MS } from '#components/toast/use_toast_announcer';

function renderToasts() {
	let toastApi: ToastApi | null = null;
	function Capture() {
		const api = useToast();
		useEffect(() => {
			toastApi = api;
		}, [api]);
		return null;
	}
	const view = render(
		<ToastProvider>
			<Capture />
		</ToastProvider>
	);
	const getApi = (): ToastApi => {
		if (!toastApi) throw new Error('expected the toast api to be captured');
		return toastApi;
	};
	return { getApi, ...view };
}

function stack() {
	return within(screen.getByRole('region', { name: 'Notifications' }));
}

function advance(milliseconds: number): void {
	act(() => {
		vi.advanceTimersByTime(milliseconds);
	});
}

function advanceThroughExit(milliseconds: number): void {
	advance(milliseconds);
	advance(TEST_EXIT_SETTLE_MS);
}

beforeEach(() => {
	vi.useFakeTimers();
});

afterEach(() => {
	vi.useRealTimers();
});

describe('ToastProvider', () => {
	test('should show a toast and remove it once dismissed', () => {
		const { getApi } = renderToasts();
		let id = '';
		act(() => {
			id = getApi().show({ message: 'Saved' });
		});
		expect(stack().getByText('Saved')).toBeInTheDocument();

		act(() => getApi().dismiss(id));
		advance(TEST_EXIT_SETTLE_MS);

		expect(stack().queryByText('Saved')).not.toBeInTheDocument();
	});

	test('should dismiss itself after the default duration', () => {
		const { getApi } = renderToasts();
		act(() => {
			getApi().show({ message: 'Saved' });
		});

		advance(3999);
		expect(stack().getByText('Saved')).toBeInTheDocument();

		advanceThroughExit(1);
		expect(stack().queryByText('Saved')).not.toBeInTheDocument();
	});

	test('should keep an error longer than an info toast', () => {
		const { getApi } = renderToasts();
		act(() => {
			getApi().show({ message: 'Failed', tone: 'error' });
		});

		advance(4000 + TEST_EXIT_SETTLE_MS);
		expect(stack().getByText('Failed')).toBeInTheDocument();

		advanceThroughExit(2000);
		expect(stack().queryByText('Failed')).not.toBeInTheDocument();
	});

	test.each([0, Infinity])(
		'should keep a toast until dismissed when the duration is %s',
		(duration) => {
			const { getApi } = renderToasts();
			act(() => {
				getApi().show({ message: 'Sticky', duration });
			});

			advance(60_000);

			expect(stack().getByText('Sticky')).toBeInTheDocument();
		}
	);

	test('should pause the timer while the toast is hovered', () => {
		const { getApi } = renderToasts();
		act(() => {
			getApi().show({ message: 'Saved', duration: 1000 });
		});
		const toast = stack().getByText('Saved');

		advance(600);
		fireEvent.pointerEnter(toast, { pointerType: 'mouse' });
		advance(5000);
		expect(stack().getByText('Saved')).toBeInTheDocument();

		fireEvent.pointerLeave(toast, { pointerType: 'mouse' });
		advance(399);
		expect(stack().getByText('Saved')).toBeInTheDocument();
		advanceThroughExit(1);
		expect(stack().queryByText('Saved')).not.toBeInTheDocument();
	});

	test('should pause the timer while focus is inside the toast', () => {
		const { getApi } = renderToasts();
		act(() => {
			getApi().show({ message: 'Saved', duration: 1000 });
		});
		const closeButton = screen.getByRole('button', {
			name: 'Close notification',
		});

		act(() => closeButton.focus());
		advance(5000);
		expect(stack().getByText('Saved')).toBeInTheDocument();

		act(() => closeButton.blur());
		advanceThroughExit(1000);
		expect(stack().queryByText('Saved')).not.toBeInTheDocument();
	});

	test('should dismiss the oldest toasts beyond five', () => {
		const { getApi } = renderToasts();
		act(() => {
			for (const message of ['One', 'Two', 'Three', 'Four', 'Five', 'Six']) {
				getApi().show({ message, duration: 0 });
			}
		});
		advance(TEST_EXIT_SETTLE_MS);

		expect(stack().queryByText('One')).not.toBeInTheDocument();
		expect(stack().getByText('Two')).toBeInTheDocument();
		expect(stack().getByText('Six')).toBeInTheDocument();
	});

	test('should run the action and dismiss the toast when it is clicked', () => {
		const { getApi } = renderToasts();
		const onClick = vi.fn<() => void>();
		act(() => {
			getApi().show({
				message: 'Removed',
				duration: 0,
				action: { label: 'Undo', onClick },
			});
		});

		fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
		advance(TEST_EXIT_SETTLE_MS);

		expect(onClick).toHaveBeenCalledTimes(1);
		expect(stack().queryByText('Removed')).not.toBeInTheDocument();
	});

	test('should dismiss the toast from its close button', () => {
		const { getApi } = renderToasts();
		act(() => {
			getApi().show({ message: 'Saved', duration: 0 });
		});

		fireEvent.click(screen.getByRole('button', { name: 'Close notification' }));
		advance(TEST_EXIT_SETTLE_MS);

		expect(stack().queryByText('Saved')).not.toBeInTheDocument();
	});

	test('should announce an error through an alert and the others through a status', () => {
		const { getApi } = renderToasts();
		act(() => {
			getApi().show({ message: 'Failed', tone: 'error', duration: 0 });
			getApi().show({ message: 'Saved', tone: 'success', duration: 0 });
		});
		advance(TOAST_ANNOUNCE_DELAY_MS);

		expect(screen.getByRole('alert')).toHaveTextContent('Failed');
		expect(screen.getByRole('alert')).not.toHaveTextContent('Saved');
		expect(screen.getByRole('status')).toHaveTextContent('Saved');
	});

	test('should render empty live regions outside the labelled region before any toast', () => {
		renderToasts();
		const region = screen.getByRole('region', { name: 'Notifications' });

		expect(region).toBeInTheDocument();
		expect(screen.getByRole('status')).toBeEmptyDOMElement();
		expect(screen.getByRole('alert')).toBeEmptyDOMElement();
		expect(region).not.toContainElement(screen.getByRole('status'));
		expect(region).not.toContainElement(screen.getByRole('alert'));
	});

	test('should not move focus when a toast appears', () => {
		const { getApi } = renderToasts();
		const before = document.activeElement;
		act(() => {
			getApi().show({ message: 'Saved' });
		});

		expect(document.activeElement).toBe(before);
	});

	test('should have no accessibility violations', async () => {
		vi.useRealTimers();
		const { getApi } = renderToasts();
		act(() => {
			getApi().show({
				message: 'Saved',
				duration: 0,
				action: { label: 'Undo', onClick: () => undefined },
			});
			getApi().show({ message: 'Failed', tone: 'error', duration: 0 });
		});

		expect(await axe(document.body)).toHaveNoViolations();
	});
});

describe('useToast', () => {
	test('should not throw outside a ToastProvider', () => {
		function Orphan() {
			useToast();
			return null;
		}

		expect(() => render(<Orphan />)).not.toThrow();
	});

	test('should return the same api on every render', () => {
		const first = renderHook(() => useToast());
		const second = renderHook(() => useToast());

		expect(second.result.current).toBe(first.result.current);
	});
});

beforeEach(() => installExitTransition());
