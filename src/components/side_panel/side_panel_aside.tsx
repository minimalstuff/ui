import clsx from 'clsx';
import { useId, useRef } from 'react';

import {
	INNER_EDGE_RADIUS_CLASSES,
	SAFE_AREA_CLASSES,
} from '#components/drawer/drawer_styles';
import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import {
	OVERLAY_BG,
	OVERLAY_BORDER,
	SURFACE_BORDER,
	THIN_SCROLLBAR_SCOPE,
} from '#components/shared/surface_tokens';
import { SidePanelHeader } from '#components/side_panel/side_panel_header';
import type { SidePanelProps } from '#components/side_panel/side_panel_props';
import {
	CLOSED_CLASSES,
	EDGE_CLASSES,
	LAYOUT_CLASSES,
	OFFSCREEN_CLASSES,
	PAGE_FACING_BORDER_CLASSES,
	SIZE_CLASSES,
} from '#components/side_panel/side_panel_styles';
import { useSidePanelEntered } from '#components/side_panel/use_side_panel_entered';
import { useSidePanelEscape } from '#components/side_panel/use_side_panel_escape';
import { useSidePanelFocus } from '#components/side_panel/use_side_panel_focus';

type SidePanelAsideProps = Omit<SidePanelProps, 'radius'> &
	Required<Pick<SidePanelProps, 'side' | 'size' | 'overlayBelow' | 'radius'>>;

/** @internal the mounted `<aside>` of `SidePanel`, which unmounts after its exit: not part of the public API. */
export function SidePanelAside({
	isOpen,
	onClose,
	title,
	children,
	footer,
	actions,
	side,
	size,
	overlayBelow,
	focusOnOpen = false,
	initialFocusRef,
	returnFocusRef,
	collapseLabel,
	radius,
	className,
	panelClassName,
	unstyled = false,
}: Readonly<SidePanelAsideProps>) {
	const titleId = useId();
	const panelRef = useRef<HTMLElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const hasEntered = useSidePanelEntered();
	const {
		ref: scrollRegionRef,
		scrollableProps,
		focusClassName,
	} = useKeyboardScrollRegion({ labelledBy: titleId });

	useSidePanelFocus({
		isOpen,
		focusOnOpen,
		panelRef,
		headingRef,
		initialFocusRef,
		returnFocusRef,
	});
	useSidePanelEscape(panelRef, isOpen, onClose);

	const isOffscreen = !isOpen || !hasEntered;

	return (
		<aside
			ref={panelRef}
			aria-labelledby={titleId}
			data-state={isOpen ? 'open' : 'closed'}
			inert={!isOpen}
			className={clsx(
				'flex flex-col overflow-hidden',
				LAYOUT_CLASSES[overlayBelow],
				EDGE_CLASSES[overlayBelow][side],
				SIZE_CLASSES[size],
				SAFE_AREA_CLASSES[side],
				CLOSED_CLASSES[overlayBelow],
				isOffscreen && OFFSCREEN_CLASSES[overlayBelow][side],
				!unstyled && [
					OVERLAY_BG,
					SURFACE_BORDER,
					PAGE_FACING_BORDER_CLASSES[side],
					THIN_SCROLLBAR_SCOPE,
					INNER_EDGE_RADIUS_CLASSES[side][radius],
					'ms-side-panel-transition',
				],
				panelClassName
			)}
		>
			<SidePanelHeader
				titleId={titleId}
				headingRef={headingRef}
				title={title}
				actions={actions}
				side={side}
				onCollapse={onClose}
				collapseLabel={collapseLabel}
				unstyled={unstyled}
			/>
			<div
				ref={scrollRegionRef}
				{...scrollableProps}
				className={clsx(
					'flex-1 overflow-y-auto min-h-0',
					!unstyled &&
						'px-6 pb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400',
					focusClassName,
					className
				)}
			>
				{children}
			</div>
			{footer && (
				<div
					className={clsx(
						'flex-shrink-0',
						!unstyled && ['px-6 py-4 border-t', OVERLAY_BORDER]
					)}
				>
					{footer}
				</div>
			)}
		</aside>
	);
}
