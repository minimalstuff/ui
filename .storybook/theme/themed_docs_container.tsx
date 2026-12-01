import {
	DocsContainer,
	type DocsContainerProps,
} from '@storybook/addon-docs/blocks';
import { useEffect, useState, type PropsWithChildren } from 'react';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';

import { applyStyleTheme } from '#storybook/style_theme/apply_style_theme.ts';
import { isStyleTheme } from '#storybook/style_theme/style_theme.ts';
import { getDocsTheme } from '#storybook/theme/docs_theme';
import {
	getThemePreference,
	isThemePreference,
	type ThemePreference,
} from '#storybook/theme/index';
import { applyThemeClass } from '#storybook/theme/toolbar';

type GlobalsUpdatedPayload = {
	globals: { theme?: unknown; styleTheme?: unknown; styleDerive?: unknown };
};

/**
 * Docs container that follows the toolbar theme globals, so the docs page
 * changes theme in place instead of needing a reload: the light, dark or
 * system preference, and the style theme, which a docs page without a story
 * (an MDX page) has no decorator to apply.
 */
export function ThemedDocsContainer({
	context,
	children,
}: Readonly<PropsWithChildren<DocsContainerProps>>) {
	const [preference, setPreference] =
		useState<ThemePreference>(getThemePreference);

	useEffect(() => {
		applyThemeClass(preference);
	}, [preference]);

	useEffect(() => {
		const handleGlobalsUpdated = ({ globals }: GlobalsUpdatedPayload) => {
			if (isThemePreference(globals.theme)) setPreference(globals.theme);
			if (!isStyleTheme(globals.styleTheme)) return;
			applyStyleTheme({
				theme: globals.styleTheme,
				derive: globals.styleDerive,
			});
		};
		context.channel.on(GLOBALS_UPDATED, handleGlobalsUpdated);
		return () => context.channel.off(GLOBALS_UPDATED, handleGlobalsUpdated);
	}, [context.channel]);

	return (
		<DocsContainer context={context} theme={getDocsTheme(preference)}>
			{children}
		</DocsContainer>
	);
}
