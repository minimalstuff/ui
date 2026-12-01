import type { CheckCondition } from '#storybook/style_check/check_conditions.ts';
import { STYLE_CHECK_GLOBAL } from '#storybook/style_check/style_check_global.ts';

/**
 * What a story can declare in `parameters.styleCheck`: the conditions it has
 * to be looked at in, when it only exists to apply rules that no other story
 * reaches (a width, full motion). The rules it applies are judged there like
 * anywhere else.
 */
type DeclaredCondition = {
	readonly viewportWidth?: number;
	readonly motion?: 'reduce' | 'no-preference';
};

type DeclaredParameters = {
	readonly conditions: readonly DeclaredCondition[];
};

function isDeclaredParameters(value: unknown): value is DeclaredParameters {
	return (
		typeof value === 'object' &&
		value !== null &&
		'conditions' in value &&
		Array.isArray(value.conditions)
	);
}

function describe(condition: Readonly<DeclaredCondition>): string {
	const width = condition.viewportWidth ? `${condition.viewportWidth}px ` : '';
	return `declared ${width}${condition.motion ?? 'reduce'}`.trim();
}

/** The conditions the story that just ran declared, or `undefined` for the default ones of its kind. */
export function readDeclaredConditions():
	| readonly CheckCondition[]
	| undefined {
	const parameters: unknown = Reflect.get(globalThis, STYLE_CHECK_GLOBAL);
	if (!isDeclaredParameters(parameters)) return undefined;
	return parameters.conditions.map((condition) => ({
		label: describe(condition),
		viewportWidth: condition.viewportWidth,
		media: {
			reducedMotion: condition.motion ?? 'reduce',
			forcedColors: 'none',
		},
	}));
}
