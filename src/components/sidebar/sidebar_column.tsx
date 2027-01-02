import clsx from 'clsx';
import { useRef } from 'react';

import {
	INNER_EDGE_RADIUS_CLASSES,
	SAFE_AREA_CLASSES,
} from '#components/drawer/drawer_styles';
import { PanelResizeHandle } from '#components/shared/panel_resize/panel_resize_handle';
import { usePanelResize } from '#components/shared/panel_resize/use_panel_resize';
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { SidebarColumnSections } from '#components/sidebar/sidebar_column_sections';
import type { ResolvedSidebarProps } from '#components/sidebar/sidebar_props';
import {
	COLLAPSED_CLASSES,
	COLUMN_BORDER_CLASSES,
	COLUMN_DISPLAY_CLASSES,
	COLUMN_LAYOUT_CLASSES,
	COLUMN_STYLE_CLASSES,
	CONTENT_ANCHOR_CLASSES,
	CONTENT_INSET_CLASSES,
	NARROWED_ANCHOR_CLASSES,
	NARROWED_WIDTH_CLASSES,
	TRANSITION_CLASSES,
} from '#components/sidebar/sidebar_styles';
import { useColumnFocusMemory } from '#components/sidebar/use_column_focus_memory';
import { useSidebarCollapseFocus } from '#components/sidebar/use_sidebar_collapse_focus';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';
import { useSidebarMotion } from '#components/sidebar/use_sidebar_motion';
import { useSidebarNarrowedDrawing } from '#components/sidebar/use_sidebar_narrowed_drawing';

const DEFAULT_MIN_WIDTH = 200;
const DEFAULT_MAX_WIDTH = 500;

/** @internal the column of `Sidebar` in the page. It stays mounted when collapsed, and empty below the breakpoint. */
export function SidebarColumn({
	as: Landmark,
	side,
	unstyled,
	label,
	children,
	radius,
	className,
	width,
	onWidthChange,
	minWidth = DEFAULT_MIN_WIDTH,
	maxWidth = DEFAULT_MAX_WIDTH,
	resizeHandleClassName,
	...sectionProps
}: Readonly<ResolvedSidebarProps>) {
	const { isOpen, isOverlay, sidebarId, overlayBelow } = useSidebarContext();
	const columnRef = useRef<HTMLElement>(null);
	const isCollapsed = !isOverlay && !isOpen;
	const narrowedDrawing = useSidebarNarrowedDrawing();
	const isHidden = isCollapsed && narrowedDrawing === null;
	const isMoving = useSidebarMotion(isCollapsed, columnRef);
	const { hasFocusRef, onFocus, onBlur } = useColumnFocusMemory();
	useSidebarCollapseFocus({
		isCollapsed,
		isHidden,
		columnRef,
		hasFocusRef,
		sidebarId,
	});
	const { widthStyle, isDragging, isNarrowViewport, handle } = usePanelResize({
		side,
		width,
		onWidthChange,
		minWidth,
		maxWidth,
		panelRef: columnRef,
	});
	const shownWidthStyle =
		isNarrowViewport || narrowedDrawing ? undefined : widthStyle;
	const widthClassName = narrowedDrawing
		? NARROWED_WIDTH_CLASSES[narrowedDrawing][side]
		: 'ms-sidebar-width';
	const anchorClassName = narrowedDrawing
		? NARROWED_ANCHOR_CLASSES[side]
		: CONTENT_ANCHOR_CLASSES[side];
	const shownHandle = isOverlay || narrowedDrawing ? null : handle;
	// The handle hangs over the edge: the content clips itself in the column's place.
	const canHandleOverhang = shownHandle !== null && !isHidden && !isMoving;

	return (
		<Landmark
			ref={columnRef}
			// Over the page the id belongs to the dialog.
			id={isOverlay ? undefined : sidebarId}
			style={shownWidthStyle}
			aria-label={label}
			data-state={isCollapsed ? 'closed' : 'open'}
			inert={isHidden}
			onFocus={onFocus}
			onBlur={onBlur}
			className={clsx(
				widthClassName,
				COLUMN_LAYOUT_CLASSES,
				canHandleOverhang ? 'ms-overflow-visible ms-z-10' : 'ms-overflow-clip',
				COLUMN_DISPLAY_CLASSES[overlayBelow],
				!unstyled && [
					COLUMN_STYLE_CLASSES,
					COLUMN_BORDER_CLASSES[side],
					INNER_EDGE_RADIUS_CLASSES[side][radius ?? 'family'],
					THIN_SCROLLBAR_SCOPE,
				],
				isMoving && !isDragging && TRANSITION_CLASSES,
				isHidden && COLLAPSED_CLASSES,
				className
			)}
			{...slotAttribute('sidebar')}
		>
			<div
				style={shownWidthStyle}
				className={clsx(
					widthClassName,
					'ms-max-w-[100vw] ms-flex ms-flex-col ms-flex-1 ms-min-h-0',
					anchorClassName,
					SAFE_AREA_CLASSES[side],
					canHandleOverhang && 'ms-overflow-clip ms-rounded-[inherit]',
					!unstyled && CONTENT_INSET_CLASSES[side]
				)}
			>
				{!isOverlay && (
					<SidebarColumnSections
						{...sectionProps}
						columnRef={columnRef}
						hasFocusRef={hasFocusRef}
						isHidden={isHidden}
						narrowedDrawing={narrowedDrawing}
						label={label}
						unstyled={unstyled}
						hasEndHandle={shownHandle !== null && side === 'left'}
					>
						{children}
					</SidebarColumnSections>
				)}
			</div>
			{shownHandle && (
				<PanelResizeHandle
					handle={shownHandle}
					side={side}
					panelId={sidebarId}
					slotPrefix="sidebar"
					sizeClassName="ms-sidebar-width"
					unstyled={unstyled}
					className={resizeHandleClassName}
				/>
			)}
		</Landmark>
	);
}
