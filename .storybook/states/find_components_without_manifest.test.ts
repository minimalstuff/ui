import { expect, test } from 'vitest';

import { findComponentsWithoutManifest } from '#storybook/states/find_components_without_manifest.ts';

const NO_EXCLUSION = new Set<string>();

test('should name a new exported component that has no manifest', () => {
	const result = findComponentsWithoutManifest(
		['Button', 'Fancy'],
		NO_EXCLUSION,
		['Button']
	);

	expect(result.missing).toEqual(['Fancy']);
});

test('should name a manifest whose component is no longer exported', () => {
	const result = findComponentsWithoutManifest(['Button'], NO_EXCLUSION, [
		'Button',
		'Gone',
	]);

	expect(result.orphans).toEqual(['Gone']);
});

test('should not ask a manifest of an excluded export or of a helper function', () => {
	const result = findComponentsWithoutManifest(
		['Button', 'ClientOnly', 'buttonClassName'],
		new Set(['ClientOnly']),
		['Button']
	);

	expect(result).toEqual({ missing: [], orphans: [] });
});
