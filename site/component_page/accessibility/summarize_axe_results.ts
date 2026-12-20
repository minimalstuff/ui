export type AxeRuleResult = {
	readonly id: string;
	readonly help: string;
	readonly nodes: readonly { readonly element?: Element }[];
};

export type AxeFinding = {
	readonly ruleId: string;
	readonly help: string;
	/** The names of the states the rule pointed at. */
	readonly states: readonly string[];
};

export type AxeReport = {
	readonly passedRules: number;
	readonly violations: readonly AxeFinding[];
	/** What axe cannot decide by itself. */
	readonly toReview: readonly AxeFinding[];
};

const STATE_ATTRIBUTE = 'data-ms-state';

function toFinding({ id, help, nodes }: AxeRuleResult): AxeFinding {
	const states = nodes.flatMap(({ element }) => {
		const state = element
			?.closest(`[${STATE_ATTRIBUTE}]`)
			?.getAttribute(STATE_ATTRIBUTE);
		return state ? [state] : [];
	});
	return { ruleId: id, help, states: [...new Set(states)] };
}

export function summarizeAxeResults(results: {
	readonly passes: readonly AxeRuleResult[];
	readonly violations: readonly AxeRuleResult[];
	readonly incomplete: readonly AxeRuleResult[];
}): AxeReport {
	return {
		passedRules: results.passes.length,
		violations: results.violations.map(toFinding),
		toReview: results.incomplete.map(toFinding),
	};
}
