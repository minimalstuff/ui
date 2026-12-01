import postcss, { type AtRule, type ChildNode, type Rule } from 'postcss';

import { DERIVE_SUPPORTS_GUARD } from '#theme/derive/derive_supports_guard.ts';
import { listGroupMembers } from '#theme/derive/list_group_members.ts';
import { getModeSourceName, type ColorMode } from '#theme/token_names.ts';
import type { ColorToken, DerivedColorToken } from '#theme/token_types.ts';

type ExpectedRule = {
	readonly selector: string;
	readonly properties: ReadonlySet<string>;
	readonly allowedReads: ReadonlySet<string>;
};

const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];
const VARIABLE_READ = /var\(\s*(--[\w-]+)/g;
const GUARD_PARAMS = DERIVE_SUPPORTS_GUARD.replace('@supports', '');

function normalize(text: string): string {
	return text
		.replace(/['"]/g, '')
		.replace(/\s*,\s*/g, ',')
		.replace(/\s+/g, ' ')
		.trim();
}

function normalizeCondition(text: string): string {
	return text.replace(/\s+/g, '');
}

function listSourceNames(
	tokens: readonly ColorToken[],
	mode: ColorMode
): ReadonlySet<string> {
	return new Set(tokens.map(({ name }) => getModeSourceName(name, mode)));
}

function buildRootRule(
	derivedTokens: readonly DerivedColorToken[],
	colorTokens: readonly ColorToken[]
): ExpectedRule {
	return {
		selector: 'html',
		properties: new Set(
			COLOR_MODES.flatMap((mode) =>
				derivedTokens.map(({ name }) => getModeSourceName(name, mode))
			)
		),
		allowedReads: new Set(
			COLOR_MODES.flatMap((mode) =>
				Array.from(listSourceNames(colorTokens, mode))
			)
		),
	};
}

function buildGroupRules(
	group: string,
	members: readonly DerivedColorToken[],
	colorTokens: readonly ColorToken[]
): readonly ExpectedRule[] {
	const attribute = `[data-ms-theme~=${group}]`;
	const properties = new Set(members.map(({ name }) => name));
	const allowedReads = new Set(colorTokens.map(({ name }) => name));
	return [
		{ selector: `:where(${attribute})`, properties, allowedReads },
		{
			selector: `:where(.dark ${attribute},.dark${attribute})`,
			properties,
			allowedReads,
		},
	];
}

function listExpectedRules(
	colorTokens: readonly ColorToken[]
): readonly ExpectedRule[] {
	const derivedTokens = colorTokens.filter(
		(token): token is DerivedColorToken => token.origin === 'derived'
	);
	const groupRules = Array.from(
		listGroupMembers(colorTokens),
		([group, members]) => buildGroupRules(group, members, colorTokens)
	).flat();
	return [buildRootRule(derivedTokens, colorTokens), ...groupRules];
}

function compareRule(
	rule: Readonly<Rule>,
	expected: Readonly<ExpectedRule>
): string[] {
	const declarations = rule.nodes.flatMap((node) =>
		node.type === 'decl' ? [node] : []
	);
	const properties = new Set(declarations.map(({ prop }) => prop));
	const missing = Array.from(expected.properties).filter(
		(name) => !properties.has(name)
	);
	const extra = Array.from(properties).filter(
		(name) => !expected.properties.has(name)
	);
	const unknownReads = declarations.flatMap(({ value }) =>
		Array.from(value.matchAll(VARIABLE_READ), ([, name]) => name).filter(
			(name) => !expected.allowedReads.has(name)
		)
	);
	return [
		...missing.map((name) => `${expected.selector} is missing ${name}`),
		...extra.map(
			(name) =>
				`${expected.selector} declares ${name}, which no derived colour token owns there`
		),
		...unknownReads.map(
			(name) =>
				`${expected.selector} reads ${name}, which is not a colour token`
		),
	];
}

function isGuardBlock(node: Readonly<ChildNode>): node is AtRule {
	return (
		node.type === 'atrule' &&
		node.name === 'supports' &&
		normalizeCondition(node.params) === normalizeCondition(GUARD_PARAMS)
	);
}

function findRulesProblems(
	guardBlock: Readonly<AtRule>,
	colorTokens: readonly ColorToken[]
): string[] {
	const expectedRules = listExpectedRules(colorTokens);
	const seen = new Set<string>();
	const problems: string[] = [];
	for (const node of guardBlock.nodes ?? []) {
		if (node.type !== 'rule') {
			problems.push(`derive.css holds a ${node.type} that is not a rule`);
			continue;
		}
		const selector = normalize(node.selector);
		const expected = expectedRules.find(
			(candidate) => candidate.selector === selector
		);
		if (expected === undefined || seen.has(selector)) {
			problems.push(
				`derive.css has a rule that is not expected here: ${node.selector}`
			);
			continue;
		}
		seen.add(selector);
		problems.push(...compareRule(node, expected));
	}
	const absent = expectedRules.filter(({ selector }) => !seen.has(selector));
	return [
		...problems,
		...absent.map(({ selector }) => `derive.css has no rule ${selector}`),
	];
}

/**
 * What is wrong with the built `derive.css`: anything outside the one
 * `@supports` block, a rule other than the root rule and the two local rules
 * of each group, a custom property that is not the colour token the rule
 * recomputes, a derived token missing from the root rule or from its group
 * in either mode, a read of a name that is not a colour token.
 */
export function findDeriveStylesheetProblems(
	css: string,
	colorTokens: readonly ColorToken[]
): readonly string[] {
	const nodes = postcss
		.parse(css)
		.nodes.filter(({ type }) => type !== 'comment');
	const [guardBlock] = nodes;
	if (nodes.length !== 1 || !isGuardBlock(guardBlock)) {
		return [`derive.css must be one block, ${DERIVE_SUPPORTS_GUARD}`];
	}
	return findRulesProblems(guardBlock, colorTokens);
}
