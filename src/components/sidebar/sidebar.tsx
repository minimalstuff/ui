import { useMemo } from 'react';

import { SidebarAppearanceContext } from '#components/sidebar/sidebar_appearance_context';
import { SidebarColumn } from '#components/sidebar/sidebar_column';
import { SidebarOverlay } from '#components/sidebar/sidebar_overlay';
import type { SidebarProps } from '#components/sidebar/sidebar_props';
import { useReportCollapsedMode } from '#components/sidebar/use_report_collapsed_mode';
import { useSidebarContext } from '#components/sidebar/use_sidebar_context';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { SidebarProps } from '#components/sidebar/sidebar_props';
export type { SidebarCollapsedMode } from '#components/sidebar/sidebar_collapsed_mode';
export type { SidebarDefaults } from '#components/sidebar/sidebar_defaults';
export type { SidebarOverlayBelow } from '#components/sidebar/sidebar_overlay_below';
export type { SidebarRailSize } from '#components/sidebar/sidebar_rail_size';
export type { SidebarSide } from '#components/sidebar/sidebar_side';

/**
 * A navigation column whose content is yours, shown and hidden by a
 * `SidebarToggle`. Put it in a flex row next to `<main>`, inside a
 * `SidebarProvider`: from the provider's `overlayBelow` breakpoint up it is a
 * sticky column of the page, below it it opens over the page as a drawer,
 * which closes on a link click, on Escape and on a click outside. A collapsed
 * column stays mounted: with `collapsed="hidden"` it is out of reach of the
 * keyboard and of screen readers, with `icons` or `rail` it narrows and its
 * `SidebarLink`, `SidebarButton` and `SidebarMenu` entries stay usable. Free
 * content is clipped there but keeps the keyboard: hide or adapt what you can
 * focus in it, with `useSidebar().isCollapsed`.
 * Give `onWidthChange` to let users resize the column.
 */
export function Sidebar(sidebarProps: Readonly<SidebarProps>) {
	const {
		collapsed = 'hidden',
		collapsedTooltips = true,
		railSize = 'md',
		side = 'left',
		as = 'nav',
		unstyled = false,
		...restProps
	} = useComponentDefaults<typeof sidebarProps>('Sidebar', sidebarProps);
	const { isOverlay } = useSidebarContext();
	useReportCollapsedMode(collapsed);
	const resolvedProps = { ...restProps, side, as, unstyled };
	const appearance = useMemo(
		() => ({
			collapsedMode: collapsed,
			railSize,
			side,
			hasCollapsedTooltips: collapsedTooltips,
		}),
		[collapsed, railSize, side, collapsedTooltips]
	);

	return (
		<SidebarAppearanceContext value={appearance}>
			<SidebarColumn {...resolvedProps} />
			{isOverlay && <SidebarOverlay {...resolvedProps} />}
		</SidebarAppearanceContext>
	);
}
