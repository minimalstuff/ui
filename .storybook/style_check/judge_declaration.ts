import { isComponentDimension } from '#node-scripts/component_dimensions.ts';
import { isStyleValueAllowed } from '#node-scripts/is_style_value_allowed.ts';
import { classifyProperty } from '#node-scripts/style_property_classes.ts';
import { stripRuntimeReads } from '#storybook/style_check/strip_runtime_reads.ts';
import { stripZeroSpacingSteps } from '#storybook/style_check/strip_zero_spacing_steps.ts';

/**
 * - `structural`: a layout property, outside the contract.
 * - `unclassified`: a property the classification of spec 9.1 does not know.
 * - `themed`: the value changed with the probe theme.
 * - `constant`: the value did not change and the declaration is an admitted
 *   constant of its property class (`0`, `none`, `transparent`...), or reads
 *   only variables the library's JavaScript sets.
 * - `overridden`: the value did not change because the element sets the
 *   tokens it reads itself (a local override, layer 3 of the spec).
 * - `hard-coded`: the value did not change and nothing in the declaration
 *   reads a token.
 * - `token-without-effect`: the declaration reads a token and the value did
 *   not change.
 */
export type DeclarationVerdict =
	| 'structural'
	| 'unclassified'
	| 'themed'
	| 'constant'
	| 'overridden'
	| 'hard-coded'
	| 'token-without-effect';

export type DeclarationEvidence = {
	readonly property: string;
	readonly authoredValue: string;
	readonly defaultValue: string;
	readonly probeValue: string;
	/** The tokens the library's JavaScript writes: the theme cannot set them. */
	readonly runtimeTokens: ReadonlySet<string>;
	/** Whether the element redefines a token the declaration reads. */
	readonly isOverriddenLocally: boolean;
};

const MS_TOKEN_READ = /var\(\s*--ms-/;

/**
 * Compares the computed value of a declaration of the library's stylesheet
 * under the default theme and under the probe theme. The admitted constants
 * are those of spec 9.1, the same lists the static check of the stylesheet
 * applies.
 */
export function judgeDeclaration(
	evidence: Readonly<DeclarationEvidence>
): DeclarationVerdict {
	const propertyClass = classifyProperty(evidence.property);
	if (propertyClass === undefined) return 'unclassified';
	if (propertyClass === 'structure') return 'structural';
	if (evidence.defaultValue !== evidence.probeValue) return 'themed';
	const effectiveReads = stripZeroSpacingSteps(
		stripRuntimeReads(evidence.authoredValue, evidence.runtimeTokens)
	);
	if (MS_TOKEN_READ.test(effectiveReads)) {
		return evidence.isOverriddenLocally ? 'overridden' : 'token-without-effect';
	}
	const value = stripZeroSpacingSteps(evidence.authoredValue);
	const isConstant =
		isStyleValueAllowed(propertyClass, value) ||
		isComponentDimension(propertyClass, value);
	return isConstant ? 'constant' : 'hard-coded';
}
