import { Sidebar } from '#components/sidebar/sidebar';
import { SidebarProvider } from '#components/sidebar/sidebar_provider';
import { SidebarToggle } from '#components/sidebar/sidebar_toggle';
import {
	SIDEBAR_TOGGLE_STATES,
	type SidebarToggleState,
} from '#components/sidebar/sidebar_toggle.states';
import { defineComponentDocs } from '#site/docs_format.ts';

const ignoreOpenChange = (): void => undefined;

export const sidebarToggleDocs = defineComponentDocs<SidebarToggleState>({
	name: 'SidebarToggle',
	section: 'Display',
	summary:
		'The button that folds and unfolds the `Sidebar` of the closest `SidebarProvider`, or opens it over the page on a small screen. Put it anywhere inside the provider, typically in the `AppBar`.',
	nativeElement: 'button',
	render: ({ label, isOpen = true, ...props }) => (
		<SidebarProvider
			isOpen={isOpen}
			onOpenChange={ignoreOpenChange}
			overlayBelow="never"
		>
			<SidebarToggle {...props} />
			<span className="text-xs">{label}</span>
			<Sidebar label={label} className="h-8">
				<span className="text-xs">column</span>
			</Sidebar>
		</SidebarProvider>
	),
	controls: [
		{ kind: 'toggle', prop: 'isOpen' },
		{ kind: 'choice', prop: 'size', options: ['xs', 'sm', 'md', 'lg'] },
		{
			kind: 'choice',
			prop: 'variant',
			options: ['solid', 'subtle', 'outline', 'ghost'],
		},
		{
			kind: 'choice',
			prop: 'color',
			options: ['primary', 'danger', 'neutral', 'success', 'info'],
		},
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	matrix: { rows: 'variant', columns: 'size' },
	states: SIDEBAR_TOGGLE_STATES,
	contrastPairs: ['on-tone', 'tone-ink', 'ink', 'focus'],
	examples: [],
});
