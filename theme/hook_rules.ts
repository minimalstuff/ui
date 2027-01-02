import type { Rule } from 'unocss';

import { LISTED_TOKENS } from '#theme/listed_tokens.ts';
import { MissingHookFallbackError } from '#theme/missing_hook_fallback_error.ts';

/**
 * A property that reads a hook. The fallback is the one of the manifest
 * unless the component keeps a value of its own (a Modal without a title
 * pads its body by 6 steps, a SidePanel keeps its 1px border).
 */
type HookDeclaration = readonly [
	property: string,
	hook: string,
	fallback?: string,
	upperBound?: string,
	addend?: string,
];

type HookRuleDefinition = readonly [
	className: string,
	declarations: readonly HookDeclaration[],
];

const SIDE_PANEL_BORDER_WIDTH = 'var(--ms-border-width)';
const SIDE_PANEL_BORDER_COLOR = 'var(--ms-color-border)';
const SIDE_PANEL_WIDTH_SM = '22.5rem';
const SIDE_PANEL_WIDTH_MD = '26.25rem';
const SIDE_PANEL_WIDTH_LG = '32.5rem';
const FINE_SIDEBAR_RAIL_WIDTH = 'calc(var(--ms-spacing) * 19)';
const UNTITLED_MODAL_PADDING_TOP = 'calc(var(--ms-spacing) * 6)';
const MODAL_MAX_HEIGHT_FROM_SM =
	'calc(100vh - calc(var(--ms-spacing) * 40) - env(safe-area-inset-top) - env(safe-area-inset-bottom))';

/** What a left safe area wider than the rail padding adds to its width, so the items keep theirs. */
const NAV_RAIL_SAFE_AREA_EXCESS =
	'max(0px, calc(env(safe-area-inset-left) - var(--ms-spacing)))';

const NOTICE_TONES = ['info', 'success', 'warning', 'danger'] as const;

/**
 * A notice colours its icon and its outline with one hook, which falls back to
 * the ink of the tone.
 */
function buildNoticeToneDefinitions(tone: string): HookRuleDefinition[] {
	const accent = `var(--ms-notice-color, var(--ms-color-${tone}-ink))`;
	return [
		[
			`ms-notice-accent-${tone}`,
			[['color', '--ms-notice-color', `var(--ms-color-${tone}-ink)`]],
		],
		[
			`ms-notice-border-${tone}`,
			[
				[
					'border-color',
					'--ms-notice-border-color',
					`color-mix(in oklab, ${accent} 45%, transparent)`,
				],
			],
		],
	];
}

const BADGE_COLORS = [
	'primary',
	'neutral',
	'danger',
	'success',
	'warning',
	'info',
] as const;

type BadgeTone = readonly [
	variant: string,
	background: string,
	text: string,
	border: string,
];

function listBadgeTones(color: string): readonly BadgeTone[] {
	const fill = `var(--ms-color-${color})`;
	const soft = `var(--ms-color-${color}-soft)`;
	const ink = `var(--ms-color-${color}-ink)`;
	const outline = `var(--ms-color-${color}-border)`;
	return [
		['solid', fill, `var(--ms-color-on-${color})`, 'transparent'],
		['outline', 'transparent', ink, outline],
		['subtle', soft, ink, 'transparent'],
	];
}

/**
 * A badge reads its three colour hooks in every colour and variant, each one
 * falling back to the token of that combination.
 */
function buildBadgeToneDefinitions(color: string): HookRuleDefinition[] {
	return listBadgeTones(color).map(([variant, background, text, border]) => [
		`ms-badge-${variant}-${color}`,
		[
			['background-color', '--ms-badge-bg', background],
			['color', '--ms-badge-color', text],
			['border-color', '--ms-badge-border-color', border],
		],
	]);
}

/** A rail has the width of a `NavRail`, a `sm` one is thinner with the same hook. Each edge adds its own safe area, which the content pads. */
function listNarrowedSidebarWidths(): readonly HookRuleDefinition[] {
	const hooks = [
		['icons', '--ms-sidebar-icons-width'],
		['rail', '--ms-nav-rail-width'],
		['rail-sm', '--ms-nav-rail-width', FINE_SIDEBAR_RAIL_WIDTH],
	] as const;
	return hooks.flatMap(([mode, hook, fallback]) =>
		['left', 'right'].map((side): HookRuleDefinition => [
			`ms-sidebar-${mode}-width-${side}`,
			[['width', hook, fallback, undefined, `env(safe-area-inset-${side})`]],
		])
	);
}

