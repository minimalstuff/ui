import 'virtual:ms-library-stylesheet';
import 'virtual:ms-consumer-stylesheet';
import '#storybook/dark_canvas.css';

import type { Preview } from '@storybook/react-vite';
import { MINIMAL_VIEWPORTS } from 'storybook/viewport';

import { modalRootDecorator } from '#storybook/modal_root_decorator';
import { DEFAULT_MOTION_MODE } from '#storybook/motion/index';
import { motionDecorator, motionGlobalTypes } from '#storybook/motion/toolbar';
import { styleCheckDecorator } from '#storybook/style_check/style_check_decorator.ts';
import { applyStoredStyleTheme } from '#storybook/style_theme/apply_style_theme.ts';
import {
	getStoredDeriveSetting,
	getStoredStyleTheme,
} from '#storybook/style_theme/style_theme_storage.ts';
import {
	styleThemeDecorator,
	styleThemeGlobalTypes,
} from '#storybook/style_theme/style_theme_toolbar.ts';
import { getThemePreference } from '#storybook/theme/index';
import { ThemedDocsContainer } from '#storybook/theme/themed_docs_container';
import {
	themeClassDecorator,
	themeGlobalTypes,
} from '#storybook/theme/toolbar';

applyStoredStyleTheme();

const preview: Preview = {
	globalTypes: {
		...themeGlobalTypes,
		...styleThemeGlobalTypes,
		...motionGlobalTypes,
	},
	initialGlobals: {
		theme: getThemePreference(),
		styleTheme: getStoredStyleTheme(),
		styleDerive: getStoredDeriveSetting(),
		motion: DEFAULT_MOTION_MODE,
	},
	decorators: [
		themeClassDecorator,
		styleThemeDecorator,
		motionDecorator,
		modalRootDecorator,
		styleCheckDecorator,
	],
	parameters: {
		options: {
			storySort: {
				order: [
					'Overview',
					'Theme reference',
					'Changelog',
					'Next docs',
					'Stable docs',
					'*',
				],
			},
		},
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		a11y: {
			test: 'error',
		},
		docs: {
			container: ThemedDocsContainer,
		},
		viewport: {
			options: MINIMAL_VIEWPORTS,
		},
	},
};

export default preview;
