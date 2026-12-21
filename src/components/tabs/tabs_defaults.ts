import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import {
	type TabsOrientation,
	type TabsVariant,
} from '#components/tabs/tabs_styles';

/** The props of `Tabs` that `UIProvider` can set for every tab set below it. */
export type TabsDefaults = {
	/** Visual style of the tab list: `line` underlines the selected tab, `segmented` fills it inside a track. */
	variant?: TabsVariant;
	/**
	 * Direction the tabs are laid out in. `vertical` stacks the tablist beside
	 * the panel and navigates with ArrowDown/ArrowUp instead of
	 * ArrowRight/ArrowLeft. Give the root a height (e.g. `className="min-h-0
	 * flex-1"` in a fixed-height parent) and the tablist and panel scroll
	 * independently. Defaults to `horizontal`.
	 */
	orientation?: TabsOrientation;
	/** Size of the tabs. */
	size?: ControlSize;
	/**
	 * Only visibly rounds the `segmented` variant's track and tabs. The `line`
	 * variant has no filled surface to round, so radius is a no-op there.
	 * Absent, it reads the `tag` family (`--ms-radius-tag`).
	 */
	radius?: Radius;
	/** Stretches the tabs across the tablist. A no-op when `orientation` is `vertical`. */
	fullWidth?: boolean;
	/** Strips the tab list, tab and panel styling. Style them through the class props. */
	unstyled?: boolean;
	/** Animates the sliding indicator and the panel transition. Defaults to `true`. */
	animated?: boolean;
	/** Class on the root wrapper. */
	className?: string;
	/** Class on the tab list. */
	tabListClassName?: string;
	/** Class on the tab panel. */
	panelClassName?: string;
	/** Class on every tab button. */
	tabClassName?: string;
};
