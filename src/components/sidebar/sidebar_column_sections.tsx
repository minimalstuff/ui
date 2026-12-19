import clsx from 'clsx';
import { type ReactNode, type RefObject } from 'react';

import { useKeyboardScrollRegion } from '#components/modal/use_keyboard_scroll_region';
import { slotAttribute } from '#components/shared/ui_slot';
import type { ResolvedSidebarProps } from '#components/sidebar/sidebar_props';
import {
	CONTENT_PADDING_CLASSES,
	FOOTER_STYLE_CLASSES,
	HEADER_CLASSES,
	HEADER_PADDING_CLASSES,
	NARROWED_CONTENT_CLASSES,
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
	/** `true` when the column is collapsed to icons or to a rail. */
	isNarrowed: boolean;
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
	isNarrowed,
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

	return (
		<>
			{header && (
				<div
					className={clsx(
						HEADER_CLASSES,
						!unstyled && HEADER_PADDING_CLASSES,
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
					!unstyled && CONTENT_PADDING_CLASSES,
					hasEndHandle && ['ms-mr-1', !unstyled && '!ms-pr-1'],
					isNarrowed && NARROWED_CONTENT_CLASSES,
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
						!unstyled && FOOTER_STYLE_CLASSES,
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
