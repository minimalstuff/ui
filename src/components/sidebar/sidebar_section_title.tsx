import clsx from 'clsx';
import type { ReactNode } from 'react';

import { SURFACE_BORDER } from '#components/shared/surface_tokens';
import { slotAttribute } from '#components/shared/ui_slot';
import { useSidebarNarrowedMode } from '#components/sidebar/use_sidebar_narrowed_mode';

type SidebarSectionTitleProps = {
	id: string;
	unstyled: boolean;
	className?: string;
	children: ReactNode;
};

/** @internal the title of a section, a separator line once the column is narrowed. */
export function SidebarSectionTitle({
	id,
	unstyled,
	className,
	children,
}: Readonly<SidebarSectionTitleProps>) {
	const isNarrowed = useSidebarNarrowedMode() !== null;

	return (
		<>
			{isNarrowed && (
				<div
					aria-hidden="true"
					className={clsx(
						!unstyled && [
							'ms-mx-1.5 ms-mt-1 ms-mb-2 ms-border-t',
							SURFACE_BORDER,
						]
					)}
					{...slotAttribute('sidebar-section-separator')}
				/>
			)}
			<div
				id={id}
				className={clsx(
					isNarrowed
						? 'ms-sr-only'
						: [
								'ms-truncate',
								!unstyled &&
									'ms-px-2 ms-pt-1.5 ms-pb-0.5 ms-text-xs ms-font-semibold ms-text-ink-subtle',
							],
					className
				)}
				{...slotAttribute('sidebar-section-title')}
			>
				{children}
			</div>
		</>
	);
}
