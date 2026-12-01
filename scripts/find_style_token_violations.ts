import type {
	StylesheetDeclaration,
	StylesheetFacts,
} from '#node-scripts/collect_stylesheet_facts.ts';
import { isComponentDimension } from '#node-scripts/component_dimensions.ts';
import { findStaticClassViolations } from '#node-scripts/find_static_class_violations.ts';
import { isHookFallbackException } from '#node-scripts/hook_fallback_exceptions.ts';
import { isStyleValueAllowed } from '#node-scripts/is_style_value_allowed.ts';
import { listHookFallbacks } from '#node-scripts/list_hook_fallbacks.ts';
import { splitClassToken } from '#node-scripts/split_class_token.ts';
import {
	classifyProperty,
	type StylePropertyClass,
} from '#node-scripts/style_property_classes.ts';

export type StyleTokenRule =
	| 'foreign-variable'
	| 'unregistered-un-read'
	| 'unknown-token-read'
	| 'unread-hook'
	| 'source-read-outside-preflight'
	| 'unprefixed-class'
	| 'unprefixed-keyframes'
	| 'default-wind4-collision'
	| 'unclassified-property'
	| 'style-literal'
	| 'hook-fallback-literal';

export type StyleTokenViolation = {
	readonly rule: StyleTokenRule;
	readonly subject: string;
};

export type StyleTokenContext = {
	/** Every `--ms-*` custom property of the token manifest. */
	readonly manifestNames: ReadonlySet<string>;
	/** Every hook of the token manifest: a variable only a component reads. */
	readonly hookNames: ReadonlySet<string>;
	/** Whether a default, unprefixed presetWind4 generates this class. */
	readonly isGeneratedByDefaultWind4: (className: string) => Promise<boolean>;
};

