const SIDES = ['top', 'right', 'bottom', 'left'] as const;
const CORNERS = [
	'top-left',
	'top-right',
	'bottom-right',
	'bottom-left',
] as const;
const BORDER_PARTS = ['width', 'style', 'color'] as const;

function listSideLonghands(prefix: string, suffix = ''): string[] {
	return SIDES.map((side) => `${prefix}-${side}${suffix}`);
}

/**
 * The longhands of the shorthands the library writes. The browser reports
 * them for a shorthand with a literal value, but not for one that reads a
 * variable (`border-color: var(--ms-color-border)`): it cannot expand it
 * before the variable is known. Without this table such a declaration would
 * look like it never competes with the longhands of another rule.
 */
const SHORTHAND_LONGHANDS: Readonly<Record<string, readonly string[]>> = {
	'border-color': listSideLonghands('border', '-color'),
	'border-width': listSideLonghands('border', '-width'),
	'border-style': listSideLonghands('border', '-style'),
	border: BORDER_PARTS.flatMap((part) =>
		listSideLonghands('border', `-${part}`)
	),
	'border-radius': CORNERS.map((corner) => `border-${corner}-radius`),
	padding: listSideLonghands('padding'),
	margin: listSideLonghands('margin'),
	'padding-inline': ['padding-inline-start', 'padding-inline-end'],
	'padding-block': ['padding-block-start', 'padding-block-end'],
	'margin-inline': ['margin-inline-start', 'margin-inline-end'],
	'margin-block': ['margin-block-start', 'margin-block-end'],
	gap: ['row-gap', 'column-gap'],
	overflow: ['overflow-x', 'overflow-y'],
	outline: ['outline-width', 'outline-style', 'outline-color'],
	transition: [
		'transition-property',
		'transition-duration',
		'transition-timing-function',
		'transition-delay',
		'transition-behavior',
	],
	animation: [
		'animation-name',
		'animation-duration',
		'animation-timing-function',
		'animation-delay',
		'animation-iteration-count',
		'animation-direction',
		'animation-fill-mode',
		'animation-play-state',
	],
};

export function listShorthandLonghands(property: string): readonly string[] {
	return SHORTHAND_LONGHANDS[property] ?? [property];
}
