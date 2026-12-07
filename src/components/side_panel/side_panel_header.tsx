import clsx from 'clsx';
import type { ReactNode, RefObject } from 'react';

import { IconButtonBase } from '#components/icon_button/icon_button_base';
import { DIALOG_HEADER_PADDING } from '#components/shared/dialog_styles';
import { ACTIVE_ITEM_FOCUS_OUTLINE } from '#components/shared/focus_styles';
import { slotAttribute } from '#components/shared/ui_slot';
import type { SidePanelSide } from '#components/side_panel/side_panel_styles';
import { DEFAULT_COLLAPSE_PANEL_LABEL } from '#components/ui_provider/ui_labels';
import { useLabels } from '#components/ui_provider/use_labels';

const COLLAPSE_ICONS: Record<SidePanelSide, string> = {
	right: 'ms-icon-chevron-right',
	left: 'ms-icon-chevron-left',
};

type SidePanelHeaderProps = {
	titleId: string;
	headingRef: RefObject<HTMLHeadingElement | null>;
	title: ReactNode;
	actions: ReactNode;
	side: SidePanelSide;
	onCollapse: () => void;
	collapseLabel: string | undefined;
	collapseIcon: string | undefined;
	unstyled: boolean;
	className?: string;
	collapseButtonClassName?: string;
};

/** @internal the title row (heading, actions and collapse button) of `SidePanel`, not part of the public API. */
export function SidePanelHeader({
	titleId,
	headingRef,
	title,
	actions,
	side,
	onCollapse,
	collapseLabel,
	collapseIcon,
	unstyled,
	className,
	collapseButtonClassName,
}: Readonly<SidePanelHeaderProps>) {
	const labels = useLabels();
	const collapseAriaLabel =
		collapseLabel ?? labels.collapsePanel ?? DEFAULT_COLLAPSE_PANEL_LABEL;

	return (
		<div
			className={clsx(
				'ms-flex ms-items-center ms-justify-between ms-flex-shrink-0',
				!unstyled && ['ms-gap-3', DIALOG_HEADER_PADDING],
				className
			)}
			{...slotAttribute('side-panel-header')}
		>
			<h2
				ref={headingRef}
				id={titleId}
				tabIndex={-1}
				className={clsx(
					'ms-min-w-0 ms-flex-1',
					!unstyled && ACTIVE_ITEM_FOCUS_OUTLINE,
					!unstyled &&
						'ms-text-heading ms-font-heading ms-tracking-heading ms-text-ink'
				)}
				{...slotAttribute('side-panel-title')}
			>
				{title}
			</h2>
			{actions}
			{unstyled ? (
				<IconButtonBase
					icon={collapseIcon ?? COLLAPSE_ICONS[side]}
					onClick={onCollapse}
					aria-label={collapseAriaLabel}
					className={clsx('ms-min-h-6 ms-min-w-6', collapseButtonClassName)}
					slotName="side-panel-collapse"
					unstyled
				/>
			) : (
				<IconButtonBase
					icon={collapseIcon ?? COLLAPSE_ICONS[side]}
					onClick={onCollapse}
					aria-label={collapseAriaLabel}
					variant="subtle"
					size="sm"
					radius="full"
					className={clsx('-ms-mr-1', collapseButtonClassName)}
					slotName="side-panel-collapse"
				/>
			)}
		</div>
	);
}
