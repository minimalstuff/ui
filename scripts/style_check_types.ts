const CHECK_TARGETS = [
	'self',
	'::before',
	'::after',
	'::placeholder',
	'::backdrop',
] as const;

export type CheckTarget = (typeof CHECK_TARGETS)[number];

/** Attribute the page puts on the elements it asks about, so the browser side can find them again. */
export const CHECK_ID_ATTRIBUTE = 'data-ms-check-id';

/**
 * A declaration of the library's stylesheet that applies to one element (or
 * one of its pseudo-elements), as the browser matched it. `isWinner` tells
 * whether it is the value the cascade keeps for the property.
 */
export type LibraryDeclaration = {
	readonly elementId: number;
	readonly target: CheckTarget;
	/** As the author wrote it: a shorthand stays a shorthand. */
	readonly property: string;
	/** The longhands the property sets: the property itself unless it is a shorthand. */
	readonly longhands: readonly string[];
	readonly value: string;
	readonly selector: string;
	readonly mediaText: string;
	readonly isWinner: boolean;
};

export type RuleUsageReport = {
	/** SHA-1 of the stylesheet text the offsets refer to. */
	readonly sheetHash: string;
	/** Positions, in the order of the stylesheet, of the rules that matched an element since the previous report. */
	readonly usedRuleIndexes: readonly number[];
};

/** One rule of the library's stylesheet, in the order of the file. */
export type LibraryRuleEntry = {
	readonly index: number;
	readonly selector: string;
	readonly mediaText: string;
	readonly isInScope: boolean;
};
