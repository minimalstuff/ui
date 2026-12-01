/**
 * The part of the Chrome DevTools Protocol answer to
 * `CSS.getMatchedStylesForNode` that the style check reads.
 */
export type CdpProperty = {
	readonly name: string;
	readonly value: string;
	readonly important?: boolean;
	/** Present on a declaration the author wrote; the expansion of a shorthand that the browser appends after them has none. */
	readonly text?: string;
	readonly disabled?: boolean;
	readonly parsedOk?: boolean;
	/** The longhands a shorthand sets. */
	readonly longhandProperties?: readonly { readonly name: string }[];
};

type CdpRule = {
	readonly styleSheetId?: string;
	readonly origin: string;
	readonly selectorList: {
		readonly selectors: readonly { readonly text: string }[];
	};
	readonly style: { readonly cssProperties: readonly CdpProperty[] };
	readonly media?: readonly { readonly text: string }[];
};

export type CdpRuleMatch = {
	readonly rule: CdpRule;
	readonly matchingSelectors: readonly number[];
};

type CdpPseudoElementMatches = {
	readonly pseudoType: string;
	readonly matches: readonly CdpRuleMatch[];
};

export type MatchedStyles = {
	readonly inlineStyle?: { readonly cssProperties: readonly CdpProperty[] };
	readonly matchedCSSRules?: readonly CdpRuleMatch[];
	readonly pseudoElements?: readonly CdpPseudoElementMatches[];
};
