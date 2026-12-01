import {
	matchesHook,
	matchesToken,
} from '#storybook/theme_reference/matches_filter.ts';
import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';

export type ReferenceView = ThemeReference & {
	readonly tokenCount: number;
	readonly hookCount: number;
};

/** The sections and hook tables that hold at least one entry matching the query; a group whose component matches keeps all its hooks it matches itself. */
export function filterReference(
	reference: Readonly<ThemeReference>,
	query: string
): ReferenceView {
	const sections = reference.sections
		.map((section) => ({
			...section,
			tokens: section.tokens.filter((token) => matchesToken(token, query)),
		}))
		.filter((section) => section.tokens.length > 0);
	const hookGroups = reference.hookGroups
		.map((group) => ({
			...group,
			hooks: group.hooks.filter((hook) =>
				matchesHook(hook, group.component, query)
			),
		}))
		.filter((group) => group.hooks.length > 0);
	return {
		sections,
		hookGroups,
		tokenCount: sections.reduce((sum, { tokens }) => sum + tokens.length, 0),
		hookCount: hookGroups.reduce((sum, { hooks }) => sum + hooks.length, 0),
	};
}
