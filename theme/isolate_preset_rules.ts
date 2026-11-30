import type { Preset, Rule } from 'unocss';

type ShortcutEntry = Extract<
	NonNullable<Preset['shortcuts']>,
	readonly unknown[]
>[number];

function copyRule(rule: Rule): Rule {
	const copy = [...rule] as Rule;
	if (copy[2]) copy[2] = { ...copy[2] };
	return copy;
}

function copyShortcut(shortcut: ShortcutEntry): ShortcutEntry {
	if (!Array.isArray(shortcut)) return shortcut;
	const copy = [...shortcut] as typeof shortcut;
	if (copy[2]) copy[2] = { ...copy[2] };
	return copy;
}

/**
 * UnoCSS applies a preset's `prefix` by writing it into the meta of the
 * preset's rule tuples, and presetWind4 shares those tuples between every
 * instance in the process. A prefixed instance would therefore prefix the
 * rules of an unprefixed one, which Storybook's consumer config (an app-like
 * presetWind4) runs next to. The copies keep the prefix inside this instance.
 */
export function isolatePresetRules(preset: Readonly<Preset>): Preset {
	return {
		...preset,
		rules: preset.rules?.map(copyRule),
		shortcuts: Array.isArray(preset.shortcuts)
			? preset.shortcuts.map(copyShortcut)
			: preset.shortcuts,
	};
}
