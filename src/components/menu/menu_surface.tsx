import clsx from 'clsx';
import {
	useEffect,
	type CSSProperties,
	type ReactNode,
	type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

import { findTypeaheadIndex } from '#components/menu/find_typeahead_index';
import { MenuCloseContext } from '#components/menu/menu_context';
import { getRadiusClass, type Radius } from '#components/shared/radius';
import {
	FLOATING_BG,
	FLOATING_BORDER,
} from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';

const ENABLED = ':not(:disabled):not([aria-disabled="true"])';
const MENU_ITEM_SELECTOR = `[role="menuitem"]${ENABLED}, [role="menuitemradio"]${ENABLED}`;

type MenuSurfaceInitialFocus = 'first' | 'last';

/** The component whose panel the surface renders, which names its slot (`<prefix>-panel`). */
export type MenuSurfaceSlotPrefix =
	| 'menu'
	| 'split-button-menu'
	| 'nav-rail-menu'
	| 'sidebar-menu'
	| 'context-menu';

interface MenuSurfaceProps {
	/** Defaults to `menu`. */
	slotPrefix?: MenuSurfaceSlotPrefix;
	setFloating: (node: HTMLElement | null) => void;
	panelRef: RefObject<HTMLDivElement | null>;
	floatingStyles: CSSProperties;
	isVisible: boolean;
	/** The menu is fading out: it is inert, so an item cannot run twice. */
	isClosing: boolean;
	isPositioned: boolean;
	radius: Radius | undefined;
	unstyled?: boolean;
	panelClassName?: string;
	onClose: () => void;
	children: ReactNode;
	/** Sets the `id` on the `role="menu"` element, e.g. for a trigger's `aria-controls`. */
	id?: string;
	/** Names the menu via `aria-labelledby`, typically the trigger's id. */
	labelledBy?: string;
	/** Names the menu directly, for menus with no single labelling element (e.g. `ContextMenu`). */
	'aria-label'?: string;
	/** Which item to focus once positioned: the first (default) or the last, e.g. when opened via ArrowUp. */
	initialFocus?: MenuSurfaceInitialFocus;
	/** Where the menu is portalled: the trigger's dialog when there is one, so screen readers honouring `aria-modal` can reach it. Defaults to `document.body`. */
	portalTarget?: HTMLElement;
}

function getMenuItems(container: HTMLElement): HTMLElement[] {
	return Array.from(
		container.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR)
	);
}

function focusMenuItemAt(container: HTMLElement, index: number) {
	const items = getMenuItems(container);
	if (items.length === 0) return;
	const clampedIndex = ((index % items.length) + items.length) % items.length;
	const target = items[clampedIndex];
	if (!target) return;
	target.focus({ preventScroll: true });
	target.scrollIntoView?.({ block: 'nearest' });
}

/** Arrow/Home/End navigation. Returns whether it handled `event`. */
function handleNavigationKey(
	event: React.KeyboardEvent,
	container: HTMLElement,
	items: HTMLElement[],
	currentIndex: number
): boolean {
	if (event.key === 'ArrowDown') {
		focusMenuItemAt(container, currentIndex + 1);
	} else if (event.key === 'ArrowUp') {
		focusMenuItemAt(container, currentIndex - 1);
	} else if (event.key === 'Home') {
		focusMenuItemAt(container, 0);
	} else if (event.key === 'End') {
		focusMenuItemAt(container, items.length - 1);
	} else {
		return false;
	}
	event.preventDefault();
	return true;
}

/**
 * A single printable character with no modifier triggers typeahead. Space is
 * excluded so it keeps activating the focused item natively instead.
 */
function isTypeaheadCharacter(event: React.KeyboardEvent): boolean {
	return (
		event.key.length === 1 &&
		event.key !== ' ' &&
		!event.ctrlKey &&
		!event.metaKey &&
		!event.altKey
	);
}

function focusTypeaheadMatch(
	container: HTMLElement,
	items: HTMLElement[],
	currentIndex: number,
	character: string
) {
	const labels = items.map((item) => item.textContent?.trim() ?? '');
	const matchIndex = findTypeaheadIndex(labels, currentIndex, character);
	if (matchIndex !== -1) focusMenuItemAt(container, matchIndex);
}

