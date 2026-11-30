import { createGenerator, presetWind4, type UnoGenerator } from 'unocss';

import libraryConfig from '#library-config';

export type ClassNameDetector = {
	/** True when a default, unprefixed presetWind4 or the library generates CSS for the token. */
	isUtility(token: string): Promise<boolean>;
	/** True when the library's own config generates CSS for the token (or it is a marker class). */
	isGenerated(token: string): Promise<boolean>;
	/** True when a default, unprefixed presetWind4 generates CSS for the token. */
	isGeneratedByDefaultWind4(token: string): Promise<boolean>;
};

const INTERACTIVE_VARIANT_PREFIX = 'interactive:';
const ICON_CLASS_PATTERN = /^(?:ms-)?i-[a-z0-9]+(?:-[a-z0-9]+)+$/;
const UNPREFIXED_ICON_CLASS_PATTERN = /^i-/;

/**
 * Classes the library puts on elements without generating any CSS for them:
 * `group` and `peer` markers read by `group-[...]:` and `peer-[...]:`
 * variants, and the global classes of `tabs.css`.
 */
const LIBRARY_CLASSES_WITHOUT_UTILITY = new Set([
	'ms-group',
	'ms-peer',
	'ms-tabs-panel-inner',
	'ms-tabs-indicator',
]);

async function canGenerate(
	generator: UnoGenerator,
	token: string
): Promise<boolean> {
	try {
		return Boolean(await generator.parseToken(token));
	} catch {
		return false;
	}
}

function memoize(
	check: (token: string) => Promise<boolean>
): (token: string) => Promise<boolean> {
	const results = new Map<string, Promise<boolean>>();
	return (token) => {
		const known = results.get(token);
		if (known) return known;
		const pending = check(token);
		results.set(token, pending);
		return pending;
	};
}

/**
 * Two generators tell a class string from any other literal: the library's
 * (prefixed, with its shortcuts and `interactive:` variant) and a default
 * presetWind4, which recognises every unprefixed utility a component might
 * still use. Icon classes are recognised by their shape, so the check never
 * loads an icon collection over the network.
 */
export async function createClassNameDetector(): Promise<ClassNameDetector> {
	const library = await createGenerator(libraryConfig);
	const unprefixed = await createGenerator({
		presets: [presetWind4()],
	});

	const isGenerated = memoize(async (token) => {
		if (LIBRARY_CLASSES_WITHOUT_UTILITY.has(token)) return true;
		if (token.startsWith('ms-') && ICON_CLASS_PATTERN.test(token)) return true;
		return canGenerate(library, token);
	});
	const isGeneratedByDefaultWind4 = memoize((token) =>
		canGenerate(unprefixed, token.replaceAll(INTERACTIVE_VARIANT_PREFIX, ''))
	);
	const isUtility = memoize(async (token) => {
		if (await isGenerated(token)) return true;
		if (UNPREFIXED_ICON_CLASS_PATTERN.test(token)) {
			return ICON_CLASS_PATTERN.test(token);
		}
		return isGeneratedByDefaultWind4(token);
	});
	return { isUtility, isGenerated, isGeneratedByDefaultWind4 };
}
