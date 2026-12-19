import clsx from 'clsx';
import { type ComponentPropsWithRef, type ReactNode, useId } from 'react';

import { slotAttribute } from '#components/shared/ui_slot';
import { type SidebarSectionDefaults } from '#components/sidebar/sidebar_section_defaults';
import { SidebarSectionTitle } from '#components/sidebar/sidebar_section_title';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type SidebarSectionProps = Omit<
	ComponentPropsWithRef<'div'>,
	'title' | 'children'
> & {
	/** Names the group. Once the sidebar is collapsed it is hidden and a line takes its place. */
	title: ReactNode;
	/** `SidebarLink`s, `SidebarButton`s or content of your own. */
	children: ReactNode;
} & SidebarSectionDefaults;

export type { SidebarSectionDefaults } from '#components/sidebar/sidebar_section_defaults';

/** A titled group of entries of a `Sidebar`. `ref` and every other prop reach its `div`. */
export function SidebarSection(
	sidebarSectionProps: Readonly<SidebarSectionProps>
) {
	const {
		title,
		children,
		unstyled = false,
		className,
		titleClassName,
		...groupProps
	} = useComponentDefaults<typeof sidebarSectionProps>(
		'SidebarSection',
		sidebarSectionProps
	);
	const titleId = useId();

	return (
		<div
			{...groupProps}
			role="group"
			aria-labelledby={titleId}
			className={clsx(!unstyled && 'ms-pt-1', className)}
			{...slotAttribute('sidebar-section')}
		>
			<SidebarSectionTitle
				id={titleId}
				unstyled={unstyled}
				className={titleClassName}
			>
				{title}
			</SidebarSectionTitle>
			{children}
		</div>
	);
}
