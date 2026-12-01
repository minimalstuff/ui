import type { Token, TokenFamily, TokenKind } from '#theme/token_types.ts';

type InvisibleKind = {
	readonly kind: TokenKind;
	readonly reason: string;
};

type InvisibleFamily = {
	readonly family: TokenFamily;
	readonly reason: string;
};

type InvisibleToken = {
	readonly name: string;
	readonly reason: string;
};

/** Tokens no slot can read, by what they are. */
const INVISIBLE_KINDS: readonly InvisibleKind[] = [
	{
		kind: 'runtime',
		reason:
			'the library JavaScript writes it on an element, the theme never sets it',
	},
];

const INVISIBLE_FAMILIES: readonly InvisibleFamily[] = [
	{
		family: 'reset',
		reason:
			'read by the reset of the page (html, code), which is outside the contract',
	},
];

/** One entry per token, one reason each. */
const INFO_SOLID_REASON =
	'the info tone has the same shape as every other tone and its solid fill is the base the derived ones come from; no component paints it yet';

const INVISIBLE_TOKENS: readonly InvisibleToken[] = [
	{
		name: '--ms-color-info',
		reason: INFO_SOLID_REASON,
	},
	{
		name: '--ms-color-info-hover',
		reason: INFO_SOLID_REASON,
	},
	{
		name: '--ms-color-info-active',
		reason: INFO_SOLID_REASON,
	},
	{
		name: '--ms-color-info-soft-hover',
		reason: INFO_SOLID_REASON,
	},
	{
		name: '--ms-color-info-soft-active',
		reason: INFO_SOLID_REASON,
	},
	{
		name: '--ms-color-on-info',
		reason: INFO_SOLID_REASON,
	},
];

/**
 * The reason a token is not read by any slot of any story, or `undefined`
 * when it has to be.
 */
export function findInvisibleReason(
	token: Readonly<Token>
): string | undefined {
	return (
		INVISIBLE_KINDS.find(({ kind }) => kind === token.kind)?.reason ??
		INVISIBLE_FAMILIES.find(({ family }) => family === token.family)?.reason ??
		INVISIBLE_TOKENS.find(({ name }) => name === token.name)?.reason
	);
}