const HOOK_RULE_DEFINITIONS: readonly HookRuleDefinition[] = [
	['ms-dialog-bg', [['background-color', '--ms-dialog-bg']]],
	// The small screen drawer of `Sidebar` keeps the surface of its column.
	[
		'ms-dialog-bg-sidebar',
		[['background-color', '--ms-dialog-bg', 'var(--ms-color-surface)']],
	],
	['ms-dialog-border-color', [['border-color', '--ms-dialog-border-color']]],
	[
		'ms-dialog-border-color-panel',
		[['border-color', '--ms-dialog-border-color', SIDE_PANEL_BORDER_COLOR]],
	],
	['ms-dialog-border', [['border-width', '--ms-dialog-border-width']]],
	['ms-dialog-border-top', [['border-top-width', '--ms-dialog-border-width']]],
	[
		'ms-dialog-border-left',
		[['border-left-width', '--ms-dialog-border-width']],
	],
	[
		'ms-dialog-border-right',
		[['border-right-width', '--ms-dialog-border-width']],
	],
	[
		'ms-dialog-border-left-panel',
		[
			[
				'border-left-width',
				'--ms-dialog-border-width',
				SIDE_PANEL_BORDER_WIDTH,
			],
		],
	],
	[
		'ms-dialog-border-right-panel',
		[
			[
				'border-right-width',
				'--ms-dialog-border-width',
				SIDE_PANEL_BORDER_WIDTH,
			],
		],
	],
	[
		'ms-dialog-header',
		[
			['padding-inline', '--ms-dialog-padding-x'],
			['padding-top', '--ms-dialog-padding-top'],
		],
	],
	[
		'ms-dialog-content',
		[
			['padding-inline', '--ms-dialog-padding-x'],
			['padding-bottom', '--ms-dialog-padding-bottom'],
			['color', '--ms-dialog-content-color'],
		],
	],
	[
		'ms-dialog-content-untitled',
		[['padding-top', '--ms-dialog-padding-top', UNTITLED_MODAL_PADDING_TOP]],
	],
	[
		'ms-dialog-footer',
		[
			['padding-inline', '--ms-dialog-footer-padding-x'],
			['padding-block', '--ms-dialog-footer-padding-y'],
			['border-color', '--ms-dialog-footer-border-color'],
		],
	],
	['ms-floating-bg', [['background-color', '--ms-floating-bg']]],
	['ms-floating-border', [['border-color', '--ms-floating-border-color']]],
	['ms-card-bg', [['background-color', '--ms-card-bg']]],
	['ms-card-border', [['border-color', '--ms-card-border-color']]],
	[
		'ms-card-backdrop',
		[
			['-webkit-backdrop-filter', '--ms-card-backdrop-filter'],
			['backdrop-filter', '--ms-card-backdrop-filter'],
		],
	],
	[
		'ms-nav-rail-width',
		[
			[
				'width',
				'--ms-nav-rail-width',
				undefined,
				undefined,
				NAV_RAIL_SAFE_AREA_EXCESS,
			],
		],
	],
	['ms-nav-rail-bg', [['background-color', '--ms-nav-rail-bg']]],
	['ms-nav-rail-border', [['border-color', '--ms-nav-rail-border-color']]],
	[
		'ms-nav-rail-backdrop',
		[
			['-webkit-backdrop-filter', '--ms-nav-rail-backdrop-filter'],
			['backdrop-filter', '--ms-nav-rail-backdrop-filter'],
		],
	],
	['ms-nav-rail-active-color', [['color', '--ms-nav-rail-active-color']]],
	[
		'ms-nav-rail-active-pill',
		[['background-color', '--ms-nav-rail-active-pill-bg']],
	],
	['ms-tab-bar-bg', [['background-color', '--ms-tab-bar-bg']]],
	['ms-tab-bar-border', [['border-color', '--ms-tab-bar-border-color']]],
	[
		'ms-tab-bar-backdrop',
		[
			['-webkit-backdrop-filter', '--ms-tab-bar-backdrop-filter'],
			['backdrop-filter', '--ms-tab-bar-backdrop-filter'],
		],
	],
	['ms-tab-bar-active-color', [['color', '--ms-tab-bar-active-color']]],
	[
		'ms-tab-bar-active-pill',
		[['background-color', '--ms-tab-bar-active-pill-bg']],
	],
	[
		'ms-kbd',
		[
			['background-color', '--ms-kbd-bg'],
			['color', '--ms-kbd-color'],
			['border-width', '--ms-kbd-border-width'],
			['border-color', '--ms-kbd-border-color'],
			['font-family', '--ms-kbd-font-family'],
			['font-weight', '--ms-kbd-font-weight'],
			['text-transform', '--ms-kbd-text-transform'],
		],
	],
	['ms-kbd-radius', [['border-radius', '--ms-kbd-radius']]],
	[
		'ms-kbd-text-xs',
		[['font-size', '--ms-kbd-font-size', 'var(--ms-font-size-xs)']],
	],
	[
		'ms-kbd-text-sm',
		[['font-size', '--ms-kbd-font-size', 'var(--ms-font-size-sm)']],
	],
	[
		'ms-kbd-text-base',
		[['font-size', '--ms-kbd-font-size', 'var(--ms-font-size-base)']],
	],
	[
		'ms-notice',
		[
			['background-color', '--ms-notice-bg'],
			['-webkit-backdrop-filter', '--ms-notice-backdrop-filter'],
			['backdrop-filter', '--ms-notice-backdrop-filter'],
		],
	],
	...NOTICE_TONES.flatMap(buildNoticeToneDefinitions),
	...BADGE_COLORS.flatMap(buildBadgeToneDefinitions),
	['ms-tabs-active-color', [['color', '--ms-tabs-active-color']]],
	['ms-tabs-idle-color', [['color', '--ms-tabs-idle-color']]],
	[
		'ms-tabs-indicator-color',
		[['background-color', '--ms-tabs-indicator-color']],
	],
	['ms-button-font-weight', [['font-weight', '--ms-button-font-weight']]],
	['ms-theme-toggle-light', [['color', '--ms-theme-toggle-light-color']]],
	['ms-theme-toggle-dark', [['color', '--ms-theme-toggle-dark-color']]],
	['ms-theme-toggle-system', [['color', '--ms-theme-toggle-system-color']]],
	[
		'ms-side-panel-width-sm',
		[['width', '--ms-side-panel-width-sm', SIDE_PANEL_WIDTH_SM]],
	],
	[
		'ms-side-panel-width-md',
		[['width', '--ms-side-panel-width-md', SIDE_PANEL_WIDTH_MD]],
	],
	[
		'ms-side-panel-width-lg',
		[['width', '--ms-side-panel-width-lg', SIDE_PANEL_WIDTH_LG]],
	],
	['ms-sidebar-width', [['width', '--ms-sidebar-width']]],
	...listNarrowedSidebarWidths(),
	['ms-modal-width', [['width', '--ms-modal-width']]],
	[
		'ms-modal-max-width-sm',
		[['max-width', '--ms-modal-max-width-sm', undefined, '100%']],
	],
	[
		'ms-modal-max-width-md',
		[['max-width', '--ms-modal-max-width-md', undefined, '100%']],
	],
	[
		'ms-modal-max-width-lg',
		[['max-width', '--ms-modal-max-width-lg', undefined, '100%']],
	],
	[
		'ms-modal-max-width-xl',
		[['max-width', '--ms-modal-max-width-xl', undefined, '100%']],
	],
	['ms-modal-max-height-phone', [['max-height', '--ms-modal-max-height']]],
	[
		'ms-modal-max-height-wide',
		[['max-height', '--ms-modal-max-height', MODAL_MAX_HEIGHT_FROM_SM]],
	],
];

function bound(value: string, upperBound: string | undefined): string {
	return upperBound === undefined ? value : `min(${value}, ${upperBound})`;
}

function extend(value: string, addend: string | undefined): string {
	return addend === undefined ? value : `calc(${value} + ${addend})`;
}

function readFallback(hook: string, override: string | undefined): string {
	if (override !== undefined) return override;
	const fallback = LISTED_TOKENS.find(({ name }) => name === hook)?.fallback;
	if (fallback === undefined) throw new MissingHookFallbackError(hook);
	return fallback;
}

function buildHookRule([
	className,
	declarations,
]: Readonly<HookRuleDefinition>): Rule {
	return [
		className,
		Object.fromEntries(
			declarations.map(([property, hook, fallback, upperBound, addend]) => [
				property,
				extend(
					bound(`var(${hook}, ${readFallback(hook, fallback)})`, upperBound),
					addend
				),
			])
		),
	];
}

/**
 * Utilities that read a component hook: `var(--ms-<hook>, <fallback>)`. A
 * hook is never declared by the stylesheet, so the fallback resolves on the
 * element itself and follows a local override of the token it points at.
 */
export const HOOK_RULES: readonly Rule[] =
	HOOK_RULE_DEFINITIONS.map(buildHookRule);
