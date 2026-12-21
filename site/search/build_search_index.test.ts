import { describe, expect, it } from 'vitest';

import { buildSearchIndex } from '#site/search/build_search_index.ts';

const INDEX = buildSearchIndex({
	pages: [
		{
			id: 'tokens',
			path: 'tokens',
			title: 'Theme tokens',
			group: 'Foundations',
			icon: 'i-mdi-palette-outline',
		},
	],
	components: [{ name: 'ConfirmModal', slug: 'confirm-modal' }],
	docsData: {
		ConfirmModal: {
			props: [
				{
					name: 'confirmColor',
					type: 'string',
					description: '',
					isRequired: false,
				},
			],
			history: [],
			testGroups: [],
		},
	},
	themeReference: {
		sections: [
			{
				id: 'colour',
				label: 'Colour',
				tokens: [
					{
						name: '--ms-color-ink',
						nature: 'base',
						isColor: true,
						isIcon: false,
						light: '#000',
						description: 'Text colour',
						slots: [],
					},
				],
			},
		],
		hookGroups: [],
	},
	releases: [
		{
			version: '1.0.0',
			date: '2026-01-01',
			compareUrl: undefined,
			items: [{ kind: 'Added', text: '`Chip` is **new**.' }],
		},
	],
	toSlug: () => 'confirm-modal',
});

describe('buildSearchIndex', () => {
	it('should point a prop at the Props tab of its component', () => {
		const prop = INDEX.find(({ kind }) => kind === 'Prop');

		expect(prop).toEqual({
			kind: 'Prop',
			title: 'confirmColor',
			detail: 'ConfirmModal',
			path: 'components/confirm-modal#props',
		});
	});

	it('should write a changelog entry without its markdown marks', () => {
		const entry = INDEX.find(({ kind }) => kind === 'Changelog');

		expect(entry?.title).toBe('Chip is new.');
	});

	it('should list a page, a component and a token', () => {
		expect(INDEX.map(({ kind }) => kind)).toEqual([
			'Page',
			'Component',
			'Prop',
			'Token',
			'Changelog',
		]);
	});
});
