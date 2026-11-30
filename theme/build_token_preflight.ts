import { resolvePaletteColor } from '#theme/resolve_palette_color.ts';
import { getModeSourceName, type ColorMode } from '#theme/token_names.ts';
import type {
	ColorReference,
	ColorToken,
	SchemeToken,
	Token,
	ValueToken,
} from '#theme/token_types.ts';

type DeclarationBlocks = {
	readonly rootDeclarations: readonly string[];
	readonly darkDeclarations: readonly string[];
};

const COLOR_MODES: readonly ColorMode[] = ['light', 'dark'];

function declare(name: string, value: string): string {
	return `\t${name}:${value};`;
}

function resolveSourceValue(
	reference: ColorReference,
	mode: ColorMode
): string {
	if ('aliasOf' in reference) {
		return `var(${getModeSourceName(reference.aliasOf, mode)})`;
	}
	return resolvePaletteColor(reference);
}

function buildColorBlocks(token: ColorToken): DeclarationBlocks {
	const sources = COLOR_MODES.map((mode) => ({
		mode,
		sourceName: getModeSourceName(token.name, mode),
		reference: mode === 'light' ? token.light : token.dark,
	}));
	return {
		rootDeclarations: [
			...sources.map(({ mode, sourceName, reference }) =>
				declare(sourceName, resolveSourceValue(reference, mode))
			),
			declare(token.name, `var(${sources[0].sourceName})`),
		],
		darkDeclarations: [declare(token.name, `var(${sources[1].sourceName})`)],
	};
}

function buildSchemeBlocks(token: SchemeToken): DeclarationBlocks {
	return {
		rootDeclarations: [declare(token.name, token.light)],
		darkDeclarations: [declare(token.name, token.dark)],
	};
}

function buildValueBlocks(token: ValueToken): DeclarationBlocks {
	return {
		rootDeclarations: [declare(token.name, token.value)],
		darkDeclarations: [],
	};
}

function buildBlocks(token: Token): DeclarationBlocks {
	switch (token.type) {
		case 'color':
			return buildColorBlocks(token);
		case 'scheme':
			return buildSchemeBlocks(token);
		case 'value':
			return buildValueBlocks(token);
		case 'listed':
			return { rootDeclarations: [], darkDeclarations: [] };
	}
}

/**
 * The token preflight of `style.css`: every light and dark source, every
 * resolved token mapped to its light source, and the mode-less tokens under
 * `:where(:root)`, then the resolved tokens remapped to their dark source
 * under `:where(.dark)`. Both selectors have no specificity, so any
 * declaration of an app wins whatever the load order.
 */
export function buildTokenPreflight(tokens: readonly Token[]): string {
	const blocks = tokens.map(buildBlocks);
	const rootDeclarations = blocks.flatMap((block) => block.rootDeclarations);
	const darkDeclarations = blocks.flatMap((block) => block.darkDeclarations);
	return [
		`:where(:root){\n${rootDeclarations.join('\n')}\n}`,
		`:where(.dark){\n${darkDeclarations.join('\n')}\n}`,
	].join('\n');
}
