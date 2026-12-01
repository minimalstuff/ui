import {
	autoUpdate,
	flip,
	offset,
	shift,
	useFloating,
	type VirtualElement,
} from '@floating-ui/react-dom';
import {
	type MouseEvent,
	type ReactNode,
	type Ref,
	useCallback,
	useRef,
	useState,
} from 'react';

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

const CURSOR_OFFSET = 2;

export interface ContextMenuProps {
	/** The area that opens the menu on right-click. */
	children: ReactNode;
	/** `MenuItem` elements shown in the menu. */
	items: ReactNode;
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
	ref?: Ref<HTMLDivElement>;
	/** Names the menu for assistive tech, since there is no trigger element to label it from. */
	'aria-label'?: string;
}

function virtualElementAt(x: number, y: number): VirtualElement {
	return {
		getBoundingClientRect: () => ({
			width: 0,
			height: 0,
			x,
			y,
			top: y,
			left: x,
			right: x,
			bottom: y,
		}),
	};
}

/**
 * Keyboard-invoked context menus (Shift+F10, the Menu key) fire `contextmenu`
 * with no cursor, reported as (0, 0). Anchoring there would pin the menu to
 * the viewport corner, so fall back to the focused element's own corner.
 */
function resolveAnchorPoint(event: MouseEvent): { x: number; y: number } {
	if (event.clientX !== 0 || event.clientY !== 0) {
		return { x: event.clientX, y: event.clientY };
	}

	const rect = (event.target as HTMLElement | null)?.getBoundingClientRect();
	return rect ? { x: rect.left, y: rect.bottom } : { x: 0, y: 0 };
}

/**
 * Wraps `children` (the right-click target area) and opens `items` — made
 * of `MenuItem`s, optionally wrapped in `MenuGroup`s and split by
 * `MenuSeparator`s — at the cursor position. Right-click again elsewhere on
 * the wrapped area to reposition it.
 *
 * Keyboard-only users reach it via Shift+F10 or the Menu key instead of a
 * right-click, but only once the wrapped area (or something inside it) can
 * hold focus — give `children` a focusable element, or a `tabIndex={0}` plus
 * a `role` and `aria-label` on the wrapper itself, or Shift+F10 has nothing
 * to fire on. See `context_menu.stories.tsx`'s `Default` story.
 *
 * For a menu anchored to a specific button (e.g. a kebab icon) instead of a
 * right-click, use `Menu`.
 */
export function ContextMenu({
	children,
	items,
	radius,
	unstyled = false,
	panelClassName,
	className,
	ref,
	'aria-label': ariaLabel,
}: Readonly<ContextMenuProps>) {
	const previouslyFocusedRef = useRef<HTMLElement | null>(null);
	const [areaElement, setAreaElement] = useState<HTMLDivElement | null>(null);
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
		placement: 'bottom-start',
		strategy: 'fixed',
		open: isMounted,
		whileElementsMounted: autoUpdate,
		middleware: [
			offset(CURSOR_OFFSET),
			flip(),
			shift({ padding: FLOATING_VIEWPORT_PADDING }),
			limitToAvailableHeight(),
		],
	});

	useEnterOnPositioned(isMounted, isPositioned, setIsVisible);

	const setAreaRef = useCallback(
		(node: HTMLDivElement | null) =>
			mergeRefs<HTMLDivElement>(setAreaElement, ref)(node),
		[ref]
	);

	const closeAndReturnFocus = useCallback(() => {
		close();
		previouslyFocusedRef.current?.focus({ preventScroll: true });
	}, [close]);

	const handleContextMenu = (event: MouseEvent) => {
		event.preventDefault();
		if (!isMounted) {
			previouslyFocusedRef.current =
				document.activeElement as HTMLElement | null;
		}
		const { x, y } = resolveAnchorPoint(event);
		refs.setReference(virtualElementAt(x, y));
		// Always a fresh position for a new click point: defer to the
		// enter-transition effect rather than trying to reuse `isPositioned`
		// from wherever the previous click happened.
		open(false);
	};

	return (
		<div
			ref={setAreaRef}
			className={className}
			onContextMenu={handleContextMenu}
		>
			{children}
			{isMounted && (
				<MenuSurface
					aria-label={ariaLabel}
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
					portalTarget={findDialogPortalTarget(areaElement)}
				>
					{items}
				</MenuSurface>
			)}
		</div>
	);
}
