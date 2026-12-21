import { NarrowWidthExample } from '#components/side_panel/examples/narrow_width.example';
import { ReturnFocusExample } from '#components/side_panel/examples/return_focus.example';
import {
	SIDE_PANEL_STATES,
	type SidePanelState,
} from '#components/side_panel/side_panel.states';
import { SidePanelDemo } from '#components/side_panel/side_panel_trigger';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

export const sidePanelDocs = defineComponentDocs<SidePanelState>({
	name: 'SidePanel',
	section: 'Overlays',
	summary:
		'A non-modal panel docked to one side of the page, such as an assistant or a details column. It has no backdrop, no focus trap and no scroll lock: the page stays usable beside it. From the `overlayBelow` width up it is a column of the layout that widens as it opens, below it it slides over the page. The owner holds `isOpen`; the panel unmounts after its exit. The frame below stands for the page: open and close the panel to see the column move.',
	render: (props) => <SidePanelDemo {...props} />,
	controls: [
		{ kind: 'text', prop: 'label', initial: 'Details' },
		{ kind: 'choice', prop: 'side', options: ['right', 'left'] },
		{ kind: 'choice', prop: 'size', options: ['sm', 'md', 'lg'] },
		{ kind: 'choice', prop: 'overlayBelow', options: ['lg', 'xl', 'never'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{
			kind: 'choice',
			prop: 'collapseIcon',
			options: [
				'i-tabler-layout-sidebar-left-collapse',
				'i-mdi-close',
				'i-mdi-page-layout-sidebar-left',
			],
		},
		{ kind: 'toggle', prop: 'isOpen' },
		{ kind: 'toggle', prop: 'isResizable' },
		{ kind: 'toggle', prop: 'hasActions' },
		{ kind: 'toggle', prop: 'hasFooter' },
		{ kind: 'toggle', prop: 'focusOnOpen' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'collapseLabel' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'text', prop: 'headerClassName' },
		{ kind: 'text', prop: 'footerClassName' },
		{ kind: 'text', prop: 'collapseButtonClassName' },
		{ kind: 'text', prop: 'resizeHandleClassName' },
	],
	states: SIDE_PANEL_STATES,
	stateMinWidth: '32rem',
	contrastPairs: ['ink', 'focus'],
	examples: [
		{
			name: 'Narrow width from the hook',
			description:
				'A search column narrower than the `sm` size: set the `--ms-side-panel-width-sm` hook once on a parent, as a length.',
			component: NarrowWidthExample,
			source: EXAMPLE_SOURCES['./examples/narrow_width.example.tsx'],
		},
		{
			name: 'Focus returns to a button that unmounts',
			description:
				'`focusOnOpen` moves focus to the heading when the panel opens, and `returnFocusRef` names where it goes back to when the opener is not in the page while the panel is open.',
			component: ReturnFocusExample,
			source: EXAMPLE_SOURCES['./examples/return_focus.example.tsx'],
		},
	],
});
