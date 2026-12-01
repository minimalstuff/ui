import { act, renderHook } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

import { useExitMount } from '#components/shared/use_exit_mount';

type Params = { isOpen: boolean; onExited?: () => void };

function renderExitMount(initial: Readonly<Params>) {
	return renderHook(
		(params: Readonly<Params>) => useExitMount(params.isOpen, params.onExited),
		{
			initialProps: initial,
		}
	);
}

describe('useExitMount', () => {
	test('should not mount a closed content nor call onExited', () => {
		const onExited = vi.fn<() => void>();
		const { result } = renderExitMount({ isOpen: false, onExited });

		expect(result.current.isMounted).toBe(false);
		expect(onExited).not.toHaveBeenCalled();
	});

	test('should stay mounted after closing until the exit completes', () => {
		const onExited = vi.fn<() => void>();
		const { result, rerender } = renderExitMount({ isOpen: true, onExited });

		rerender({ isOpen: false, onExited });
		expect(result.current.isMounted).toBe(true);
		act(() => result.current.completeExit());

		expect(result.current.isMounted).toBe(false);
		expect(onExited).toHaveBeenCalledTimes(1);
	});

	test('should ignore completeExit once a reopen is requested', () => {
		const onExited = vi.fn<() => void>();
		const { result, rerender } = renderExitMount({ isOpen: true, onExited });

		rerender({ isOpen: false, onExited });
		rerender({ isOpen: true, onExited });
		act(() => result.current.completeExit());

		expect(result.current.isMounted).toBe(true);
		expect(onExited).not.toHaveBeenCalled();
	});

	test('should stay mounted when it reopens during the exit', () => {
		const onExited = vi.fn<() => void>();
		const { result, rerender } = renderExitMount({ isOpen: true, onExited });

		rerender({ isOpen: false, onExited });
		rerender({ isOpen: true, onExited });

		expect(result.current.isMounted).toBe(true);
		expect(onExited).not.toHaveBeenCalled();
	});
});
