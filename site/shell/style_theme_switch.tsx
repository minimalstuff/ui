import { SegmentedControl } from '#components/segmented_control/segmented_control';
import { SITE_THEMES, type SiteTheme } from '#site/theme/site_theme.ts';
import { useSiteTheme } from '#site/theme/use_site_theme.ts';

const THEME_LABELS: Readonly<Record<SiteTheme, string>> = {
	default: 'Default',
	warm: 'Warm',
	compact: 'Compact',
};

const OPTIONS = SITE_THEMES.map((theme) => ({
	value: theme,
	label: THEME_LABELS[theme],
}));

export function StyleThemeSwitch() {
	const { theme, setTheme } = useSiteTheme();

	return (
		<SegmentedControl
			legend="Style theme"
			hideLegend
			options={OPTIONS}
			value={theme}
			onChange={setTheme}
		/>
	);
}
