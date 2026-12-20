import { describe, expect, it } from 'vitest';

import type { RegisteredDocs } from '#site/docs_format.ts';
import { buildNavigation } from '#site/registry/build_navigation.ts';

const ConfirmModalDocs = {
	name: 'ConfirmModal',
	section: 'Overlays',
} as RegisteredDocs;

describe('buildNavigation', () => {
	it('should sort each section by name and give a documented component its page once', () => {
		const sections = buildNavigation([ConfirmModalDocs], {
			Actions: [],
			Forms: [],
			Display: [],
			Overlays: ['Popover', 'ConfirmModal', 'Tooltip'],
		});

		expect(sections.at(-1)).toEqual({
			title: 'Overlays',
			entries: [
				{
					name: 'ConfirmModal',
					slug: 'confirm-modal',
					docs: ConfirmModalDocs,
				},
				{ name: 'Popover', slug: 'popover' },
				{ name: 'Tooltip', slug: 'tooltip' },
			],
		});
	});
});
