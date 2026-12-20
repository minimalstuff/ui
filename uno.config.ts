import type { Theme } from '@unocss/preset-wind4';
import { globSync } from 'node:fs';
import { defineConfig, presetWind4, type Variant } from 'unocss';

import { BORDER_FOCUS_RULES } from '#theme/border_focus_rules.ts';
import { buildTokenPreflight } from '#theme/build_token_preflight.ts';
import { buildUnRegistrations } from '#theme/build_un_registrations.ts';
import { EFFECT_RULES } from '#theme/effect_rules.ts';
import { HOOK_RULES } from '#theme/hook_rules.ts';
import { ICON_LAYER, ICON_RULES } from '#theme/icon_rules.ts';
import { ICON_SIZE_RULES } from '#theme/icon_size_rules.ts';
import { isolatePresetRules } from '#theme/isolate_preset_rules.ts';
import { LIBRARY_ANIMATION } from '#theme/library_animation.ts';
import { LIBRARY_COLORS } from '#theme/library_colors.ts';
import { libraryPostprocess } from '#theme/library_postprocess.ts';
import { LIBRARY_RADIUS_FAMILIES } from '#theme/library_radius_families.ts';
import { LIBRARY_SHORTCUTS } from '#theme/library_shortcuts.ts';
import { MOTION_RULES } from '#theme/motion_rules.ts';
import { SHADOW_RULES } from '#theme/shadow_rules.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import { TYPOGRAPHY_RULES } from '#theme/typography_rules.ts';
import { withLibraryPreflights } from '#theme/with_library_preflights.ts';

const LIBRARY_CLASS_PREFIX = 'ms-';

const isLibraryBuild = process.env.VITE_BUILD_LIB === '1';
const isBuiltStylesheetMode = process.env.MS_STORY_CSS === 'dist';
const LIBRARY_SOURCES = ['src/**/*.{ts,tsx}'];
const NON_LIBRARY_SOURCES = [
	/\.(css|postcss|sass|scss|less|stylus|styl)($|\?)/,
	/\.stories\.tsx?($|\?)/,
	/\.test\.tsx?($|\?)/,
	/\.(?:docs|example)\.tsx($|\?)/,
	'src/overview/**',
];

const INTERACTIVE_VARIANT_PREFIX = 'interactive:';

/**
 * `interactive:` applies a utility only while the element is neither natively
 * disabled nor `aria-disabled="true"` (e.g. a loading button that stays focusable).
 */
const interactiveVariant: Variant = (matcher) => {
	if (!matcher.startsWith(INTERACTIVE_VARIANT_PREFIX)) return matcher;
	return {
		matcher: matcher.slice(INTERACTIVE_VARIANT_PREFIX.length),
		selector: (selector) => `${selector}:enabled:not([aria-disabled="true"])`,
	};
};

/** A running dev server reloads the config when one of the files it is built from changes. */
const CONFIG_DEPENDENCIES = globSync('theme/**/*.ts', {
	exclude: ['**/*.test.ts'],
});

export default defineConfig<Theme>({
	configDeps: CONFIG_DEPENDENCIES,
	mergeSelectors: false,
	shortcuts: LIBRARY_SHORTCUTS,
	rules: [
		...BORDER_FOCUS_RULES,
		...SHADOW_RULES,
		...TYPOGRAPHY_RULES,
		...EFFECT_RULES,
		...MOTION_RULES,
		...ICON_RULES,
		...ICON_SIZE_RULES,
		...HOOK_RULES,
	],
	layers: { [ICON_LAYER]: -30 },
	extendTheme: (theme) => {
		theme.colors = { ...LIBRARY_COLORS };
		theme.animation = { ...LIBRARY_ANIMATION };
		theme.radius = { ...theme.radius, ...LIBRARY_RADIUS_FAMILIES };
	},
	variants: [interactiveVariant],
	postprocess: [libraryPostprocess],
	preflights: [
		{ layer: 'theme', getCSS: () => buildTokenPreflight(TOKEN_MANIFEST) },
		{ layer: 'properties', getCSS: buildUnRegistrations },
	],
	presets: [
		withLibraryPreflights(
			isolatePresetRules(
				presetWind4({
					dark: 'class',
					prefix: LIBRARY_CLASS_PREFIX,
					preflights: { theme: false },
				})
			)
		),
	],
	/**
	 * Only the library's own sources feed this generator: stories and
	 * Storybook scaffolding use the consumer config (`.storybook/`), and in
	 * `MS_STORY_CSS=dist` mode the stylesheet comes from `dist` instead.
	 */
	content: {
		filesystem: isLibraryBuild || isBuiltStylesheetMode ? [] : LIBRARY_SOURCES,
		pipeline: isBuiltStylesheetMode
			? false
			: { include: LIBRARY_SOURCES, exclude: NON_LIBRARY_SOURCES },
	},
});
