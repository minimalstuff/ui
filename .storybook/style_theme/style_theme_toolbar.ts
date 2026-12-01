import type React from 'react';

import { applyStyleTheme } from '#storybook/style_theme/apply_style_theme.ts';
import {
	type DeriveSetting,
	type StyleTheme,
} from '#storybook/style_theme/style_theme.ts';

const STYLE_THEME_TOOLBAR_ITEMS: { value: StyleTheme; title: string }[] = [
	{ value: 'default', title: 'Style: default' },
	{ value: 'probe', title: 'Style: probe' },
	{ value: 'warm', title: 'Style: warm and round' },
	{ value: 'compact', title: 'Style: compact and angular' },
];

const DERIVE_TOOLBAR_ITEMS: { value: DeriveSetting; title: string }[] = [
	{ value: 'on', title: 'derive.css: loaded' },
	{ value: 'off', title: 'derive.css: not loaded' },
];

export const styleThemeGlobalTypes = {
	styleTheme: {
		name: 'Style theme',
		description:
			'Style theme of the whole docs: the library default, the probe theme or an example theme',
		toolbar: {
			title: 'Style theme',
			icon: 'beaker' as const,
			items: STYLE_THEME_TOOLBAR_ITEMS,
			dynamicTitle: true,
		},
	},
	styleDerive: {
		name: 'derive.css',
		description:
			'Whether derive.css loads with an example theme, which computes the hover, tint and text colours from its base colours. Without it an example theme leaves the derived colours stock, so mismatched colours are expected',
		toolbar: {
			title: 'derive.css',
			icon: 'switchalt' as const,
			items: DERIVE_TOOLBAR_ITEMS,
			dynamicTitle: true,
		},
	},
};

type StyleThemeGlobals = {
	globals: { styleTheme?: unknown; styleDerive?: unknown };
};

export function styleThemeDecorator(
	Story: () => React.ReactElement,
	context: StyleThemeGlobals
): React.ReactElement {
	applyStyleTheme({
		theme: context.globals.styleTheme,
		derive: context.globals.styleDerive,
	});
	return Story();
}
