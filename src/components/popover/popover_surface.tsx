import clsx from 'clsx';
import {
	useEffect,
	type CSSProperties,
	type KeyboardEvent,
	type ReactNode,
	type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

import { getRadiusClass, type Radius } from '#components/shared/radius';
import {
	FLOATING_BG,
	FLOATING_BORDER,
} from '#components/shared/surface_tokens';
import { getTabbableElements } from '#components/shared/tabbable';
import { slotAttribute } from '#components/shared/ui_slot';

interface PopoverSurfaceProps {
	panelRef: RefObject<HTMLDivElement | null>;
	setFloating: (node: HTMLElement | null) => void;
	floatingStyles: CSSProperties;
	isVisible: boolean;
	/** The popover is fading out: it is inert. */
	isClosing: boolean;
	isPositioned: boolean;
	radius: Radius | undefined;
	unstyled: boolean;
	panelClassName?: string;
	id: string;
	ariaLabel?: string;
	ariaLabelledBy?: string;
	initialFocusRef?: RefObject<HTMLElement | null>;
	/** Called after Tab leaves the panel's last element (or Shift+Tab its first). */
	onTabOut: () => void;
	portalTarget: HTMLElement;
	children: ReactNode;
}

/**
 * Portal and animated non-modal panel behind `Popover`. Once visible and
 * positioned it moves focus to `initialFocusRef`, else to the first tabbable
 * element, else to the panel itself.
 */
export function PopoverSurface({
	panelRef,
	setFloating,
	floatingStyles,
	isVisible,
	isClosing,
	isPositioned,
	radius,
	unstyled,
	panelClassName,
	id,
	ariaLabel,
	ariaLabelledBy,
	initialFocusRef,
	onTabOut,
	portalTarget,
	children,
}: Readonly<PopoverSurfaceProps>) {
	useEffect(() => {
		if (!isVisible || !isPositioned) return;
		const panel = panelRef.current;
		if (!panel) return;
		const target =
			initialFocusRef?.current ?? getTabbableElements(panel)[0] ?? panel;
		target.focus();
	}, [isVisible, isPositioned, panelRef, initialFocusRef]);

	const handleKeyDown = (event: KeyboardEvent) => {
		const panel = panelRef.current;
		if (event.key !== 'Tab' || !panel) return;
		const tabbables = getTabbableElements(panel);
		const edge = event.shiftKey ? tabbables[0] : tabbables.at(-1);
		const isLeaving = document.activeElement === (edge ?? panel);
		if (!isLeaving) return;
		event.preventDefault();
		onTabOut();
	};

	return createPortal(
		<div ref={setFloating} style={floatingStyles} className="ms-z-50">
			<div
				ref={panelRef}
				id={id}
				role="dialog"
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledBy}
				tabIndex={-1}
				data-state={isVisible ? 'open' : 'closed'}
				inert={isClosing}
				onKeyDown={handleKeyDown}
				className={clsx(
					'ms-w-max ms-floating-panel-scroll',
					!unstyled && [
						'ms-max-w-sm ms-origin-top ms-border ms-p-3 ms-shadow-floating ms-backdrop-floating',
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
				{...slotAttribute('popover-panel')}
			>
				{children}
			</div>
		</div>,
		portalTarget
	);
}
