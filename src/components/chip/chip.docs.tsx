import { Chip } from '#components/chip/chip';
import type { ChipDefaults, ChipProps } from '#components/chip/chip';
import { CHIP_STATES } from '#components/chip/chip.states';
import { FilterGroupExample } from '#components/chip/examples/filter_group.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const STATE_ICON = 'ms-icon-info';
const STATE_BADGE = 12;

/** The props of `Chip` the docs set: its look and content, with a label of its own when none is given. */
type ChipDocsProps = ChipDefaults &
	Partial<Pick<ChipProps, 'disabled' | 'icon' | 'pressed'>> & {
		children?: ChipProps['children'];
		badge?: string;
		/** A state of the manifest: it draws an icon. */
		hasIcon?: boolean;
		/** A state of the manifest: it draws a badge. */
		hasBadge?: boolean;
	};

export const chipDocs = defineComponentDocs<ChipDocsProps>({
	name: 'Chip',
	section: 'Actions',
	summary:
		'A filter chip: a toggle button whose `pressed` prop is exposed as `aria-pressed` and shown with a checkmark. Related chips go in a `fieldset` with a `legend`.',
	nativeElement: 'button',
	render: ({ pressed = false, hasIcon, hasBadge, icon, badge, ...props }) => (
		<Chip
			{...props}
			pressed={pressed}
			icon={icon ?? (hasIcon ? STATE_ICON : undefined)}
			badge={badge ?? (hasBadge ? STATE_BADGE : undefined)}
		>
			{props.children ?? 'Action'}
		</Chip>
	),
	controls: [
		{ kind: 'text', prop: 'children', initial: 'Action' },
		{ kind: 'toggle', prop: 'pressed' },
		{ kind: 'toggle', prop: 'disabled' },
		{ kind: 'text', prop: 'icon' },
		{ kind: 'text', prop: 'badge' },
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
	],
	states: CHIP_STATES,
	contrastPairs: ['ink', 'selected', 'selected-ink', 'focus'],
	examples: [
		{
			name: 'Filter group',
			description:
				'Chips in a `fieldset`: each one toggles a genre and its badge is part of its accessible name.',
			component: FilterGroupExample,
			source: EXAMPLE_SOURCES['./examples/filter_group.example.tsx'],
		},
	],
});
