import postcss, { type AtRule, type Rule } from 'postcss';

import { isLibraryStyleSelector } from '#node-scripts/collect_stylesheet_facts.ts';
import type { LibraryRuleEntry } from '#node-scripts/style_check_types.ts';

export type LibraryRule = LibraryRuleEntry & {
	/** Offset of the rule in the stylesheet text, which is what the browser reports for a rule it matched. */
	readonly startOffset: number;
};

function listMediaText(rule: Readonly<Rule>): string {
	const conditions: string[] = [];
	for (
		let parent = rule.parent;
		parent && parent.type !== 'root';
		parent = parent.parent
	) {
		if (parent.type !== 'atrule') continue;
		const atRule = parent as AtRule;
		conditions.unshift(`@${atRule.name} ${atRule.params}`);
	}
	return conditions.join(' ');
}

function isInsideKeyframes(rule: Readonly<Rule>): boolean {
	return (
		rule.parent?.type === 'atrule' &&
		(rule.parent as AtRule).name.endsWith('keyframes')
	);
}

/**
 * The style rules of a stylesheet in file order, each with its position, its
 * enclosing at-rules and whether the contract covers it (a class selector
 * outside the token preflight and the reset). The steps of a keyframes rule
 * are not style rules the browser matches.
 */
export function listLibraryRules(css: string): LibraryRule[] {
	const rules: LibraryRule[] = [];
	postcss.parse(css).walkRules((rule) => {
		if (isInsideKeyframes(rule)) return;
		rules.push({
			index: rules.length,
			startOffset: rule.source?.start?.offset ?? -1,
			selector: rule.selector.replace(/\s+/g, ' ').trim(),
			mediaText: listMediaText(rule),
			isInScope: isLibraryStyleSelector(rule.selector),
		});
	});
	return rules;
}
