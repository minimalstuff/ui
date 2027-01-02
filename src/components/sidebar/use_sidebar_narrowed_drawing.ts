import { type SidebarNarrowedDrawing } from '#components/sidebar/sidebar_collapsed_mode';
import { useSidebarAppearance } from '#components/sidebar/use_sidebar_appearance';
import { useSidebarNarrowedMode } from '#components/sidebar/use_sidebar_narrowed_mode';

/** The drawing of the narrowed column, `null` when it is not narrowed. */
export function useSidebarNarrowedDrawing(): SidebarNarrowedDrawing | null {
	const narrowedMode = useSidebarNarrowedMode();
	const { railSize } = useSidebarAppearance();
	if (narrowedMode === 'rail' && railSize === 'sm') return 'rail-sm';
	return narrowedMode;
}
