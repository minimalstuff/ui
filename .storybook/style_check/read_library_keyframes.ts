import type { KeyframeDeclaration } from '#storybook/style_check/find_keyframe_problems.ts';

const LIBRARY_KEYFRAMES_PREFIX = 'ms-';

function readRules(sheet: CSSStyleSheet): CSSRuleList | undefined {
	try {
		return sheet.cssRules;
	} catch {
		return undefined;
	}
}

function listKeyframesRules(rules: CSSRuleList): CSSKeyframesRule[] {
	return Array.from(rules).flatMap((rule) => {
		if (rule instanceof CSSKeyframesRule) return [rule];
		if (rule instanceof CSSGroupingRule)
			return listKeyframesRules(rule.cssRules);
		return [];
	});
}

function splitDeclarations(
	cssText: string
): [property: string, value: string][] {
	return cssText
		.split(';')
		.map((declaration) => declaration.trim())
		.filter((declaration) => declaration !== '')
		.map((declaration) => {
			const separator = declaration.indexOf(':');
			return [
				declaration.slice(0, separator).trim(),
				declaration.slice(separator + 1).trim(),
			];
		});
}

function readDeclarations(rule: CSSKeyframesRule): KeyframeDeclaration[] {
	return Array.from(rule.cssRules).flatMap((step) => {
		if (!(step instanceof CSSKeyframeRule)) return [];
		return splitDeclarations(step.style.cssText).map(([property, value]) => ({
			keyframes: rule.name,
			step: step.keyText,
			property,
			value,
		}));
	});
}

/** Every declaration of every `@keyframes ms-*` of the page's stylesheets, read from the CSSOM. */
export function readLibraryKeyframes(): KeyframeDeclaration[] {
	return Array.from(document.styleSheets)
		.map(readRules)
		.flatMap((rules) => (rules ? listKeyframesRules(rules) : []))
		.filter((rule) => rule.name.startsWith(LIBRARY_KEYFRAMES_PREFIX))
		.flatMap(readDeclarations);
}
