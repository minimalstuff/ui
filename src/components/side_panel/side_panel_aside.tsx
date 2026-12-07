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
import { THIN_SCROLLBAR_SCOPE } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useWatchExit } from '#components/shared/use_watch_exit';
import { SidePanelHeader } from '#components/side_panel/side_panel_header';
import type { SidePanelProps } from '#components/side_panel/side_panel_props';
import {
	CLOSED_CLASSES,
	EDGE_CLASSES,
	LAYOUT_CLASSES,
	OFFSCREEN_CLASSES,
	PAGE_FACING_BORDER_CLASSES,
	PANEL_BORDER_COLOR,
	SIZE_CLASSES,
} from '#components/side_panel/side_panel_styles';
import { useSidePanelEntered } from '#components/side_panel/use_side_panel_entered';
import { useSidePanelEscape } from '#components/side_panel/use_side_panel_escape';
import { useSidePanelFocus } from '#components/side_panel/use_side_panel_focus';

type SidePanelAsideProps = SidePanelProps &
	Required<Pick<SidePanelProps, 'side' | 'size' | 'overlayBelow'>> & {
		/** Called once the exit transition has ended after `isOpen` turned `false`. */
		onExitComplete: () => void;
	};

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
	useWatchExit({
		isExiting: !isOpen,
		getElements: () => [panelRef.current],
		onExited: onExitComplete,
	});

	const isOffscreen = !isOpen || !hasEntered;

	return (
		<aside
			ref={panelRef}
			aria-labelledby={titleId}
			data-state={isOpen ? 'open' : 'closed'}
			inert={!isOpen}
			className={clsx(
				'ms-flex ms-flex-col ms-overflow-hidden',
				LAYOUT_CLASSES[overlayBelow],
				EDGE_CLASSES[overlayBelow][side],
				SIZE_CLASSES[size],
				SAFE_AREA_CLASSES[side],
				CLOSED_CLASSES[overlayBelow],
				isOffscreen && OFFSCREEN_CLASSES[overlayBelow][side],
				!unstyled && [
					'ms-scheme ms-font-base',
					DIALOG_BG,
					PANEL_BORDER_COLOR,
					PAGE_FACING_BORDER_CLASSES[side],
					THIN_SCROLLBAR_SCOPE,
					INNER_EDGE_RADIUS_CLASSES[side][radius ?? 'family'],
					'ms-side-panel-transition',
				],
				panelClassName
			)}
			{...slotAttribute('side-panel')}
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
		</aside>
	);
}
