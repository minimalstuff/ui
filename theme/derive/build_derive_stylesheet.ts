import { DERIVE_SUPPORTS_GUARD } from '#theme/derive/derive_supports_guard.ts';
import { listGroupMembers } from '#theme/derive/list_group_members.ts';
import { renderDerivation } from '#theme/derive/render_derivation.ts';
import { getModeSourceName, type ColorMode } from '#theme/token_names.ts';
import type {
	ColorToken,
	DerivedColorToken,
	Token,
} from '#theme/token_types.ts';
import type { UIThemeGroup } from '#types/theme_group';

const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];

function readResolvedToken(tokenName: string): string {
	return `var(${tokenName})`;
}

function readSourceOf(mode: ColorMode): (tokenName: string) => string {
	return (tokenName) => `var(${getModeSourceName(tokenName, mode)})`;
}

function buildRootRule(tokens: readonly DerivedColorToken[]): string {
	const declarations = COLOR_MODES.flatMap((mode) =>
		tokens.map((token) => {
			const value = renderDerivation(
				token.derivation[mode],
				readSourceOf(mode)
			);
			return `${getModeSourceName(token.name, mode)}:${value};`;
		})
	);
	return `html{\n${declarations.join('\n')}\n}`;
}

function buildGroupRule(
	selector: string,
	tokens: readonly DerivedColorToken[],
	mode: ColorMode
): string {
	const declarations = tokens.map((token) => {
		const value = renderDerivation(token.derivation[mode], readResolvedToken);
		return `${token.name}:${value};`;
	});
	return `${selector}{\n${declarations.join('\n')}\n}`;
}

function buildGroupRules(
	group: UIThemeGroup,
	tokens: readonly DerivedColorToken[]
): readonly [light: string, dark: string] {
	const attribute = `[data-ms-theme~='${group}']`;
	return [
		buildGroupRule(`:where(${attribute})`, tokens, 'light'),
		buildGroupRule(
			`:where(.dark ${attribute},.dark${attribute})`,
			tokens,
			'dark'
		),
	];
}

/**
 * The source of `derive.css`, in the order that matters: the root rule that
 * recomputes the sources of a whole theme on `html`, then for every group the
 * local rule of the light mode and, after all of those, the local rules of the
 * dark mode, so a dark scope wins over a light one at the same specificity.
 * Everything sits behind the `@supports` guard.
 */
export function buildDeriveStylesheet(tokens: readonly Token[]): string {
	const colorTokens: readonly ColorToken[] = tokens.filter(
		(token) => token.type === 'color'
	);
	const derivedTokens = colorTokens.filter(
		(token) => token.origin === 'derived'
	);
	const groupRules = Array.from(
		listGroupMembers(colorTokens),
		([group, members]) => buildGroupRules(group, members)
	);
	return [
		`${DERIVE_SUPPORTS_GUARD}{`,
		buildRootRule(derivedTokens),
		...groupRules.map(([light]) => light),
		...groupRules.map(([, dark]) => dark),
		'}',
	].join('\n');
}
