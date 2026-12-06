import { resetHeldExitSelectors } from '#storybook/style_check/held_exit_selectors.ts';
import { STYLE_CHECK_GLOBAL } from '#storybook/style_check/style_check_global.ts';

/** Called by the preview decorator before each story renders. */
export function publishDeclaredConditions(parameters: unknown): void {
	resetHeldExitSelectors();
	Reflect.set(globalThis, STYLE_CHECK_GLOBAL, parameters);
}
