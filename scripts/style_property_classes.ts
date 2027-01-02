export type StylePropertyClass =
	| 'color'
	| 'radius'
	| 'border-width'
	| 'shadow'
	| 'spacing'
	| 'typography'
	| 'motion'
	| 'effect'
	| 'dimension'
	| 'structure';

type PropertyClassEntry = {
	readonly propertyClass: StylePropertyClass;
	readonly names: readonly string[];
	readonly patterns: readonly RegExp[];
};

const SIDES = '(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?';

/**
 * The classification of spec 9.1: every property the stylesheet sets belongs
 * to exactly one class, and the class decides which values it may take. A
 * property that is in none of them fails the check, so a new utility cannot
 * bring a style value in unnoticed.
 */
const PROPERTY_CLASS_ENTRIES: readonly PropertyClassEntry[] = [
	{
		propertyClass: 'color',
		names: [
			'color',
			'background-color',
			'background',
			'outline-color',
			'text-decoration-color',
			'caret-color',
			'accent-color',
			'fill',
			'stroke',
			'scrollbar-color',
			'border-color',
			'--un-ring-color',
			'--un-ring-offset-color',
			'--un-shadow-color',
			'--un-inset-shadow-color',
			'--un-inset-ring-color',
		],
		patterns: [new RegExp(`^border-${SIDES}-color$`)],
	},
	{
		propertyClass: 'radius',
		names: ['border-radius'],
		patterns: [
			/^border-(?:top|bottom)-(?:left|right)-radius$/,
			/^border-(?:start|end)-(?:start|end)-radius$/,
		],
	},
	{
		propertyClass: 'border-width',
		names: [
			'border-width',
			'outline-width',
			'outline-offset',
			'outline',
			'--un-ring-offset-width',
		],
		patterns: [new RegExp(`^border-${SIDES}-width$`)],
	},
	{
		propertyClass: 'shadow',
		names: [
			'box-shadow',
			'--un-shadow',
			'--un-inset-shadow',
			'--un-ring-shadow',
			'--un-inset-ring-shadow',
			'--un-ring-offset-shadow',
		],
		patterns: [],
	},
	{
		propertyClass: 'spacing',
		names: ['padding', 'margin', 'gap', 'row-gap', 'column-gap'],
		patterns: [
			new RegExp(`^padding-${SIDES}$`),
			new RegExp(`^margin-${SIDES}$`),
			/^gap-(?:row|column)$/,
		],
	},
	{
		propertyClass: 'typography',
		names: [
			'font',
			'font-family',
			'font-size',
			'font-weight',
			'font-style',
			'font-feature-settings',
			'font-variation-settings',
			'line-height',
			'letter-spacing',
			'text-transform',
			'--un-font-weight',
			'--un-leading',
			'--un-tracking',
		],
		patterns: [],
	},
	{
		propertyClass: 'motion',
		names: [
			'transition',
			'transition-duration',
			'transition-timing-function',
			'transition-delay',
			'animation',
			'animation-duration',
			'animation-timing-function',
			'animation-delay',
			'animation-name',
			'animation-iteration-count',
			'scale',
			'translate',
			'rotate',
			'transform',
			'--un-ease',
			'--un-duration',
			'--un-translate-x',
			'--un-translate-y',
			'--un-translate-z',
			'--un-scale-x',
			'--un-scale-y',
			'--un-scale-z',
		],
		patterns: [],
	},
	{
		propertyClass: 'effect',
		names: [
			'opacity',
			'backdrop-filter',
			'-webkit-backdrop-filter',
			'filter',
			'mask-image',
			'-webkit-mask-image',
			'--un-url',
			'background-image',
			'--un-backdrop-blur',
			'--un-backdrop-brightness',
			'--un-backdrop-contrast',
			'--un-backdrop-grayscale',
			'--un-backdrop-hue-rotate',
			'--un-backdrop-invert',
			'--un-backdrop-opacity',
			'--un-backdrop-saturate',
			'--un-backdrop-sepia',
		],
		patterns: [],
	},
	{
		propertyClass: 'dimension',
		names: [
			'width',
			'height',
			'min-width',
			'min-height',
			'max-width',
			'max-height',
			'inline-size',
			'block-size',
			'min-inline-size',
			'min-block-size',
			'max-inline-size',
			'max-block-size',
		],
		patterns: [],
	},
	{
		propertyClass: 'structure',
		names: [
			'display',
			'position',
			'inset',
			'top',
			'right',
			'bottom',
			'left',
			'z-index',
			'overflow',
			'overflow-x',
			'overflow-y',
			'overflow-wrap',
			'font-variant-numeric',
			'forced-color-adjust',
			'overscroll-behavior',
			'visibility',
			'cursor',
			'pointer-events',
			'user-select',
			'white-space',
			'text-align',
			'text-overflow',
			'text-decoration-line',
			'text-underline-offset',
			'font-variant-numeric',
			'vertical-align',
			'list-style',
			'list-style-type',
			'content',
			'aspect-ratio',
			'appearance',
			'-webkit-appearance',
			'clip',
			'text-decoration',
			'transform-origin',
			'-webkit-user-select',
			'background-position',
			'background-repeat',
			'background-size',
			'background-attachment',
			'hyphens',
			'-webkit-hyphens',
			'hyphenate-limit-chars',
			'-webkit-line-clamp',
			'-webkit-box-orient',
			'object-fit',
			'overscroll-behavior-y',
			'overscroll-behavior-x',
			'resize',
			'outline-style',
			'border-style',
			'--un-outline-style',
			'--un-content',
			'--un-ring-inset',
			'box-sizing',
			'interpolate-size',
			'transition-property',
			'color-scheme',
			'scrollbar-width',
			'touch-action',
			'mask-size',
			'mask-repeat',
			'-webkit-mask-size',
			'-webkit-mask-repeat',
			'clip-path',
		],
		patterns: [
			/^(?:-webkit-)?(?:flex|grid|align|justify|place|order)(?:-[a-z]+)*$/,
			/^overflow-[a-z]+$/,
			/^inset-(?:inline|block)(?:-(?:start|end))?$/,
			/^(?:grid|flex)-[a-z-]+$/,
			/^--ms-[\w-]+$/,
		],
	},
];

function matchesEntry(property: string, entry: PropertyClassEntry): boolean {
	return (
		entry.names.includes(property) ||
		entry.patterns.some((pattern) => pattern.test(property))
	);
}

/**
 * The class of a CSS property, or `undefined` for a property the table does
 * not know. The named entries come first, so `--un-ring-color` is a colour
 * although the catch-all pattern for `--un-*` would also match it.
 */
export function classifyProperty(
	property: string
): StylePropertyClass | undefined {
	const named = PROPERTY_CLASS_ENTRIES.find((entry) =>
		entry.names.includes(property)
	);
	if (named) return named.propertyClass;
	return PROPERTY_CLASS_ENTRIES.find((entry) => matchesEntry(property, entry))
		?.propertyClass;
}
