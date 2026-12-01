import {
	autoUpdate,
	flip,
	offset,
	shift,
	useFloating,
	type Placement,
} from '@floating-ui/react-dom';
import clsx from 'clsx';
import {
	cloneElement,
	isValidElement,
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
	type KeyboardEvent,
	type MouseEvent,
	type ReactElement,
	type ReactNode,
	type Ref,
} from 'react';

import { type MenuAlign } from '#components/menu/menu_align';
import { MenuSurface } from '#components/menu/menu_surface';
import { findDialogPortalTarget } from '#components/shared/dialog_portal_target';
import { FLOATING_VIEWPORT_PADDING } from '#components/shared/floating';
import { limitToAvailableHeight } from '#components/shared/limit_to_available_height';
import { type Radius } from '#components/shared/radius';
import {
	useEnterOnPositioned,
	useOverlayState,
} from '#components/shared/use_overlay_state';
import { mergeRefs } from '#lib/merge_refs';

const OFFSET_FROM_TRIGGER = 4;

export type { MenuAlign } from '#components/menu/menu_align';
export type MenuSide = 'top' | 'bottom' | 'left' | 'right';

function toPlacement(side: MenuSide, align: MenuAlign): Placement {
	return align === 'center' ? side : `${side}-${align}`;
}

interface TriggerProps {
	id?: string;
	onClick?: (event: MouseEvent) => void;
	onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
	'aria-haspopup'?: 'menu';
	'aria-expanded'?: boolean;
	'aria-controls'?: string;
}

export interface MenuProps {
	trigger: ReactElement;
	children: ReactNode;
	side?: MenuSide;
	align?: MenuAlign;
	/** Corner radius. Absent, it reads the `floating` family (`--ms-radius-floating`); a step reads `--ms-radius-<step>`. */
	radius?: Radius;
	className?: string;
	/**
	 * Strips the panel's visual styling (border, background, shadow, blur,
	 * padding, radius, width bounds and the open/close animation). Positioning,
	 * the backdrop and the keyboard handling stay. `radius` is ignored.
	 */
	unstyled?: boolean;
	/**
	 * Styles the floating panel (`role="menu"`), with or without `unstyled`.
	 * Its position comes from inline floating styles: don't set
	 * `position`, `top` or `left` on it.
	 */
	panelClassName?: string;
	/**
	 * Keeps the menu closed (and closes it if open): the trigger's click and
	 * ArrowDown/ArrowUp no longer open it. The trigger itself is left alone, so
	 * it can stay focusable; mark it `aria-disabled` or `disabled` yourself.
	 */
	disabled?: boolean;
	/** Attaches to the wrapper `<span>` around `trigger`, alongside `Menu`'s own internal ref. */
	ref?: Ref<HTMLSpanElement>;
}

/**
 * A dropdown anchored to `trigger` (e.g. a kebab `IconButton`): click to
 * open, click again/click outside/Escape to close, or ArrowDown/ArrowUp on
 * the closed trigger to open focused on the first/last item respectively.
 * `children` is made of `MenuItem`s, optionally wrapped in `MenuGroup`s and
 * split by `MenuSeparator`s.
 *
 * For "right-click anywhere on this area" instead of a specific trigger
 * button, use `ContextMenu`.
 *
 * Safe to nest inside a `Modal`: Escape on the open menu calls
 * `event.preventDefault()` before closing it (see `MenuSurface`), so the
 * modal's own Escape handler — which ignores an already-`defaultPrevented`
 * event — leaves the dialog open and only the menu closes.
 *
 * Opening a `Modal` from a `MenuItem`'s `onClick` is also safe: the menu
 * returns focus to `trigger` synchronously during the click, then the modal
 * mounts a render later and takes focus from there. That ordering is what
 * makes the modal record `trigger` as its restore target, so focus lands
 * back on the trigger when the modal closes. The menu panel outlives the
 * click by one exit animation, but the modal sits above it and owns Escape
 * (a document listener), so the fading panel is inert. See
 * `menu_with_modal.test.tsx`.
 */
