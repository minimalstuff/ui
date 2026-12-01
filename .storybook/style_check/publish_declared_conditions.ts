import { STYLE_CHECK_GLOBAL } from '#storybook/style_check/style_check_global.ts';

/** Called by the preview decorator before each story renders. */
export function publishDeclaredConditions(parameters: unknown): void {
	Reflect.set(globalThis, STYLE_CHECK_GLOBAL, parameters);
}
