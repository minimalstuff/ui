import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { installExitTransition } from '#components/shared/exit_test_style';
import {
	useEnterOnPositioned,
	useOverlayState,
} from '#components/shared/use_overlay_state';

function renderPanelHook() {
	const view = renderHook(() => useOverlayState());
	view.result.current.panelRef.current = document.body.appendChild(
		document.createElement('div')
	);
	return view;
}

beforeEach(() => installExitTransition());

afterEach(() => {
	document.body.replaceChildren();
});

describe('useOverlayState', () => {
	test('starts unmounted and hidden', () => {
		const { result } = renderHook(() => useOverlayState());
		expect(result.current.isMounted).toBe(false);
		expect(result.current.isVisible).toBe(false);
	});

	test('open(true) mounts and shows immediately when already positioned', () => {
		const { result } = renderHook(() => useOverlayState());

		act(() => {
			result.current.open(true);
		});

		expect(result.current.isMounted).toBe(true);
		expect(result.current.isVisible).toBe(true);
	});

	test('open(false) mounts but stays hidden until positioned', () => {
		const { result } = renderHook(() => useOverlayState());

		act(() => {
			result.current.open(false);
		});

		expect(result.current.isMounted).toBe(true);
		expect(result.current.isVisible).toBe(false);
	});

	test('close hides immediately but keeps mounted during the exit fade', () => {
		const { result } = renderPanelHook();

		act(() => {
			result.current.open(true);
		});
		act(() => {
			result.current.close();
		});

		expect(result.current.isVisible).toBe(false);
		expect(result.current.isMounted).toBe(true);
	});

	test('unmounts when the panel ends its own transition', () => {
		const { result } = renderPanelHook();

		act(() => {
			result.current.open(true);
		});
		act(() => {
			result.current.close();
		});
		act(() => {
			result.current.panelRef.current?.dispatchEvent(
				new Event('transitionend')
			);
		});

		expect(result.current.isMounted).toBe(false);
	});

	test('unmounts right after the task when there is no panel to wait for', async () => {
		const { result } = renderHook(() => useOverlayState());

		act(() => {
			result.current.open(true);
		});
		await act(async () => {
			result.current.close();
		});

		expect(result.current.isMounted).toBe(false);
	});

	test('reopening during the exit fade cancels the pending unmount', () => {
		const { result } = renderPanelHook();

		act(() => {
			result.current.open(true);
		});
		act(() => {
			result.current.close();
		});
		act(() => {
			result.current.open(true);
		});
		act(() => {
			result.current.panelRef.current?.dispatchEvent(
				new Event('transitionend')
			);
		});

		expect(result.current.isMounted).toBe(true);
		expect(result.current.isVisible).toBe(true);
	});
});

describe('useEnterOnPositioned', () => {
	test('does nothing when not mounted', async () => {
		const setIsVisible = vi.fn<() => void>();
		renderHook(() => useEnterOnPositioned(false, true, setIsVisible));

		await new Promise((resolve) => requestAnimationFrame(resolve));
		expect(setIsVisible).not.toHaveBeenCalled();
	});

	test('does nothing when mounted but not yet positioned', async () => {
		const setIsVisible = vi.fn<() => void>();
		renderHook(() => useEnterOnPositioned(true, false, setIsVisible));

		await new Promise((resolve) => requestAnimationFrame(resolve));
		expect(setIsVisible).not.toHaveBeenCalled();
	});

	test('shows once mounted and positioned', async () => {
		const setIsVisible = vi.fn<() => void>();
		renderHook(() => useEnterOnPositioned(true, true, setIsVisible));

		await waitFor(() => expect(setIsVisible).toHaveBeenCalledWith(true));
	});
});
