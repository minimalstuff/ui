import { type ReactElement, type ReactNode } from 'react';

import { isLabelCut } from '#components/sidebar/is_label_cut';
import { useSidebarAppearance } from '#components/sidebar/use_sidebar_appearance';
import { useSidebarNarrowedDrawing } from '#components/sidebar/use_sidebar_narrowed_drawing';
import { TooltipBase } from '#components/tooltip/tooltip_base';

type SidebarItemTooltipProps = {
	label: ReactNode;
	isDisabled?: boolean;
	unstyled: boolean;
	/** The link or the button of the entry. */
	children: ReactElement;
};

/**
 * @internal the label of an entry reduced to its icon, or cut on a `sm` rail, on
 * hover and focus. It is visual only, the entry being named by its own label,
 * and always wraps the entry so that collapsing the column does not mount it
 * again.
 */
export function SidebarItemTooltip({
	label,
	isDisabled = false,
	unstyled,
	children,
}: Readonly<SidebarItemTooltipProps>) {
	const { side, hasCollapsedTooltips } = useSidebarAppearance();
	const drawing = useSidebarNarrowedDrawing();
	const isFineRail = drawing === 'rail-sm';
	const hasTooltip = drawing === 'icons' || isFineRail;

	return (
		<TooltipBase
			content={label}
			position={side === 'left' ? 'right' : 'left'}
			disabled={isDisabled || !hasTooltip || !hasCollapsedTooltips}
			shouldOpen={isFineRail ? isLabelCut : undefined}
			isWrapping={isFineRail}
			describeChild={false}
			// The only full visible label of the entry: the pointer can reach it (WCAG 1.4.13).
			hoverable
			unstyled={unstyled}
			className="ms-min-w-0 ms-flex-1"
			// The sticky column stacks under the page: a tooltip left inside it would too.
			portalContainer={typeof document === 'undefined' ? null : document.body}
		>
			{children}
		</TooltipBase>
	);
}
