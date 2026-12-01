import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { addons } from 'storybook/manager-api';

import {
	isDeriveSetting,
	isStyleTheme,
} from '#storybook/style_theme/style_theme.ts';
import {
	storeDeriveSetting,
	storeStyleTheme,
} from '#storybook/style_theme/style_theme_storage.ts';
import {
	getThemePreference,
	isThemePreference,
	storeThemePreference,
} from '#storybook/theme/index';
import { getManagerTheme } from '#storybook/theme/manager_theme';

const THEME_SYNC_ADDON_ID = 'minimalstuff/theme-sync';

type GlobalsUpdatedPayload = {
	globals: { theme?: unknown; styleTheme?: unknown; styleDerive?: unknown };
};

addons.setConfig({ theme: getManagerTheme(getThemePreference()) });

addons.register(THEME_SYNC_ADDON_ID, (api) => {
	api.on(GLOBALS_UPDATED, ({ globals }: GlobalsUpdatedPayload) => {
		if (isStyleTheme(globals.styleTheme)) storeStyleTheme(globals.styleTheme);
		if (isDeriveSetting(globals.styleDerive)) {
			storeDeriveSetting(globals.styleDerive);
		}
		if (!isThemePreference(globals.theme)) return;
		storeThemePreference(globals.theme);
		api.setOptions({ theme: getManagerTheme(globals.theme) });
	});
});
