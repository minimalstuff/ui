import { useState } from 'react';

import { useExitMount } from '#components/shared/use_exit_mount';
import { SidePanelAside } from '#components/side_panel/side_panel_aside';
import type { SidePanelProps } from '#components/side_panel/side_panel_props';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { SidePanelProps } from '#components/side_panel/side_panel_props';
export type { SidePanelDefaults } from '#components/side_panel/side_panel_defaults';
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
 * in a flex row next to `<main>` and the page reflows as the column widens;
 * below it, it is fixed over the page and slides in. A panel already open on
 * the first render takes its column at once. It unmounts after its exit, so
 * keep its open state in your own store.
 */
export function SidePanel(sidePanelProps: Readonly<SidePanelProps>) {
	const {
		isOpen,
		side = 'right',
		size = 'md',
		overlayBelow = 'xl',
		...panelProps
	} = useComponentDefaults('SidePanel', sidePanelProps);
	const { isMounted, completeExit } = useExitMount(isOpen);
	const [isOpenSinceMount, setIsOpenSinceMount] = useState(isOpen);

	if (!isOpen && isOpenSinceMount) setIsOpenSinceMount(false);

	if (!isMounted) return null;

	return (
		<SidePanelAside
			{...panelProps}
			isOpen={isOpen}
			isOpenSinceMount={isOpenSinceMount}
			onExitComplete={completeExit}
			side={side}
			size={size}
			overlayBelow={overlayBelow}
		/>
	);
}
