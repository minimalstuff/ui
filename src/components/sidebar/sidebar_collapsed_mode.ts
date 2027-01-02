/**
 * What is left of the sidebar once it is collapsed: `icons` keeps its entries as
 * icons, `rail` keeps them as icons above their label, as in a `NavRail`, and
 * `hidden` removes it from view.
 */
export type SidebarCollapsedMode = 'icons' | 'rail' | 'hidden';

/** The modes that keep the column, narrower. */
export type SidebarNarrowedMode = Exclude<SidebarCollapsedMode, 'hidden'>;

/** How a narrowed column draws: the `sm` rail has a drawing of its own. */
export type SidebarNarrowedDrawing = SidebarNarrowedMode | 'rail-sm';
