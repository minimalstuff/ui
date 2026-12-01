import { type Radius } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import {
	type TabsOrientation,
	type TabsVariant,
} from '#components/tabs/tabs_styles';

/** The props of `Tabs` that `UIProvider` can set for every tab set below it. */
export type TabsDefaults = {
	variant?: TabsVariant;
	/**
	 * Direction the tabs are laid out in. `vertical` stacks the tablist beside
	 * the panel and navigates with ArrowDown/ArrowUp instead of
	 * ArrowRight/ArrowLeft. Give the root a height (e.g. `className="min-h-0
	 * flex-1"` in a fixed-height parent) and the tablist and panel scroll
	 * independently. Defaults to `horizontal`.
	 */
	orientation?: TabsOrientation;
	size?: ControlSize;
	/**
	 * Only visibly rounds the `segmented` variant's track and tabs. The `line`
	 * variant has no filled surface to round, so radius is a no-op there.
	 * Absent, it reads the `tag` family (`--ms-radius-tag`).
	 */
	radius?: Radius;
	/** Stretches the tabs across the tablist. A no-op when `orientation` is `vertical`. */
	fullWidth?: boolean;
	unstyled?: boolean;
	animated?: boolean;
	className?: string;
	tabListClassName?: string;
	panelClassName?: string;
	/** Class on every tab button. */
	tabClassName?: string;
};
