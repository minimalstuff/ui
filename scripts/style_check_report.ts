import type { RuleUsageReport } from '#node-scripts/style_check_types.ts';

/** One manifest token that a declaration of a slot reads: `[slot, property, token]`. */
export type TokenRead = readonly [
	slot: string,
	property: string,
	token: string,
];

/** What the style check of one story hands to the run-level checks. */
export type StyleCheckReport = {
	readonly usedRules: readonly RuleUsageReport[];
	readonly tokenReads: readonly TokenRead[];
};
