import { isComponentDimension } from '#node-scripts/component_dimensions.ts';
import { isStyleValueAllowed } from '#node-scripts/is_style_value_allowed.ts';
import { classifyProperty } from '#node-scripts/style_property_classes.ts';
import { isKeyframeException } from '#storybook/style_check/keyframe_exceptions.ts';

const MS_TOKEN_READ = /var\(\s*--ms-/;

export type KeyframeDeclaration = {
	readonly keyframes: string;
	readonly step: string;
	readonly property: string;
	readonly value: string;
};

/**
 * The declarations of a `@keyframes` that hold a style value of their own:
 * the differential test never sees them, since a keyframe is not a rule an
 * element matches. A non-structural property must read a token or be an
 * admitted constant of its class (spec 9.1); an unknown property is a problem
 * too.
 */
export function findKeyframeProblems(
	declarations: readonly KeyframeDeclaration[]
): string[] {
	const problems: string[] = [];
	for (const { keyframes, step, property, value } of declarations) {
		const propertyClass = classifyProperty(property);
		const location = `@keyframes ${keyframes} ${step} { ${property}: ${value} }`;
		if (propertyClass === undefined) {
			problems.push(`${location}: unclassified property`);
			continue;
		}
		if (propertyClass === 'structure') continue;
		if (isKeyframeException(keyframes, property, value)) continue;
		const isAllowed =
			MS_TOKEN_READ.test(value) ||
			isStyleValueAllowed(propertyClass, value) ||
			isComponentDimension(propertyClass, value);
		if (!isAllowed) problems.push(`${location}: hard-coded ${propertyClass}`);
	}
	return problems;
}
