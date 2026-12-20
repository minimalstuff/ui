import { describe, expect, it } from 'vitest';

import { selectContrastMeasures } from '#site/component_page/accessibility/select_contrast_measures.ts';

describe('selectContrastMeasures', () => {
	it('should keep the pairs of the asked types in the asked mode', () => {
		const measures = selectContrastMeasures('', 'dark', ['on-tone']);

		expect(measures.length).toBeGreaterThan(0);
		expect(
			measures.every(({ mode, type }) => mode === 'dark' && type === 'on-tone')
		).toBe(true);
	});
});
