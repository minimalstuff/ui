import { SidePanelAside } from '#components/side_panel/side_panel_aside';
import type { SidePanelProps } from '#components/side_panel/side_panel_props';
import { useSidePanelMounted } from '#components/side_panel/use_side_panel_mounted';

export type { SidePanelProps } from '#components/side_panel/side_panel_props';
export type {
	SidePanelOverlayBelow,
	SidePanelSide,
	SidePanelSize,
} from '#components/side_panel/side_panel_styles';

/**
 * A non-modal panel docked to one side of the page, such as an assistant or a
 * details column. Unlike `Drawer` it has no backdrop, no focus trap and no
 * scroll lock: the page stays usable beside it. It renders in place as an
 * `<aside>` (a `complementary` landmark named by its title). From the
 * `overlayBelow` breakpoint up it is a sticky column of the layout, so put it
 * in a flex row next to `<main>` and the page reflows; below it, it is fixed
 * over the page and slides in. It unmounts after its exit, so keep its open
 * state in your own store.
 */
export function SidePanel({
	isOpen,
	side = 'right',
	size = 'md',
	overlayBelow = 'xl',
	radius = 'none',
	...panelProps
}: Readonly<SidePanelProps>) {
	const isMounted = useSidePanelMounted(isOpen);

	if (!isMounted) return null;

	return (
		<SidePanelAside
			{...panelProps}
			isOpen={isOpen}
			side={side}
			size={size}
			overlayBelow={overlayBelow}
			radius={radius}
		/>
	);
}
