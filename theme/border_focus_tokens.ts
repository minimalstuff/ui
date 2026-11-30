import type { TokenFamily, ValueToken } from '#theme/token_types.ts';

function defineWidthToken(
	family: TokenFamily,
	name: string,
	value: string,
	description: string
): ValueToken {
	return { type: 'value', family, kind: 'contract', name, value, description };
}

export const BORDER_FOCUS_TOKENS: readonly ValueToken[] = [
	defineWidthToken(
		'border',
		'--ms-border-width',
		'1px',
		'Width of a border: controls, surfaces, cards, separators and the dividers of menus and dialogs.'
	),
	defineWidthToken(
		'border',
		'--ms-border-width-thick',
		'2px',
		'Width of a thick border: checkbox and radio boxes, the selected option card, the tab indicator line.'
	),
	defineWidthToken(
		'focus',
		'--ms-focus-width',
		'2px',
		'Width of focus outlines and focus rings, and of the pressed ring of solid buttons.'
	),
	defineWidthToken(
		'focus',
		'--ms-focus-offset-width',
		'2px',
		'Gap between an element and its focus outline or ring offset.'
	),
];
