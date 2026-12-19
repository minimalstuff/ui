import clsx from 'clsx';
import type { ReactNode } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';
import { useSidebarNarrowedMode } from '#components/sidebar/use_sidebar_narrowed_mode';

type SidebarItemRowProps = {
	actions?: ReactNode;
	unstyled: boolean;
	children: ReactNode;
};

/** @internal one entry of the sidebar, with its controls beside it: a link or a button cannot hold them. */
export function SidebarItemRow({
	actions,
	unstyled,
	children,
}: Readonly<SidebarItemRowProps>) {
	const isNarrowed = useSidebarNarrowedMode() !== null;

	return (
		<div
			className={clsx(
				'ms-flex ms-min-w-0 ms-items-center',
				!unstyled && 'ms-gap-1 ms-py-0.25'
			)}
			{...slotAttribute('sidebar-item')}
		>
			{children}
			{actions && (
				<div
					className={clsx(
						'ms-shrink-0 ms-items-center',
						isNarrowed ? 'ms-hidden' : 'ms-flex'
					)}
					{...slotAttribute('sidebar-item-actions')}
				>
					{actions}
				</div>
			)}
		</div>
	);
}
