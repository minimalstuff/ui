import clsx from 'clsx';
import { type ReactNode, type RefObject } from 'react';

import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import { slotAttribute } from '#components/shared/ui_slot';
import { type SidebarNarrowedDrawing } from '#components/sidebar/sidebar_collapsed_mode';
import type { ResolvedSidebarProps } from '#components/sidebar/sidebar_props';
import {
	FINE_RAIL_SECTION_CLASSES,
	HEADER_CLASSES,
	NARROWED_CONTENT_CLASSES,
	SCROLL_SHADOW_CLASSES,
	SECTION_CLASSES,
} from '#components/sidebar/sidebar_styles';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';
import { useSidebarRemovalFocus } from '#components/sidebar/use_sidebar_removal_focus';

type SidebarColumnSectionsProps = Pick<
	ResolvedSidebarProps,
	| 'label'
	| 'header'
	| 'footer'
	| 'headerClassName'
	| 'contentClassName'
	| 'footerClassName'
	| 'unstyled'
> & {
	children: ReactNode;
	columnRef: RefObject<HTMLElement | null>;
	hasFocusRef: RefObject<boolean>;
	/** `true` when the column is collapsed out of view. */
	isHidden: boolean;
	/** `null` unless the column is collapsed to icons or to a rail. */
	narrowedDrawing: SidebarNarrowedDrawing | null;
	/** Keeps the scrollbar clear of a resize handle on the right edge. */
	hasEndHandle: boolean;
};

/** @internal the header, the scrolling content and the pinned footer of the column. */
export function SidebarColumnSections({
	label,
	header,
	footer,
	children,
	headerClassName,
	contentClassName,
	footerClassName,
	unstyled,
	hasEndHandle,
	columnRef,
	hasFocusRef,
	isHidden,
	narrowedDrawing,
}: Readonly<SidebarColumnSectionsProps>) {
	const { sidebarId } = useSidebarContext();
	const { ref, scrollableProps, focusClassName } = useKeyboardScrollRegion({
		label,
		isInert: isHidden,
	});
	useSidebarRemovalFocus(
		() => (hasFocusRef.current ? columnRef.current : null),
		sidebarId
	);
	const isFineRail = narrowedDrawing === 'rail-sm';
	const paddings = isFineRail ? FINE_RAIL_SECTION_CLASSES : SECTION_CLASSES;

	return (
		<>
			{header && (
				<div
					className={clsx(
						HEADER_CLASSES,
						!unstyled && paddings.header,
						headerClassName
					)}
					{...slotAttribute('sidebar-header')}
				>
					{header}
				</div>
			)}
			<div
				ref={ref}
				{...scrollableProps}
				className={clsx(
					'ms-flex-1 ms-overflow-y-auto ms-min-h-0',
					!unstyled && paddings.content,
					hasEndHandle && ['ms-mr-1', !unstyled && '!ms-pr-1'],
					narrowedDrawing !== null && NARROWED_CONTENT_CLASSES,
					isFineRail && !unstyled && SCROLL_SHADOW_CLASSES,
					focusClassName,
					contentClassName
				)}
				{...slotAttribute('sidebar-content')}
			>
				{children}
			</div>
			{footer && (
				<div
					className={clsx(
						'ms-flex-shrink-0',
						!unstyled && paddings.footer,
						footerClassName
					)}
					{...slotAttribute('sidebar-footer')}
				>
					{footer}
				</div>
			)}
		</>
	);
}
