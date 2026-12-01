import { splitSlots } from '#node-scripts/split_slots.ts';
import { findDerivedGroup } from '#theme/derive/find_derived_group.ts';
import { THEME_GROUP_BASES } from '#theme/derive/theme_group_bases.ts';
import { readColorLiteral } from '#theme/reference/read_color_literal.ts';
import { REFERENCE_SECTIONS } from '#theme/reference/reference_sections.ts';
import type {
	ReferenceHookGroup,
	ReferenceToken,
	ThemeReference,
} from '#theme/reference/theme_reference_types.ts';
import type {
	ColorToken,
	ListedToken,
	ModeValueToken,
	Token,
	ValueToken,
} from '#theme/token_types.ts';

type SlotsByToken = Readonly<Record<string, string>>;

function findBaseGroup(name: string): string | undefined {
	return Object.entries(THEME_GROUP_BASES).find(
		([, baseName]) => baseName === name
	)?.[0];
}

function describeColor(
	token: Readonly<ColorToken>,
	colorTokens: readonly ColorToken[],
	slots: readonly string[]
): ReferenceToken {
	const group =
		token.origin === 'derived'
			? findDerivedGroup(token, 'light', colorTokens)
			: findBaseGroup(token.name);
	return {
		name: token.name,
		nature: token.origin,
		group,
		isColor: true,
		isIcon: false,
		light: readColorLiteral(token, 'light', colorTokens),
		dark: readColorLiteral(token, 'dark', colorTokens),
		description: token.description,
		slots,
	};
}

function describeModeValue(
	token: Readonly<ModeValueToken>,
	slots: readonly string[]
): ReferenceToken {
	return {
		name: token.name,
		nature: 'plain',
		isColor: false,
		isIcon: false,
		light: token.light,
		dark: token.dark,
		description: token.description,
		slots,
	};
}

function describeValue(
	token: Readonly<ValueToken>,
	slots: readonly string[]
): ReferenceToken {
	return {
		name: token.name,
		nature: 'plain',
		isColor: false,
		isIcon: token.family === 'icon',
		light: token.value,
		description: token.description,
		slots,
	};
}

function describeToken(
	token: Readonly<Token>,
	colorTokens: readonly ColorToken[],
	slotsByToken: SlotsByToken
): ReferenceToken[] {
	const slots = splitSlots(slotsByToken[token.name]);
	switch (token.type) {
		case 'color':
			return [describeColor(token, colorTokens, slots)];
		case 'mode-value':
			return [describeModeValue(token, slots)];
		case 'value':
			return [describeValue(token, slots)];
		case 'scheme':
		case 'listed':
			return [];
	}
}

function buildHookGroups(hooks: readonly ListedToken[]): ReferenceHookGroup[] {
	const hooksByComponent = new Map<
		string,
		ReferenceHookGroup['hooks'][number][]
	>();
	for (const hook of hooks) {
		const group = hooksByComponent.get(hook.component) ?? [];
		group.push({
			name: hook.name,
			fallback: hook.fallback ?? '',
			description: hook.description,
		});
		hooksByComponent.set(hook.component, group);
	}
	return Array.from(hooksByComponent, ([component, componentHooks]) => ({
		component,
		hooks: componentHooks,
	}));
}

/**
 * The contract as the Theme page lists it, generated from the manifest: the
 * documented tokens by section, and the hooks of each component with their
 * fallback. `slotsByToken` is the committed output of the style check.
 */
export function buildThemeReference(
	tokens: readonly Token[],
	slotsByToken: SlotsByToken
): ThemeReference {
	const colorTokens = tokens.filter(
		(token): token is ColorToken => token.type === 'color'
	);
	const contractTokens = tokens.filter(({ kind }) => kind === 'contract');
	const sections = REFERENCE_SECTIONS.map(({ id, label, families }) => ({
		id,
		label,
		tokens: contractTokens
			.filter(({ family }) =>
				families.some((candidate) => candidate === family)
			)
			.flatMap((token) => describeToken(token, colorTokens, slotsByToken)),
	}));
	const hooks = tokens.filter(
		(token): token is ListedToken =>
			token.type === 'listed' && token.kind === 'hook'
	);
	return { sections, hookGroups: buildHookGroups(hooks) };
}
