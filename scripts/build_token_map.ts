import type { TokenRead } from '#node-scripts/style_check_report.ts';
import type { Token } from '#theme/token_types.ts';

/** Token, then slot, then the properties of that slot that read the token. */
export type TokenMap = Readonly<
	Record<string, Readonly<Record<string, readonly string[]>>>
>;

const VARIABLE_READ = /var\(\s*(--ms-[\w-]+)/g;
const MODE_SOURCE_PREFIX = /^--ms-(?:light|dark)-/;

function toManifestName(name: string): string {
	return name.replace(MODE_SOURCE_PREFIX, '--ms-');
}

function listReads(value: string): string[] {
	return Array.from(value.matchAll(VARIABLE_READ), ([, name]) =>
		toManifestName(name)
	);
}

/** The tokens a token's own value points at: `--ms-radius-control` is `var(--ms-radius-md)`, a derived colour aliases a base one. */
function listDependencies(token: Readonly<Token>): string[] {
	switch (token.type) {
		case 'value':
			return listReads(token.value);
		case 'listed':
			return listReads(token.fallback ?? '');
		case 'mode-value':
			return [...listReads(token.light), ...listReads(token.dark)];
		case 'color':
			return [token.light, token.dark].flatMap((reference) =>
				'aliasOf' in reference ? [toManifestName(reference.aliasOf)] : []
			);
		case 'scheme':
			return [];
	}
}

function expand(
	name: string,
	dependencies: ReadonlyMap<string, readonly string[]>,
	seen: Set<string>
): void {
	if (seen.has(name)) return;
	seen.add(name);
	for (const dependency of dependencies.get(name) ?? []) {
		expand(dependency, dependencies, seen);
	}
}

/**
 * The map of spec 9.3: which slot reads which token through which property.
 * A token read through the value of another token (a radius family that
 * points at a step of the scale) counts as read by the same slot and property.
 */
export function buildTokenMap(
	reads: readonly TokenRead[],
	tokens: readonly Token[]
): TokenMap {
	const dependencies = new Map(
		tokens.map((token) => [token.name, listDependencies(token)])
	);
	const propertiesByTokenAndSlot = new Map<string, Map<string, Set<string>>>();
	for (const [slot, property, name] of reads) {
		const reached = new Set<string>();
		expand(toManifestName(name), dependencies, reached);
		for (const token of reached) {
			const bySlot = propertiesByTokenAndSlot.get(token) ?? new Map();
			const properties = bySlot.get(slot) ?? new Set<string>();
			properties.add(property);
			bySlot.set(slot, properties);
			propertiesByTokenAndSlot.set(token, bySlot);
		}
	}
	return Object.fromEntries(
		Array.from(propertiesByTokenAndSlot)
			.sort(([first], [second]) => first.localeCompare(second))
			.map(([token, bySlot]) => [
				token,
				Object.fromEntries(
					Array.from(bySlot)
						.sort(([first], [second]) => first.localeCompare(second))
						.map(([slot, properties]) => [slot, Array.from(properties).sort()])
				),
			])
	);
}
