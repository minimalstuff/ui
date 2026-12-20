export const TONES = [
	'primary',
	'neutral',
	'info',
	'success',
	'warning',
	'danger',
] as const;

type ColorPair = {
	readonly role: string;
	readonly label: string;
	readonly onRole: string;
};

export const SELECTION_PAIRS: readonly ColorPair[] = [
	{ role: 'selected', label: 'Selected', onRole: 'on-selected' },
	{ role: 'highlight', label: 'Highlight', onRole: 'on-highlight' },
	{
		role: 'surface-inverse',
		label: 'Inverse surface',
		onRole: 'on-surface-inverse',
	},
	...[1, 2, 3, 4, 5, 6].map((position) => ({
		role: `avatar-${position}`,
		label: `Avatar ${position}`,
		onRole: `on-avatar-${position}`,
	})),
];

export const SINGLE_ROLES = [
	'surface',
	'surface-overlay',
	'ink',
	'border',
	'focus',
	'backdrop',
] as const;

export const RADIUS_STEP_TOKENS = [
	'--ms-radius-sm',
	'--ms-radius-md',
	'--ms-radius-lg',
	'--ms-radius-xl',
] as const;

/** Rem values of the radius scale steps sm, md, lg and xl. */
export const RADIUS_PRESETS: Readonly<
	Record<string, readonly [number, number, number, number]>
> = {
	None: [0, 0, 0, 0],
	Small: [0.125, 0.25, 0.375, 0.5],
	Default: [0.25, 0.375, 0.5, 0.75],
	Large: [0.375, 0.625, 0.875, 1.25],
	Round: [0.625, 1, 1.25, 1.75],
};

export const RADIUS_FAMILIES = [
	'control',
	'selector',
	'item',
	'floating',
	'panel',
	'dialog',
	'tag',
	'mark',
	'pill',
	'edge',
] as const;

export const RADIUS_FAMILY_CHOICES: Readonly<Record<string, string>> = {
	Square: 'var(--ms-radius-none)',
	Small: 'var(--ms-radius-sm)',
	Medium: 'var(--ms-radius-md)',
	Large: 'var(--ms-radius-lg)',
	'Extra large': 'var(--ms-radius-xl)',
	Full: 'calc(infinity * 1px)',
};

export const DENSITY_PRESETS: Readonly<Record<string, number>> = {
	Compact: 0.2125,
	Snug: 0.2312,
	Default: 0.25,
	Relaxed: 0.275,
};

export const FONT_CHOICES: Readonly<Record<string, string>> = {
	Inherit: 'inherit',
	Sans: 'system-ui, sans-serif',
	Serif: 'Georgia, serif',
	Mono: 'ui-monospace, monospace',
};

export const SHADOW_ROLES = ['raised', 'floating', 'dialog'] as const;

/** A preset gives every shadow role one value, used in both modes. An empty value is the stock one. */
export const SHADOW_PRESETS: Readonly<
	Record<string, Readonly<Record<(typeof SHADOW_ROLES)[number], string>>>
> = {
	None: { raised: 'none', floating: 'none', dialog: 'none' },
	Soft: {
		raised: '0 1px 2px 0 rgb(0 0 0 / 0.06)',
		floating: '0 4px 8px -2px rgb(0 0 0 / 0.08)',
		dialog: '0 12px 24px -8px rgb(0 0 0 / 0.15)',
	},
	Stock: { raised: '', floating: '', dialog: '' },
	Strong: {
		raised: '0 2px 4px 0 rgb(0 0 0 / 0.2), 0 1px 2px -1px rgb(0 0 0 / 0.2)',
		floating:
			'0 20px 25px -5px rgb(0 0 0 / 0.25), 0 8px 10px -6px rgb(0 0 0 / 0.2)',
		dialog: '0 35px 70px -12px rgb(0 0 0 / 0.5)',
	},
};

export const FONT_SIZE_STEPS = ['xs', 'sm', 'base', 'lg', 'xl'] as const;

export const DURATION_TOKENS = [
	['--ms-duration-instant', 'Press feedback', 0, 300],
	['--ms-duration-fast', 'Menus and tooltips', 0, 500],
	['--ms-duration-normal', 'Dialogs, fields and tabs', 0, 600],
	['--ms-duration-slow', 'Tab panel enter', 0, 800],
] as const;

/** The curve of `--ms-ease-out` then of `--ms-ease-in-out`; an empty value is the stock one. */
export const EASING_CHOICES: Readonly<
	Record<string, readonly [string, string]>
> = {
	Stock: ['', ''],
	Linear: ['linear', 'linear'],
	Snappy: ['cubic-bezier(0.2, 0, 0, 1)', 'cubic-bezier(0.2, 0, 0, 1)'],
	Bouncy: [
		'cubic-bezier(0.34, 1.56, 0.64, 1)',
		'cubic-bezier(0.34, 1.56, 0.64, 1)',
	],
};

export const ICON_KEYS = [
	'close',
	'loading',
	'check',
	'search',
	'chevron-left',
	'chevron-right',
	'chevron-down',
	'copy',
	'expand',
	'collapse',
	'help',
	'info',
	'success',
	'warning',
	'danger',
	'checkbox-check',
	'checkbox-indeterminate',
	'select-chevron',
	'loading-dots',
	'theme-light',
	'theme-dark',
	'theme-system',
] as const;