/**
 * Shared portal + backdrop + animated panel shell behind `Menu` (trigger
 * dropdown) and `ContextMenu` (right-click): the only difference between
 * the two is how they anchor to floating-ui (a real trigger element vs. a
 * virtual point at the cursor). Owns the WAI-ARIA menu keyboard pattern
 * (arrow keys, Home/End, Escape/Tab-to-close, single-character typeahead) by
 * querying `[role="menuitem"]` descendants rather than tracking item refs,
 * since `children` is an opaque `ReactNode` (the same technique
 * `ModalShell`'s focus trap already uses in this repo). Close-on-select is
 * provided to `MenuItem` via context instead, since `MenuItem` itself stops
 * click propagation.
 *
 * Every key the menu handles (navigation, Escape, typeahead) stops
 * propagating, so page-level shortcuts on `window`/`document` never see it;
 * Tab keeps propagating since focus moves on.
 *
 * Escape calls `event.preventDefault()` before `onClose()`, so a parent
 * `Modal` (which ignores Escape once `defaultPrevented`) stays open while the
 * menu itself closes; Tab closes without preventing the default so native
 * focus movement still happens.
 */
export function MenuSurface({
	slotPrefix = 'menu',
	setFloating,
	panelRef,
	floatingStyles,
	isVisible,
	isClosing,
	isPositioned,
	radius,
	unstyled = false,
	panelClassName,
	onClose,
	children,
	id,
	labelledBy,
	'aria-label': ariaLabel,
	initialFocus = 'first',
	portalTarget = document.body,
}: Readonly<MenuSurfaceProps>) {
	// Wait for a real position before focusing: focusing an element still
	// sitting at floating-ui's un-positioned (0, 0) default scrolls the page
	// there, since `.focus()` scrolls its target into view by default.
	useEffect(() => {
		if (!isPositioned) return;
		const container = panelRef.current;
		if (!container) return;
		const items = getMenuItems(container);
		const targetItem =
			initialFocus === 'last' ? items[items.length - 1] : items[0];
		targetItem?.focus({ preventScroll: true });
		targetItem?.scrollIntoView?.({ block: 'nearest' });
	}, [isPositioned, initialFocus, panelRef]);

	const handleKeyDown = (event: React.KeyboardEvent) => {
		const container = panelRef.current;
		if (!container) return;

		const items = getMenuItems(container);
		const currentIndex = items.indexOf(document.activeElement as HTMLElement);

		if (handleNavigationKey(event, container, items, currentIndex)) {
			event.stopPropagation();
			return;
		}

		if (event.key === 'Escape') {
			event.preventDefault();
			event.stopPropagation();
			onClose();
		} else if (event.key === 'Tab') {
			onClose();
		} else if (isTypeaheadCharacter(event)) {
			event.stopPropagation();
			focusTypeaheadMatch(container, items, currentIndex, event.key);
		}
	};

	return createPortal(
		<>
			<div
				className="ms-fixed ms-inset-0 ms-z-40"
				onClick={onClose}
				aria-hidden="true"
			/>
			<div ref={setFloating} style={floatingStyles} className="ms-z-50">
				<div
					ref={panelRef}
					id={id}
					role="menu"
					aria-label={ariaLabel}
					aria-labelledby={labelledBy}
					tabIndex={-1}
					data-state={isVisible ? 'open' : 'closed'}
					inert={isClosing}
					onKeyDown={handleKeyDown}
					className={clsx(
						'ms-w-max ms-floating-panel-scroll',
						!unstyled && [
							'ms-min-w-40 ms-max-w-xs ms-origin-top ms-border ms-py-1 ms-shadow-floating ms-backdrop-floating',
							'ms-transition-[opacity,transform] ms-duration-fast ms-ease-out',
							isVisible
								? 'ms-scale-100 ms-opacity-100'
								: 'ms-menu-surface-closed',
							'ms-scheme ms-font-base',
							FLOATING_BG,
							FLOATING_BORDER,
							getRadiusClass(radius, 'floating'),
						],
						panelClassName
					)}
					onClick={(event) => event.stopPropagation()}
					{...slotAttribute(`${slotPrefix}-panel`)}
				>
					<MenuCloseContext.Provider value={onClose}>
						{children}
					</MenuCloseContext.Provider>
				</div>
			</div>
		</>,
		portalTarget
	);
}
