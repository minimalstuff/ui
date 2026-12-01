import { buildProbeValue, type ProbeMode } from '#theme/build_probe_value.ts';
import { classifyProbeKind, type ProbeKind } from '#theme/probe_kind.ts';
import { getModeSourceName } from '#theme/token_names.ts';
import type { Token } from '#theme/token_types.ts';

export type ProbeEntry = {
	/** Name of the manifest token the entry stands for. */
	readonly token: string;
	/** The custom property the probe sets: a mode source for a token that depends on the mode, else the token itself. */
	readonly property: string;
	readonly kind: ProbeKind;
	readonly value: string;
	readonly mode?: ProbeMode;
};

export type ProbeTheme = {
	readonly entries: readonly ProbeEntry[];
	/** Declarations on `:root`: they beat the token preflight, whose selectors have no specificity. */
	readonly css: string;
	/** Tokens the probe leaves alone: the library's JavaScript sets them. */
	readonly unprobedTokens: readonly string[];
};

const MODES: readonly ProbeMode[] = ['light', 'dark'];

function readDefaultValue(token: Readonly<Token>): string {
	if (token.type === 'value') return token.value.trim();
	if (token.type === 'listed') return token.fallback?.trim() ?? '';
	return '';
}

function hasModeSources(token: Readonly<Token>): boolean {
	return token.type === 'color' || token.type === 'mode-value';
}

function buildEntries(
	token: Readonly<Token>,
	kind: ProbeKind,
	ordinal: number
): ProbeEntry[] {
	const defaultValue = readDefaultValue(token);
	if (!hasModeSources(token)) {
		const value = buildProbeValue({
			kind,
			index: ordinal,
			defaultValue,
			mode: 'light',
		});
		return [{ token: token.name, property: token.name, kind, value }];
	}
	return MODES.map((mode) => ({
		token: token.name,
		property: getModeSourceName(token.name, mode),
		kind,
		mode,
		value: buildProbeValue({ kind, index: ordinal, defaultValue, mode }),
	}));
}

function buildCss(entries: readonly ProbeEntry[]): string {
	const declarations = entries.map(
		({ property, value }) => `\t${property}:${value};`
	);
	return `:root{\n${declarations.join('\n')}\n}`;
}

/**
 * The probe theme (spec 9.3), generated from the manifest at test time: every
 * token and every hook gets a value of its own kind that is valid for its
 * property, in the magnitude of its default, and different from the default
 * and from every other probe value of the same kind. A token that depends on
 * the mode gets one value per mode source. It never ships.
 */
export function buildProbeTheme(tokens: readonly Token[]): ProbeTheme {
	const ordinalByKind = new Map<ProbeKind, number>();
	const entries: ProbeEntry[] = [];
	const unprobedTokens: string[] = [];
	for (const token of tokens) {
		const kind = classifyProbeKind(token);
		if (kind === undefined) {
			unprobedTokens.push(token.name);
			continue;
		}
		const ordinal = ordinalByKind.get(kind) ?? 0;
		ordinalByKind.set(kind, ordinal + 1);
		entries.push(...buildEntries(token, kind, ordinal));
	}
	return { entries, css: buildCss(entries), unprobedTokens };
}