export function Menu({
	trigger,
	children,
	side = 'bottom',
	align = 'start',
	radius,
	unstyled = false,
	panelClassName,
	className,
	disabled = false,
	ref,
}: Readonly<MenuProps>) {
	const wrapperRef = useRef<HTMLSpanElement>(null);
	const [wrapperElement, setWrapperElement] = useState<HTMLSpanElement | null>(
		null
	);
	const [initialFocus, setInitialFocus] = useState<'first' | 'last'>('first');
	const {
		isMounted,
		isVisible,
		isClosing,
		setIsVisible,
		open,
		close,
		panelRef,
	} = useOverlayState();

	const { refs, floatingStyles, isPositioned } = useFloating({
		placement: toPlacement(side, align),
		strategy: 'fixed',
		open: isMounted,
		whileElementsMounted: autoUpdate,
		middleware: [
			offset(OFFSET_FROM_TRIGGER),
			flip(),
			shift({ padding: FLOATING_VIEWPORT_PADDING }),
			limitToAvailableHeight(),
		],
	});

	useEnterOnPositioned(isMounted, isPositioned, setIsVisible);

	const generatedTriggerId = useId();
	const triggerId =
		(isValidElement<TriggerProps>(trigger) ? trigger.props.id : undefined) ??
		generatedTriggerId;
	const menuId = `${triggerId}-menu`;

	const closeAndReturnFocus = useCallback(() => {
		close();
		wrapperRef.current
			?.querySelector<HTMLElement>('button, [href], [tabindex]')
			?.focus({ preventScroll: true });
	}, [close]);

	// Memoized so React doesn't call it with `null` then the node again on
	// every re-render, which would needlessly reset floating-ui's reference.
	const setWrapperRef = useCallback(
		(node: HTMLSpanElement | null) =>
			mergeRefs<HTMLSpanElement>(
				refs.setReference,
				wrapperRef,
				setWrapperElement,
				ref
			)(node),
		[refs, ref]
	);

	useEffect(() => {
		if (disabled && isMounted) close();
	}, [disabled, isMounted, close]);

	const handleTriggerClick = (event: MouseEvent) => {
		event.stopPropagation();
		if (disabled) return;
		// Toggle on `isVisible`, not `isMounted`: `isMounted` stays true for
		// the whole 150ms exit fade, so a click during that window would
		// otherwise just re-trigger close() instead of cancelling it and
		// reopening.
		if (isVisible) {
			close();
		} else {
			setInitialFocus('first');
			open(isPositioned);
		}
		if (isValidElement<TriggerProps>(trigger)) {
			trigger.props.onClick?.(event);
		}
	};

	const handleTriggerKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (disabled) return;
		if (!isVisible && event.key === 'ArrowDown') {
			event.preventDefault();
			setInitialFocus('first');
			open(isPositioned);
		} else if (!isVisible && event.key === 'ArrowUp') {
			event.preventDefault();
			setInitialFocus('last');
			open(isPositioned);
		}
		if (isValidElement<TriggerProps>(trigger)) {
			trigger.props.onKeyDown?.(event);
		}
	};

	const triggerProps: TriggerProps = {
		id: triggerId,
		onClick: handleTriggerClick,
		onKeyDown: handleTriggerKeyDown,
		'aria-haspopup': 'menu',
		'aria-expanded': isMounted && !isClosing,
		'aria-controls': isMounted && !isClosing ? menuId : undefined,
	};

	const clonedTrigger = isValidElement<TriggerProps>(trigger)
		? cloneElement(trigger, triggerProps)
		: trigger;

	return (
		<span ref={setWrapperRef} className={clsx('ms-inline-flex', className)}>
			{clonedTrigger}
			{isMounted && (
				<MenuSurface
					id={menuId}
					labelledBy={triggerId}
					setFloating={refs.setFloating}
					panelRef={panelRef}
					floatingStyles={floatingStyles}
					isVisible={isVisible}
					isClosing={isClosing}
					isPositioned={isPositioned}
					radius={radius}
					unstyled={unstyled}
					panelClassName={panelClassName}
					onClose={closeAndReturnFocus}
					initialFocus={initialFocus}
					portalTarget={findDialogPortalTarget(wrapperElement)}
				>
					{children}
				</MenuSurface>
			)}
		</span>
	);
}