const VARIABLE_READ = /var\(\s*(--[\w-]+)/g;
const KEPT_PREFIXES = ['--ms-', '--un-'];
const MODE_SOURCE_PREFIXES = ['--ms-light-', '--ms-dark-'];
const WHITELISTED_CLASSES = new Set(['group', 'dark']);
const ARBITRARY_PROPERTY_UTILITY = /^[!-]{0,2}ms-\[[a-z-]+:.+\]$/;
const LIBRARY_KEYFRAMES_PREFIX = 'ms-';

function listReads(declaration: Readonly<StylesheetDeclaration>): string[] {
	return Array.from(
		declaration.value.matchAll(VARIABLE_READ),
		([, name]) => name
	);
}

function isKept(name: string): boolean {
	return KEPT_PREFIXES.some((prefix) => name.startsWith(prefix));
}

function isModeSource(name: string): boolean {
	return MODE_SOURCE_PREFIXES.some((prefix) => name.startsWith(prefix));
}

function listDeclaredVariables(
	declarations: readonly StylesheetDeclaration[]
): Map<number, Set<string>> {
	const declaredByRule = new Map<number, Set<string>>();
	for (const { ruleIndex, property } of declarations) {
		if (!property.startsWith('--')) continue;
		const declared = declaredByRule.get(ruleIndex) ?? new Set<string>();
		declared.add(property);
		declaredByRule.set(ruleIndex, declared);
	}
	return declaredByRule;
}

function findUnreadHooks(
	facts: Readonly<StylesheetFacts>,
	context: Readonly<StyleTokenContext>
): StyleTokenViolation[] {
	const reads = new Set(facts.declarations.flatMap(listReads));
	return Array.from(context.hookNames)
		.filter((name) => !reads.has(name))
		.map((name) => ({ rule: 'unread-hook', subject: name }));
}

function findVariableViolations(
	facts: Readonly<StylesheetFacts>,
	context: Readonly<StyleTokenContext>
): StyleTokenViolation[] {
	const registered = new Set(facts.registrations.map(({ name }) => name));
	const declaredByRule = listDeclaredVariables(facts.declarations);
	const violations: StyleTokenViolation[] = [];
	const names = [
		...facts.registrations.map(({ name }) => name),
		...facts.declarations
			.map(({ property }) => property)
			.filter((property) => property.startsWith('--')),
	];
	for (const name of names.filter((candidate) => !isKept(candidate))) {
		violations.push({ rule: 'foreign-variable', subject: name });
	}
	for (const declaration of facts.declarations) {
		for (const name of listReads(declaration)) {
			if (!isKept(name)) {
				violations.push({ rule: 'foreign-variable', subject: name });
			} else if (
				name.startsWith('--un-') &&
				!registered.has(name) &&
				!declaredByRule.get(declaration.ruleIndex)?.has(name)
			) {
				violations.push({ rule: 'unregistered-un-read', subject: name });
			} else if (isModeSource(name) && !declaration.isInTokenPreflight) {
				violations.push({
					rule: 'source-read-outside-preflight',
					subject: `${declaration.selector} reads ${name}`,
				});
			} else if (
				name.startsWith('--ms-') &&
				!isModeSource(name) &&
				!context.manifestNames.has(name)
			) {
				violations.push({ rule: 'unknown-token-read', subject: name });
			}
		}
	}
	return violations;
}

/**
 * `ms-[scrollbar-width:thin]` is also a logical-margin utility with an
 * arbitrary value for a default presetWind4, but no app writes that string:
 * only the bare forms (`ms-px`, `ms-auto`, `ms-2`) collide in practice.
 */
function isArbitraryPropertyClass(className: string): boolean {
	return ARBITRARY_PROPERTY_UTILITY.test(splitClassToken(className).utility);
}

async function findClassViolations(
	facts: Readonly<StylesheetFacts>,
	context: Readonly<StyleTokenContext>
): Promise<StyleTokenViolation[]> {
	const libraryClasses = facts.classNames.filter(
		(name) => !WHITELISTED_CLASSES.has(name)
	);
	const collisions = await Promise.all(
		libraryClasses.map((name) => context.isGeneratedByDefaultWind4(name))
	);
	const violations: StyleTokenViolation[] = [];
	for (const [index, name] of libraryClasses.entries()) {
		if (findStaticClassViolations(name).includes('unprefixed')) {
			violations.push({ rule: 'unprefixed-class', subject: name });
		}
		if (collisions[index] && !isArbitraryPropertyClass(name)) {
			violations.push({ rule: 'default-wind4-collision', subject: name });
		}
	}
	for (const name of facts.keyframeNames) {
		if (!name.startsWith(LIBRARY_KEYFRAMES_PREFIX)) {
			violations.push({ rule: 'unprefixed-keyframes', subject: name });
		}
	}
	return violations;
}

function findPropertyViolations(
	facts: Readonly<StylesheetFacts>
): StyleTokenViolation[] {
	const violations: StyleTokenViolation[] = [];
	for (const declaration of facts.declarations) {
		if (!declaration.isStyledByClass) continue;
		const { property, value, selector } = declaration;
		const propertyClass = classifyProperty(property);
		if (propertyClass === undefined) {
			violations.push({ rule: 'unclassified-property', subject: property });
		} else if (
			!isStyleValueAllowed(propertyClass, value) &&
			!isComponentDimension(propertyClass, value)
		) {
			violations.push({
				rule: 'style-literal',
				subject: `${selector} { ${property}: ${value} } (${propertyClass})`,
			});
		}
	}
	return violations;
}

function isFallbackAllowed(
	propertyClass: StylePropertyClass,
	hook: string,
	fallback: string
): boolean {
	return (
		isStyleValueAllowed(propertyClass, fallback) ||
		isComponentDimension(propertyClass, fallback) ||
		isHookFallbackException(hook, propertyClass, fallback)
	);
}

function findFallbackViolations(
	facts: Readonly<StylesheetFacts>
): StyleTokenViolation[] {
	const violations: StyleTokenViolation[] = [];
	for (const declaration of facts.declarations) {
		if (!declaration.isStyledByClass) continue;
		const propertyClass = classifyProperty(declaration.property);
		if (propertyClass === undefined || propertyClass === 'structure') continue;
		for (const { hook, fallback } of listHookFallbacks(declaration.value)) {
			if (isFallbackAllowed(propertyClass, hook, fallback)) continue;
			violations.push({
				rule: 'hook-fallback-literal',
				subject: `${declaration.selector} { ${declaration.property}: var(${hook}, ${fallback}) } (${propertyClass})`,
			});
		}
	}
	return violations;
}

/**
 * The rules of spec 9.1 on the built stylesheet: only `--ms-*` and `--un-*`
 * variables, every read declared (`--un-*` registered, `--ms-*` in the
 * manifest, mode sources read by the token preflight only), every class and
 * keyframes prefixed and unknown to a default presetWind4, every property
 * classified and holding tokens rather than literal style values.
 */
export async function findStyleTokenViolations(
	facts: Readonly<StylesheetFacts>,
	context: Readonly<StyleTokenContext>
): Promise<StyleTokenViolation[]> {
	return [
		...findVariableViolations(facts, context),
		...findUnreadHooks(facts, context),
		...(await findClassViolations(facts, context)),
		...findPropertyViolations(facts),
		...findFallbackViolations(facts),
	];
}
