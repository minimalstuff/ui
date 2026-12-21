type StyleTheme = 'default' | 'probe' | 'warm' | 'compact';

type DeriveSetting = 'on' | 'off';

/** The style theme and whether derive.css loads with it. */
export type StyleThemeSelection = {
	readonly theme: StyleTheme;
	readonly derive: DeriveSetting;
};
