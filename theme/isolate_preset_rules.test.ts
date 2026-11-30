import { createGenerator, presetWind4 } from 'unocss';
import { expect, test } from 'vitest';

import { isolatePresetRules } from '#theme/isolate_preset_rules.ts';

async function matchUtilities(
	prefix: string | undefined,
	isIsolated: boolean,
	classNames: string
): Promise<string[]> {
	const preset = presetWind4({ prefix });
	const generator = await createGenerator({
		presets: [isIsolated ? isolatePresetRules(preset) : preset],
	});
	const { matched } = await generator.generate(classNames, {
		preflights: false,
	});
	return [...matched];
}

test('should keep a prefixed instance from prefixing an unprefixed one created later', async () => {
	await matchUtilities('ms-', true, 'ms-gap-3 ms-flex');

	expect(await matchUtilities(undefined, false, 'gap-3 flex')).toEqual([
		'flex',
		'gap-3',
	]);
});

test('should still generate the prefixed utilities of the isolated instance', async () => {
	expect(await matchUtilities('ms-', true, 'ms-gap-3 ms-flex gap-3')).toEqual([
		'ms-flex',
		'ms-gap-3',
	]);
});
