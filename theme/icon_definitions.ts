/** An icon taken from an Iconify collection of the `@iconify-json/*` packages. */
type CollectionIcon = {
	readonly key: string;
	readonly collection: 'mdi' | 'tabler' | 'svg-spinners';
	readonly name: string;
};

/** An icon the library draws itself: the body of an SVG on a square viewBox, drawn with `currentColor`. */
type DrawnIcon = {
	readonly key: string;
	readonly viewBoxSize: number;
	readonly body: string;
};

export type IconDefinition = CollectionIcon | DrawnIcon;

const CHECKBOX_STROKE = "fill='none' stroke='currentColor' stroke-width='2.5'";
const SELECT_CHEVRON_STROKE =
	"fill='none' stroke='currentColor' stroke-width='1.5'";

/**
 * Every icon of the library, by the key of its `--ms-icon-<key>` token. The
 * first group is the contract of spec 4.10; `loading-dots` and the three
 * `theme-*` keys are the icons the library also draws (the animated spinner
 * and the ThemeToggle states).
 */
export const ICON_DEFINITIONS: readonly IconDefinition[] = [
	{ key: 'close', collection: 'mdi', name: 'close' },
	{ key: 'loading', collection: 'mdi', name: 'loading' },
	{ key: 'check', collection: 'mdi', name: 'check' },
	{ key: 'search', collection: 'mdi', name: 'magnify' },
	{ key: 'chevron-left', collection: 'mdi', name: 'chevron-left' },
	{ key: 'chevron-right', collection: 'mdi', name: 'chevron-right' },
	{ key: 'chevron-down', collection: 'mdi', name: 'chevron-down' },
	{ key: 'copy', collection: 'mdi', name: 'content-copy' },
	{ key: 'expand', collection: 'mdi', name: 'fullscreen' },
	{ key: 'collapse', collection: 'mdi', name: 'fullscreen-exit' },
	{ key: 'sidebar', collection: 'tabler', name: 'layout-sidebar' },
	{ key: 'help', collection: 'mdi', name: 'help-circle' },
	{ key: 'info', collection: 'mdi', name: 'information-outline' },
	{ key: 'success', collection: 'mdi', name: 'check-circle-outline' },
	{ key: 'warning', collection: 'mdi', name: 'alert-outline' },
	{ key: 'danger', collection: 'mdi', name: 'alert-circle-outline' },
	{
		key: 'spinner-ring',
		viewBoxSize: 24,
		body: "<path d='M12 2a10 10 0 1 1-10 10' fill='none' stroke='currentColor' stroke-width='2.5' stroke-linecap='round'/>",
	},
	{
		key: 'checkbox-check',
		viewBoxSize: 12,
		body: `<polyline points='2 6 5 9 10 3' ${CHECKBOX_STROKE} stroke-linecap='round' stroke-linejoin='round'/>`,
	},
	{
		key: 'checkbox-indeterminate',
		viewBoxSize: 12,
		body: `<line x1='2.5' y1='6' x2='9.5' y2='6' ${CHECKBOX_STROKE} stroke-linecap='round'/>`,
	},
	{
		key: 'select-chevron',
		viewBoxSize: 20,
		body: `<path d='M6 8l4 4 4-4' ${SELECT_CHEVRON_STROKE} stroke-linecap='round' stroke-linejoin='round'/>`,
	},
	{ key: 'loading-dots', collection: 'svg-spinners', name: '3-dots-fade' },
	{ key: 'theme-light', collection: 'tabler', name: 'sun' },
	{ key: 'theme-dark', collection: 'tabler', name: 'moon-stars' },
	{ key: 'theme-system', collection: 'tabler', name: 'device-desktop' },
];
