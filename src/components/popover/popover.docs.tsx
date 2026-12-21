import { Button } from '#components/button/button';
import { ControlledExample } from '#components/popover/examples/controlled.example';
import { FilterContent } from '#components/popover/examples/filter_content.example';
import { InModalExample } from '#components/popover/examples/in_modal.example';
import { TallContentExample } from '#components/popover/examples/tall_content.example';
import { Popover } from '#components/popover/popover';
import type { PopoverDefaults } from '#components/popover/popover';
import { POPOVER_STATES } from '#components/popover/popover.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const PANEL_SLOT_SIZE_CLASS_NAME = 'min-h-72 min-w-72';

export const popoverDocs = defineComponentDocs<PopoverDefaults>({
	name: 'Popover',
	section: 'Overlays',
	summary:
		'A non-modal panel anchored to a trigger that holds free content. Clicking inside never closes it: it closes on a second trigger click, Escape, a pointer down outside, or focus leaving the panel and the trigger.',
	nativeElement: 'span',
	render: (props) => (
		<div className={PANEL_SLOT_SIZE_CLASS_NAME}>
			<Popover
				{...props}
				aria-label="Display options"
				trigger={<Button>Display</Button>}
			>
				<FilterContent />
			</Popover>
		</div>
	),
	controls: [
		{
			kind: 'choice',
			prop: 'side',
			options: ['bottom', 'top', 'left', 'right'],
		},
		{ kind: 'choice', prop: 'align', options: ['start', 'center', 'end'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'panelClassName' },
	],
	states: POPOVER_STATES,
	contrastPairs: ['ink'],
	examples: [
		{
			name: 'Controlled',
			description:
				'`isOpen` and `onOpenChange` hand the state to the owner; `details.reason` says why each change happened.',
			component: ControlledExample,
			source: EXAMPLE_SOURCES['./examples/controlled.example.tsx'],
		},
		{
			name: 'In a modal',
			description:
				'Escape closes the popover first, then the modal. A `ModalProvider` must be mounted once.',
			component: InModalExample,
			source: EXAMPLE_SOURCES['./examples/in_modal.example.tsx'],
		},
		{
			name: 'Tall content',
			description:
				'A panel taller than the viewport shrinks to it and scrolls, so every control stays reachable.',
			component: TallContentExample,
			source: EXAMPLE_SOURCES['./examples/tall_content.example.tsx'],
		},
	],
});
