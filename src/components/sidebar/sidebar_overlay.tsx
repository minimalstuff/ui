import clsx from 'clsx';
import { type MouseEvent } from 'react';

import { DrawerDialog } from '#components/drawer/drawer_dialog';
import { slotAttribute } from '#components/shared/ui_slot';
import { useExitMount } from '#components/shared/use_exit_mount';
import { isLinkClick } from '#components/sidebar/is_link_click';
import type { ResolvedSidebarProps } from '#components/sidebar/sidebar_props';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';
import { useSidebarRemovalFocus } from '#components/sidebar/use_sidebar_removal_focus';

/** @internal `Sidebar` below the breakpoint: a drawer, closed by its own controls and by the links inside. */
export function SidebarOverlay({
	as: Landmark,
	side,
	unstyled,
	label,
	children,
	header,
	footer,
	radius,
	headerClassName,
	contentClassName,
	footerClassName,
	overlayClassName,
	backdropClassName,
	closeButtonClassName,
}: Readonly<ResolvedSidebarProps>) {
	const { isOverlayOpen, close, sidebarId } = useSidebarContext();
	const { isMounted, completeExit } = useExitMount(isOverlayOpen);
	useSidebarRemovalFocus(() => {
		const dialog = document.getElementById(sidebarId);
		return dialog?.contains(document.activeElement) ? dialog : null;
	}, sidebarId);

	if (!isMounted) return null;

	const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
		if (isLinkClick(event)) close();
	};
	const pinnedFooter = footer ? (
		<div
			onClick={closeOnLinkClick}
			className={clsx('ms-min-w-0 ms-flex-1', footerClassName)}
			{...slotAttribute('sidebar-footer')}
		>
			{footer}
		</div>
	) : undefined;

	return (
		<DrawerDialog
			slotPrefix="sidebar-overlay"
			sizeClassName="ms-sidebar-overlay-width"
			backgroundClassName="ms-dialog-bg-sidebar"
			headerClassName={unstyled ? undefined : 'ms-sidebar-overlay-header'}
			className={unstyled ? undefined : 'ms-sidebar-overlay-body'}
			footerClassName={unstyled ? undefined : 'ms-sidebar-overlay-footer'}
			panelId={sidebarId}
			title={label}
			side={side}
			radius={radius}
			panelClassName={overlayClassName}
			backdropClassName={backdropClassName}
			closeButtonClassName={closeButtonClassName}
			unstyled={unstyled}
			footer={pinnedFooter}
			dismissible
			isEnded={!isOverlayOpen}
			onExitComplete={completeExit}
			onDismiss={close}
		>
			<Landmark aria-label={label} onClick={closeOnLinkClick}>
				{header && (
					<div
						className={clsx(!unstyled && 'ms-mb-2', headerClassName)}
						{...slotAttribute('sidebar-header')}
					>
						{header}
					</div>
				)}
				<div className={contentClassName} {...slotAttribute('sidebar-content')}>
					{children}
				</div>
			</Landmark>
		</DrawerDialog>
	);
}
