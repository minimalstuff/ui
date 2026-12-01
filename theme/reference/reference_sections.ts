import type { TokenFamily } from '#theme/token_types.ts';

export type SectionDefinition = {
	readonly id: string;
	readonly label: string;
	readonly families: readonly TokenFamily[];
};

/** How the families of the manifest are grouped on the Theme page, in reading order. */
export const REFERENCE_SECTIONS: readonly SectionDefinition[] = [
	{ id: 'colour', label: 'Colours', families: ['color'] },
	{ id: 'radius', label: 'Radii', families: ['radius'] },
	{ id: 'border', label: 'Borders and focus', families: ['border', 'focus'] },
	{ id: 'shadow', label: 'Shadows', families: ['shadow'] },
	{
		id: 'typography',
		label: 'Typography',
		families: [
			'font-family',
			'heading',
			'font-size',
			'line-height',
			'font-weight',
			'letter-spacing',
		],
	},
	{ id: 'density', label: 'Density', families: ['spacing'] },
	{ id: 'motion', label: 'Motion', families: ['duration', 'ease', 'enter'] },
	{
		id: 'effects',
		label: 'Effects, disabled and press',
		families: ['effect', 'press'],
	},
	{ id: 'icons', label: 'Icons', families: ['icon'] },
];
