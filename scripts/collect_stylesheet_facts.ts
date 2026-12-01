import postcss, { type AtRule, type Declaration, type Rule } from 'postcss';

export type StylesheetDeclaration = {
	/** Declarations of one rule share this index. */
	readonly ruleIndex: number;
	readonly property: string;
	readonly value: string;
	readonly selector: string;
	readonly isInTokenPreflight: boolean;
	readonly isStyledByClass: boolean;
};

export type PropertyRegistration = {
	readonly name: string;
	readonly syntax: string;
	readonly inherits: string;
	readonly initialValue: string | undefined;
};

export type StylesheetFacts = {
	readonly declarations: readonly StylesheetDeclaration[];
	readonly registrations: readonly PropertyRegistration[];
	readonly keyframeNames: readonly string[];
	readonly classNames: readonly string[];
};

const TOKEN_PREFLIGHT_SELECTORS = new Set([':where(:root)', ':where(.dark)']);
const INITIALIZATION_SELECTOR = /^\*/;
const ATTRIBUTE_SELECTOR = /(?<!\\)\[(?:\\.|[^\]\\])*\]/g;
const CLASS_SELECTOR = /\.((?:\\.|[\w-])+)/g;
const ESCAPE_SEQUENCE = /\\(.)/g;

function unescapeClassName(escaped: string): string {
	return escaped.replace(ESCAPE_SEQUENCE, '$1');
}

/** Class names of a selector, unescaped; attribute selectors are skipped. */
export function listSelectorClassNames(selector: string): string[] {
	const withoutAttributes = selector.replace(ATTRIBUTE_SELECTOR, '');
	return Array.from(withoutAttributes.matchAll(CLASS_SELECTOR), ([, name]) =>
		unescapeClassName(name)
	);
}

/**
 * Whether a selector styles an element through a class of the library: not the
 * token preflight, not the `*` initialisation block and not the reset, which
 * has no class. The checks of the contract look at these rules only.
 */
export function isLibraryStyleSelector(selector: string): boolean {
	const normalized = selector.replace(/\s+/g, ' ').trim();
	return (
		!TOKEN_PREFLIGHT_SELECTORS.has(normalized) &&
		!INITIALIZATION_SELECTOR.test(normalized) &&
		listSelectorClassNames(normalized).length > 0
	);
}

function toDeclarations(
	rule: Readonly<Rule>,
	ruleIndex: number
): StylesheetDeclaration[] {
	const selector = rule.selector.replace(/\s+/g, ' ').trim();
	const isInTokenPreflight = TOKEN_PREFLIGHT_SELECTORS.has(selector);
	const isStyledByClass = isLibraryStyleSelector(selector);
	return rule.nodes
		.filter((node): node is Declaration => node.type === 'decl')
		.map((declaration) => ({
			ruleIndex,
			property: declaration.prop,
			value: declaration.value.trim(),
			selector,
			isInTokenPreflight,
			isStyledByClass,
		}));
}

function readRegistration(atRule: Readonly<AtRule>): PropertyRegistration {
	const values = new Map<string, string>();
	atRule.walkDecls((declaration) => {
		values.set(declaration.prop, declaration.value.trim());
	});
	return {
		name: atRule.params.trim(),
		syntax: values.get('syntax') ?? '',
		inherits: values.get('inherits') ?? '',
		initialValue: values.get('initial-value'),
	};
}

/**
 * What the checks need from the stylesheet: every declaration with its
 * selector, the `@property` registrations, the `@keyframes` names and the
 * class names the selectors use. The descriptors of `@property` are not
 * declarations of a rule and are left out.
 */
export function collectStylesheetFacts(css: string): StylesheetFacts {
	const root = postcss.parse(css);
	const declarations: StylesheetDeclaration[] = [];
	const registrations: PropertyRegistration[] = [];
	const keyframeNames: string[] = [];
	const classNames = new Set<string>();

	let ruleIndex = 0;
	root.walkRules((rule) => {
		declarations.push(...toDeclarations(rule, ruleIndex++));
		listSelectorClassNames(rule.selector).forEach((name) =>
			classNames.add(name)
		);
	});
	root.walkAtRules('property', (atRule) => {
		registrations.push(readRegistration(atRule));
	});
	root.walkAtRules('keyframes', (atRule) => {
		keyframeNames.push(atRule.params.trim());
	});

	return {
		declarations,
		registrations,
		keyframeNames,
		classNames: Array.from(classNames),
	};
}
