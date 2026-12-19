import clsx from 'clsx';
import { useId, useRef } from 'react';

import {
	INNER_EDGE_RADIUS_CLASSES,
	SAFE_AREA_CLASSES,
} from '#components/drawer/drawer_styles';
import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import {
	DIALOG_BG,
	DIALOG_CONTENT,
	DIALOG_FOOTER,
} from '#components/shared/dialog_styles';
import { PanelResizeHandle } from '#components/shared/panel_resize/panel_resize_handle';
import { usePanelResize } from '#components/shared/panel_resize/use_panel_resize';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useWatchExit } from '#components/shared/use_watch_exit';
import { SidePanelHeader } from '#components/side_panel/side_panel_header';
import type { SidePanelProps } from '#components/side_panel/side_panel_props';
import {
	CLOSED_CLASSES,
	COLLAPSED_CLASSES,
	CONTENT_ANCHOR_CLASSES,
	EDGE_CLASSES,
	LAYOUT_CLASSES,
	OFFSCREEN_CLASSES,
	PAGE_FACING_BORDER_CLASSES,
	PANEL_BORDER_COLOR,
	PINNED_CONTENT_CLASSES,
	PINNED_INSET_CLASSES,
	RAISED_CLASSES,
	SIZE_CLASSES,
	TRANSITION_CLASSES,
} from '#components/side_panel/side_panel_styles';
import { useSidePanelEntered } from '#components/side_panel/use_side_panel_entered';
import { useSidePanelEscape } from '#components/side_panel/use_side_panel_escape';
import { useSidePanelFocus } from '#components/side_panel/use_side_panel_focus';
import { useSidePanelSettled } from '#components/side_panel/use_side_panel_settled';

type SidePanelAsideProps = SidePanelProps &
	Required<Pick<SidePanelProps, 'side' | 'size' | 'overlayBelow'>> & {
		/** `true` until the panel first closes, when it was open on the first render. */
		isOpenSinceMount: boolean;
		/** Called once the exit transition has ended after `isOpen` turned `false`. */
		onExitComplete: () => void;
	};

/** @internal the mounted `<aside>` of `SidePanel`, which unmounts after its exit: not part of the public API. */
export function SidePanelAside({
	isOpen,
	isOpenSinceMount,
	onClose,
	title,
	children,
	footer,
	actions,
	side,
	size,
	overlayBelow,
	onExitComplete,
	focusOnOpen = false,
	initialFocusRef,
	returnFocusRef,
	collapseLabel,
	collapseIcon,
	radius,
	className,
	panelClassName,
	headerClassName,
	footerClassName,
	collapseButtonClassName,
	unstyled = false,
	width,
	onWidthChange,
	minWidth,
	maxWidth,
	resizeHandleClassName,
}: Readonly<SidePanelAsideProps>) {
	const titleId = useId();
	const panelId = useId();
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
	useWatchExit({
		isExiting: !isOpen,
		getElements: () => [panelRef.current],
		onExited: onExitComplete,
	});

	const isSettled = useSidePanelSettled({
		isOpen,
		hasEntered,
		panelRef,
	});

	const { widthStyle, isDragging, isNarrowViewport, handle } = usePanelResize({
		side,
		width,
		onWidthChange,
		minWidth,
		maxWidth,
		panelRef,
	});

	const isOffscreen = !isOpen || !hasEntered;
	const isCollapsed = !isOpen || (!hasEntered && !isOpenSinceMount);
	// The handle hangs over the edge: the content clips itself in the panel's place.
	const canHandleOverhang = handle !== null && isSettled;
	const settledOverflowClassName = canHandleOverhang
		? 'ms-overflow-visible'
		: 'ms-overflow-hidden';

	return (
		<aside
			ref={panelRef}
			id={panelId}
			style={isNarrowViewport ? undefined : widthStyle}
			aria-labelledby={titleId}
			data-state={isOpen ? 'open' : 'closed'}
			inert={!isOpen}
			className={clsx(
				'ms-flex ms-flex-col ms-min-w-0',
				isSettled ? settledOverflowClassName : 'ms-overflow-clip',
				LAYOUT_CLASSES[overlayBelow],
				canHandleOverhang && side === 'left' && RAISED_CLASSES[overlayBelow],
				EDGE_CLASSES[overlayBelow][side],
				SIZE_CLASSES[size],
				SAFE_AREA_CLASSES[side],
				CLOSED_CLASSES[overlayBelow],
				isOffscreen && OFFSCREEN_CLASSES[overlayBelow][side],
				isCollapsed && COLLAPSED_CLASSES[overlayBelow],
				!unstyled && [
					'ms-scheme ms-font-base',
					DIALOG_BG,
					PANEL_BORDER_COLOR,
					PAGE_FACING_BORDER_CLASSES[side],
					THIN_SCROLLBAR_SCOPE,
					INNER_EDGE_RADIUS_CLASSES[side][radius ?? 'family'],
					!isSettled && !isDragging && TRANSITION_CLASSES[overlayBelow],
				],
				panelClassName
			)}
			{...slotAttribute('side-panel')}
		>
			<div
				style={isSettled || isNarrowViewport ? undefined : widthStyle}
				className={clsx(
					'ms-flex ms-flex-col ms-flex-1 ms-min-h-0',
					canHandleOverhang && 'ms-overflow-clip ms-rounded-[inherit]',
					!isSettled && [
						PINNED_CONTENT_CLASSES[size],
						CONTENT_ANCHOR_CLASSES[side],
						!unstyled && PINNED_INSET_CLASSES[side],
					]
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
					collapseIcon={collapseIcon}
					unstyled={unstyled}
					className={headerClassName}
					collapseButtonClassName={collapseButtonClassName}
				/>
				<div
					ref={scrollRegionRef}
					{...scrollableProps}
					className={clsx(
						'ms-flex-1 ms-overflow-y-auto ms-min-h-0',
						!unstyled && DIALOG_CONTENT,
						// Keeps the scrollbar clear of a handle on the right edge.
						handle && side === 'left' && 'ms-mr-1.5',
						focusClassName,
						className
					)}
					{...slotAttribute('side-panel-content')}
				>
					{children}
				</div>
				{footer && (
					<div
						className={clsx(
							'ms-flex-shrink-0',
							!unstyled && DIALOG_FOOTER,
							footerClassName
						)}
						{...slotAttribute('side-panel-footer')}
					>
						{footer}
					</div>
				)}
			</div>
			{handle && (
				<PanelResizeHandle
					handle={handle}
					side={side}
					panelId={panelId}
					slotPrefix="side-panel"
					sizeClassName={SIZE_CLASSES[size]}
					unstyled={unstyled}
					className={resizeHandleClassName}
				/>
			)}
		</aside>
	);
}
