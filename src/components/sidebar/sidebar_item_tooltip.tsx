import { type ReactElement, type ReactNode, useContext } from 'react';

import { SidebarAppearanceContext } from '#components/sidebar/sidebar_appearance_context';
import { useSidebarNarrowedMode } from '#components/sidebar/use_sidebar_narrowed_mode';
import { TooltipBase } from '#components/tooltip/tooltip_base';

type SidebarItemTooltipProps = {
	label: ReactNode;
	isDisabled?: boolean;
	unstyled: boolean;
	/** The link or the button of the entry. */
	children: ReactElement;
};

/**
 * @internal the label of an entry reduced to its icon, on hover and focus. It is
 * visual only, the entry being named by its own hidden label, and always wraps
 * the entry so that collapsing the column does not mount it again.
 */
export function SidebarItemTooltip({
	label,
	isDisabled = false,
	unstyled,
	children,
}: Readonly<SidebarItemTooltipProps>) {
	const { side, hasCollapsedTooltips } = useContext(SidebarAppearanceContext);
	const isShownAsIcon = useSidebarNarrowedMode() === 'icons';

	return (
		<TooltipBase
			content={label}
			position={side === 'left' ? 'right' : 'left'}
			disabled={isDisabled || !isShownAsIcon || !hasCollapsedTooltips}
			describeChild={false}
			unstyled={unstyled}
			className="ms-min-w-0 ms-flex-1"
			// The sticky column stacks under the page: a tooltip left inside it would too.
			portalContainer={typeof document === 'undefined' ? null : document.body}
		>
			{children}
		</TooltipBase>
	);
}
