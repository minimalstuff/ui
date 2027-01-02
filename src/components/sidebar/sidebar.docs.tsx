import { AutoCollapseExample } from '#components/sidebar/examples/auto_collapse.example';
import { CustomClassesExample } from '#components/sidebar/examples/custom_classes.example';
import { EntriesWithoutIconExample } from '#components/sidebar/examples/entries_without_icon.example';
import { FineRailExample } from '#components/sidebar/examples/fine_rail.example';
import { FullAppExample } from '#components/sidebar/examples/full_app.example';
import { HiddenExample } from '#components/sidebar/examples/hidden.example';
import { IconsExample } from '#components/sidebar/examples/icons.example';
import { OverThePageExample } from '#components/sidebar/examples/over_the_page.example';
import { RailExample } from '#components/sidebar/examples/rail.example';
import { ResizableExample } from '#components/sidebar/examples/resizable.example';
import { RightSideExample } from '#components/sidebar/examples/right_side.example';
import { Sidebar } from '#components/sidebar/sidebar';
import {
	SIDEBAR_STATES,
	type SidebarState,
} from '#components/sidebar/sidebar.states';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const ignoreOpenChange = (): void => undefined;

const ignoreWidthChange = (): void => undefined;

export const sidebarDocs = defineComponentDocs<SidebarState>({
	name: 'Sidebar',
	section: 'Display',
	summary:
		'A navigation column next to the page, driven by a `SidebarProvider` and folded by a `SidebarToggle`. It folds to `icons`, a `rail` or `hidden`, can be resized, and below a breakpoint opens over the page as a dialog. Fill it with `SidebarLink`, `SidebarButton`, `SidebarSection` and `SidebarMenu`.',
	nativeElement: 'nav',
	render: ({
		label,
		isOpen = true,
		hasHeaderAndFooter = false,
		isResizable = false,
		overlayBelow = 'never',
		...props
	}) => (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={ignoreOpenChange}
			overlayBelow={overlayBelow}
		>
			<div className="flex h-48 w-96 gap-2">
				<Sidebar
					{...props}
					label={label}
					header={hasHeaderAndFooter ? 'Workspace' : undefined}
					footer={hasHeaderAndFooter ? 'Signed in' : undefined}
					onWidthChange={isResizable ? ignoreWidthChange : undefined}
				>
					<a href="https://example.com/item">Item</a>
				</Sidebar>
				<span className="text-xs">{label}</span>
			</div>
		</SidebarProvider>
	),
	controls: [
		{ kind: 'choice', prop: 'collapsed', options: ['icons', 'rail', 'hidden'] },
		{ kind: 'choice', prop: 'railSize', options: ['sm', 'md'] },
		{ kind: 'toggle', prop: 'collapsedTooltips' },
		{ kind: 'choice', prop: 'side', options: ['left', 'right'] },
		{ kind: 'toggle', prop: 'isResizable' },
		{ kind: 'toggle', prop: 'hasHeaderAndFooter' },
		{ kind: 'toggle', prop: 'isOpen' },
		{
			kind: 'choice',
			prop: 'overlayBelow',
			options: ['md', 'lg', 'xl', 'never'],
		},
		{ kind: 'choice', prop: 'as', options: ['nav', 'aside'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'headerClassName' },
		{ kind: 'text', prop: 'contentClassName' },
		{ kind: 'text', prop: 'footerClassName' },
		{ kind: 'text', prop: 'overlayClassName' },
		{ kind: 'text', prop: 'backdropClassName' },
		{ kind: 'text', prop: 'closeButtonClassName' },
	],
	states: SIDEBAR_STATES,
	contrastPairs: ['ink', 'selected-ink', 'focus'],
	examples: [
		{
			name: 'Folded to icons',
			description:
				'Folded to `icons`, the entries keep their icon, with their label in a tooltip. The toggle folds and unfolds the column.',
			component: IconsExample,
			source: EXAMPLE_SOURCES['./examples/icons.example.tsx'],
		},
		{
			name: 'Folded to a rail',
			description: 'Folded to a `rail`: each icon above its label.',
			component: RailExample,
			source: EXAMPLE_SOURCES['./examples/rail.example.tsx'],
		},
		{
			name: 'Folded to a thin rail',
			description:
				'`railSize="sm"`: a thinner rail, labels on two lines, a tooltip on the cut ones, and a shadow while more entries are below.',
			component: FineRailExample,
			source: EXAMPLE_SOURCES['./examples/fine_rail.example.tsx'],
		},
		{
			name: 'Folding by itself',
			description:
				'`collapseBelow={1100}` on the provider: narrower than that the column folds, whatever the preference. Resize the window.',
			component: AutoCollapseExample,
			source: EXAMPLE_SOURCES['./examples/auto_collapse.example.tsx'],
		},
		{
			name: 'Hidden when folded',
			description:
				'Folded with `collapsed="hidden"`, the default: the column leaves the view.',
			component: HiddenExample,
			source: EXAMPLE_SOURCES['./examples/hidden.example.tsx'],
		},
		{
			name: 'Entries without an icon',
			description:
				'Entries need no `icon`: none takes room in the open column, and the narrowed column shows the initial of the label.',
			component: EntriesWithoutIconExample,
			source: EXAMPLE_SOURCES['./examples/entries_without_icon.example.tsx'],
		},
		{
			name: 'A whole page',
			description:
				'An `AppBar` holds the toggle, the column sits next to the content.',
			component: FullAppExample,
			source: EXAMPLE_SOURCES['./examples/full_app.example.tsx'],
		},
		{
			name: 'Resizable',
			description:
				'Drag the inner edge, use the arrow keys, click it to cycle the widths, double-click to reset.',
			component: ResizableExample,
			source: EXAMPLE_SOURCES['./examples/resizable.example.tsx'],
		},
		{
			name: 'On the right',
			description:
				'`side="right"` puts the column on the right, with its tooltips and menus opening towards the page.',
			component: RightSideExample,
			source: EXAMPLE_SOURCES['./examples/right_side.example.tsx'],
		},
		{
			name: 'Over the page',
			description:
				'Below the breakpoint the sidebar opens over the page: narrow the window and press the toggle.',
			component: OverThePageExample,
			source: EXAMPLE_SOURCES['./examples/over_the_page.example.tsx'],
		},
		{
			name: 'Custom classes',
			description:
				'Every class prop of the column. The last three show over the page, on a narrow screen.',
			component: CustomClassesExample,
			source: EXAMPLE_SOURCES['./examples/custom_classes.example.tsx'],
		},
	],
});
