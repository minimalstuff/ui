import {
	useCallback,
	useLayoutEffect,
	useRef,
	useState,
	type RefObject,
} from 'react';

import { type DismissGuard } from '#components/modal/dismiss_guard';
import { type DismissGuardRegistry } from '#components/modal/dismiss_guard_context';
import { surfaceError } from '#lib/surface_error';

interface UseGuardedDismissOptions<TArgs extends unknown[]> {
	onDismiss: (...args: TArgs) => void;
	isEnded: boolean;
}

interface GuardedDismiss<TArgs extends unknown[]> {
	/** Returns `true` when `onDismiss` ran synchronously; `false` when a guard refused, a verdict is still pending or a guard threw. */
	dismiss: (...args: TArgs) => boolean;
	registry: DismissGuardRegistry;
}

type GuardRefs = readonly RefObject<DismissGuard>[];

function runGuard(guard: DismissGuard): boolean | Promise<boolean> | null {
	try {
		return guard();
	} catch (error) {
		surfaceError(error);
		return null;
	}
}

/**
 * @internal the user-dismissal path shared by `Modal` and `Drawer`: runs the
 * most recently registered guard (see `useDismissGuard`) before `onDismiss`,
 * which receives the arguments `dismiss` was called with.
 * `dismiss` and `registry` are referentially stable — not part of the public API.
 */
export function useGuardedDismiss<TArgs extends unknown[] = []>({
	onDismiss,
	isEnded,
}: Readonly<UseGuardedDismissOptions<TArgs>>): GuardedDismiss<TArgs> {
	const onDismissRef = useRef(onDismiss);
	const isEndedRef = useRef(isEnded);
	const guardRefsRef = useRef<GuardRefs>([]);
	const isPendingRef = useRef(false);

	useLayoutEffect(() => {
		onDismissRef.current = onDismiss;
		isEndedRef.current = isEnded;
	});

	const [registry] = useState<DismissGuardRegistry>(() => ({
		register: (guardRef) => {
			guardRefsRef.current = [...guardRefsRef.current, guardRef];
			return () => {
				guardRefsRef.current = guardRefsRef.current.filter(
					(registeredRef) => registeredRef !== guardRef
				);
			};
		},
	}));

	const settleAsyncVerdict = useCallback(
		(verdict: Promise<boolean>, args: TArgs) => {
			isPendingRef.current = true;
			verdict.then(
				(isAllowed) => {
					isPendingRef.current = false;
					if (isAllowed && !isEndedRef.current) onDismissRef.current(...args);
				},
				(error: unknown) => {
					isPendingRef.current = false;
					surfaceError(error);
				}
			);
		},
		[]
	);

	const dismiss = useCallback(
		(...args: TArgs): boolean => {
			if (isPendingRef.current) return false;

			const guardRef = guardRefsRef.current.at(-1);
			if (!guardRef) {
				onDismissRef.current(...args);
				return true;
			}

			const verdict = runGuard(guardRef.current);
			if (verdict === null) return false;
			if (typeof verdict === 'boolean') {
				if (verdict) onDismissRef.current(...args);
				return verdict;
			}
			settleAsyncVerdict(verdict, args);
			return false;
		},
		[settleAsyncVerdict]
	);

	return { dismiss, registry };
}
