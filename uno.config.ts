import presetIcons from '@unocss/preset-icons';
import type { Theme } from '@unocss/preset-wind4';
import { defineConfig, presetWind4, type Variant } from 'unocss';

import { buildTokenPreflight } from '#theme/build_token_preflight.ts';
import { isolatePresetRules } from '#theme/isolate_preset_rules.ts';
import { LIBRARY_ANIMATION } from '#theme/library_animation.ts';
import { LIBRARY_COLORS } from '#theme/library_colors.ts';
import { libraryPostprocess } from '#theme/library_postprocess.ts';
import { TOKEN_MANIFEST } from '#theme/token_manifest.ts';
import { withLibraryPreflights } from '#theme/with_library_preflights.ts';

const LIBRARY_CLASS_PREFIX = 'ms-';

const isLibraryBuild = process.env.VITE_BUILD_LIB === '1';
const isBuiltStylesheetMode = process.env.MS_STORY_CSS === 'dist';
const LIBRARY_SOURCES = ['src/**/*.{ts,tsx}'];
const NON_LIBRARY_SOURCES = [
	/\.(css|postcss|sass|scss|less|stylus|styl)($|\?)/,
	/\.stories\.tsx?($|\?)/,
	/\.test\.tsx?($|\?)/,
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

const TOAST_OFFSET_TOP =
	'var(--ms-toast-offset-top,calc(1rem_+_env(safe-area-inset-top)))';
const TOAST_OFFSET_BOTTOM =
	'var(--ms-toast-offset-bottom,calc(1rem_+_env(safe-area-inset-bottom)))';
const SHEET_AVAILABLE_HEIGHT =
	'calc(100dvh_-_var(--ms-keyboard-inset,0px)_-_env(safe-area-inset-top))';
const TOASTER_ITEM_CLOSED = 'data-[state=closed]:opacity-0';
const TOASTER_ITEM_SLIDE_LEFT =
	'sm:motion-safe:data-[state=closed]:-translate-x-4';
const TOASTER_ITEM_SLIDE_RIGHT =
	'sm:motion-safe:data-[state=closed]:translate-x-4';
const TOASTER_ITEM_SLIDE_UP =
	'sm:motion-safe:data-[state=closed]:-translate-y-2';
const TOASTER_ITEM_SLIDE_DOWN =
	'sm:motion-safe:data-[state=closed]:translate-y-2';
const TOASTER_ITEM_PHONE_TOP =
	'max-sm:motion-safe:data-[state=closed]:-translate-y-2';
const TOASTER_ITEM_PHONE_BOTTOM =
	'max-sm:motion-safe:data-[state=closed]:translate-y-2';

/**
 * `SidePanel` shortcuts for one breakpoint: below it the panel is fixed over
 * the page and slides, from it up the panel is a sticky column in the page
 * flow and appears and disappears instantly.
 */
function buildSidePanelShortcuts(breakpoint: string): Record<string, string> {
	return {
		[`ms-side-panel-layout-${breakpoint}`]: `fixed inset-y-0 z-40 shadow-2xl ${breakpoint}:sticky ${breakpoint}:top-0 ${breakpoint}:bottom-auto ${breakpoint}:z-auto ${breakpoint}:h-dvh ${breakpoint}:flex-none ${breakpoint}:shadow-none`,
		[`ms-side-panel-edge-right-${breakpoint}`]: `right-0 ${breakpoint}:right-auto`,
		[`ms-side-panel-edge-left-${breakpoint}`]: `left-0 ${breakpoint}:left-auto`,
		[`ms-side-panel-offscreen-right-${breakpoint}`]: `translate-x-full ${breakpoint}:translate-x-0 motion-reduce:translate-x-0`,
		[`ms-side-panel-offscreen-left-${breakpoint}`]: `-translate-x-full ${breakpoint}:translate-x-0 motion-reduce:translate-x-0`,
		[`ms-side-panel-closed-${breakpoint}`]: `${breakpoint}:data-[state=closed]:hidden motion-reduce:data-[state=closed]:invisible`,
	};
}

/**
 * Library-namespaced `ms-*` shortcuts hold every base + media-variant
 * combination. A consumer stylesheet loaded after `style.css` never generates
 * `ms-*` classes, so it cannot override the media rule at equal specificity.
 */
const LIBRARY_SHORTCUTS: Record<string, string> = {
	'ms-scheme': 'ms-[color-scheme:var(--ms-color-scheme)]',
	'ms-drawer-width-sm': 'w-full sm:w-[22.5rem]',
	'ms-drawer-width-md': 'w-full sm:w-[26.25rem]',
	'ms-drawer-width-lg': 'w-full sm:w-[32.5rem]',
	'ms-drawer-offscreen-right': 'translate-x-full motion-reduce:translate-x-0',
	'ms-drawer-offscreen-left': '-translate-x-full motion-reduce:translate-x-0',
	'ms-drawer-transition':
		'transition-transform duration-200 ease-out motion-reduce:transition-none',
	'ms-bottom-sheet-height-auto': `max-h-[min(var(--ms-sheet-height,85svh),${SHEET_AVAILABLE_HEIGHT})]`,
	'ms-bottom-sheet-height-fixed': `h-[var(--ms-sheet-height,85svh)] max-h-[${SHEET_AVAILABLE_HEIGHT}]`,
	'ms-bottom-sheet-expanded':
		'h-[calc(100dvh_-_var(--ms-keyboard-inset,0px))] max-h-none pt-[env(safe-area-inset-top)]',
	'ms-bottom-sheet-offscreen': 'translate-y-full motion-reduce:translate-y-0',
	'ms-bottom-sheet-transition':
		'[interpolate-size:allow-keywords] [transition-property:translate,height] duration-200 ease-out motion-reduce:transition-none',
	'ms-modal-backdrop-padding':
		'pt-[calc(0.5rem_+_env(safe-area-inset-top))] pr-[calc(0.5rem_+_env(safe-area-inset-right))] pb-[calc(0.5rem_+_env(safe-area-inset-bottom))] pl-[calc(0.5rem_+_env(safe-area-inset-left))] sm:pt-[calc(3rem_+_env(safe-area-inset-top))] sm:pb-[calc(3rem_+_env(safe-area-inset-bottom))] lg:pt-[calc(5rem_+_env(safe-area-inset-top))] lg:pb-[calc(5rem_+_env(safe-area-inset-bottom))]',
	'ms-button-press':
		'interactive:active:scale-[0.95] motion-reduce:interactive:active:scale-100',
	'ms-spinner-animated': 'motion-reduce:hidden',
	'ms-spinner-static': 'hidden motion-reduce:inline-block',
	'ms-modal-panel-closed':
		'opacity-0 scale-95 translate-y-1 motion-reduce:scale-100 motion-reduce:translate-y-0',
	'ms-floating-panel-scroll':
		'max-h-[var(--ms-floating-max-height)] overflow-y-auto overscroll-contain',
	'ms-menu-surface-closed': 'scale-95 opacity-0 motion-reduce:scale-100',
	'ms-tooltip-enter-top':
		'data-[state=closed]:translate-y-1 motion-reduce:data-[state=closed]:translate-y-0',
	'ms-tooltip-enter-bottom':
		'data-[state=closed]:-translate-y-1 motion-reduce:data-[state=closed]:translate-y-0',
	'ms-tooltip-enter-left':
		'data-[state=closed]:translate-x-1 motion-reduce:data-[state=closed]:translate-x-0',
	'ms-tooltip-enter-right':
		'data-[state=closed]:-translate-x-1 motion-reduce:data-[state=closed]:translate-x-0',
	'ms-switch-thumb-transition':
		'transition duration-200 ease-in-out motion-reduce:transition-none',
	'ms-toaster': 'fixed z-[60] pointer-events-none max-sm:inset-x-0 max-sm:px-4',
	'ms-toaster-bottom': `bottom-[${TOAST_OFFSET_BOTTOM}] max-sm:[body:has([data-phone-layout=sheet][data-state=open])_&]:bottom-auto max-sm:[body:has([data-phone-layout=sheet][data-state=open])_&]:top-[${TOAST_OFFSET_TOP}] [body:has([data-bottom-sheet][data-state=open])_&]:bottom-auto [body:has([data-bottom-sheet][data-state=open])_&]:top-[${TOAST_OFFSET_TOP}]`,
	'ms-toaster-top': `top-[${TOAST_OFFSET_TOP}]`,
	'ms-toaster-region-height': `max-h-[calc(100dvh_-_${TOAST_OFFSET_TOP}_-_${TOAST_OFFSET_BOTTOM})]`,
	'ms-toaster-left':
		'sm:left-[calc(1rem_+_env(safe-area-inset-left))] sm:w-[22rem]',
	'ms-toaster-right':
		'sm:right-[calc(1rem_+_env(safe-area-inset-right))] sm:w-[22rem]',
	'ms-toaster-center': 'sm:left-1/2 sm:-translate-x-1/2 sm:w-[22rem]',
	'ms-toaster-item-transition':
		'transition duration-150 ease-out motion-reduce:transition-opacity',
	'ms-toaster-item-top-left': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_LEFT} ${TOASTER_ITEM_PHONE_TOP}`,
	'ms-toaster-item-top-center': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_UP} ${TOASTER_ITEM_PHONE_TOP}`,
	'ms-toaster-item-top-right': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_RIGHT} ${TOASTER_ITEM_PHONE_TOP}`,
	'ms-toaster-item-bottom-left': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_LEFT} ${TOASTER_ITEM_PHONE_BOTTOM}`,
	'ms-toaster-item-bottom-center': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_DOWN} ${TOASTER_ITEM_PHONE_BOTTOM}`,
	'ms-toaster-item-bottom-right': `${TOASTER_ITEM_CLOSED} ${TOASTER_ITEM_SLIDE_RIGHT} ${TOASTER_ITEM_PHONE_BOTTOM}`,
	'ms-toast-timer-bar': 'animate-ms-toast-timer motion-reduce:hidden',
	'ms-modal-height-fixed':
		'h-[calc(100vh_-_4rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))] sm:h-[min(40rem,calc(100vh_-_10rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom)))]',
	'ms-modal-sheet-backdrop':
		'items-end p-0 sm:items-start sm:pl-[calc(0.5rem_+_env(safe-area-inset-left))] sm:pr-[calc(0.5rem_+_env(safe-area-inset-right))] sm:pt-[calc(3rem_+_env(safe-area-inset-top))] sm:pb-[calc(3rem_+_env(safe-area-inset-bottom))] lg:pt-[calc(5rem_+_env(safe-area-inset-top))] lg:pb-[calc(5rem_+_env(safe-area-inset-bottom))]',
	'ms-modal-sheet-size-sm': 'max-w-none sm:max-w-md',
	'ms-modal-sheet-size-md': 'max-w-none sm:max-w-lg',
	'ms-modal-sheet-size-lg': 'max-w-none sm:max-w-2xl',
	'ms-modal-sheet-size-xl': 'max-w-none sm:max-w-4xl',
	'ms-modal-sheet-radius-none': 'rounded-none',
	'ms-modal-sheet-radius-sm': 'rounded-t-sm rounded-b-none sm:rounded-sm',
	'ms-modal-sheet-radius-md': 'rounded-t-md rounded-b-none sm:rounded-md',
	'ms-modal-sheet-radius-lg': 'rounded-t-lg rounded-b-none sm:rounded-lg',
	'ms-modal-sheet-radius-xl': 'rounded-t-xl rounded-b-none sm:rounded-xl',
	'ms-modal-sheet-radius-full': 'rounded-t-full rounded-b-none sm:rounded-full',
	'ms-modal-sheet-panel':
		'max-sm:max-h-[85svh] max-sm:pb-[env(safe-area-inset-bottom)]',
	'ms-modal-sheet-height-fixed': 'max-sm:h-[85svh]',
	'ms-modal-sheet-closed':
		'opacity-0 scale-95 translate-y-1 max-sm:scale-100 max-sm:motion-safe:translate-y-full motion-reduce:scale-100 motion-reduce:translate-y-0',
	'ms-modal-max-height':
		'max-h-[calc(100vh_-_4rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))] sm:max-h-[calc(100vh_-_10rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))]',
	'ms-side-panel-transition':
		'transition-transform duration-200 ease-out motion-reduce:transition-none',
	...buildSidePanelShortcuts('lg'),
	...buildSidePanelShortcuts('xl'),
};

export default defineConfig<Theme>({
	mergeSelectors: false,
	shortcuts: LIBRARY_SHORTCUTS,
	extendTheme: (theme) => {
		theme.colors = { ...LIBRARY_COLORS };
		theme.animation = { ...LIBRARY_ANIMATION };
	},
	variants: [interactiveVariant],
	postprocess: [libraryPostprocess],
	preflights: [
		{ layer: 'theme', getCSS: () => buildTokenPreflight(TOKEN_MANIFEST) },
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
		presetIcons({
			prefix: `${LIBRARY_CLASS_PREFIX}i-`,
			cdn: 'https://esm.sh/',
		}),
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
