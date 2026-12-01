import { isComponentDimension } from '#node-scripts/component_dimensions.ts';
import { isStyleValueAllowed } from '#node-scripts/is_style_value_allowed.ts';
import { classifyProperty } from '#node-scripts/style_property_classes.ts';
import { stripZeroSpacingSteps } from '#storybook/style_check/strip_zero_spacing_steps.ts';

const MS_TOKEN_READ = /var\(\s*--ms-/;

/**
 * Whether a declaration gives an element an appearance of the contract (spec
 * 9.4): a non-structural property that reads a token, or that holds a value
 * outside the admitted constants. `width: 100%` and `padding: 0` dress
 * nothing, so an element that only gets those needs no slot.
 */
export function isDressingDeclaration(
	property: string,
	authoredValue: string
): boolean {
	const propertyClass = classifyProperty(property);
	if (propertyClass === 'structure') return false;
	if (propertyClass === undefined) return true;
	const value = stripZeroSpacingSteps(authoredValue);
	if (MS_TOKEN_READ.test(value)) return true;
	return !(
		isStyleValueAllowed(propertyClass, value) ||
		isComponentDimension(propertyClass, value)
	);
}
