import type { Decorator } from '@storybook/react-vite';

import { publishDeclaredConditions } from '#storybook/style_check/publish_declared_conditions.ts';

/** Hands the `styleCheck` parameter of each story to the style check, which runs after the play function. */
export const styleCheckDecorator: Decorator = (Story, context) => {
	publishDeclaredConditions(context.parameters.styleCheck);
	return Story();
};
