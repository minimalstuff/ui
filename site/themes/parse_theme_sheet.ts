type SheetDeclaration = {
	readonly name: string;
	readonly value: string;
};

export type SheetRule = {
	readonly selector: string;
	readonly declarations: readonly SheetDeclaration[];
};

const COMMENT = /\/\*[\s\S]*?\*\//g;
const RULE = /([^{}]+)\{([^{}]*)\}/g;
const DECLARATION =
	/(--[\w-]+)\s*:\s*((?:"[^"]*"|\((?:"[^"]*"|\([^()]*\)|[^()])*\)|[^;"(])*);/g;

/**
 * The flat rules of a theme sheet: a selector and its custom property
 * declarations. A theme sheet has no nested rule and no at-rule, so a rule is
 * what sits between two braces. Quoted strings (a `url("data:...;...")`) may
 * hold semicolons.
 */
export function parseThemeSheet(css: string): SheetRule[] {
	return Array.from(css.replace(COMMENT, '').matchAll(RULE), (rule) => ({
		selector: rule[1].trim(),
		declarations: Array.from(rule[2].matchAll(DECLARATION), (declaration) => ({
			name: declaration[1],
			value: declaration[2].trim(),
		})),
	}));
}
