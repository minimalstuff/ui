import { SidebarLink } from '#components/sidebar/sidebar_link';
import { SidebarSection } from '#components/sidebar/sidebar_section';
import {
	SIDEBAR_SECTION_STATES,
	type SidebarSectionState,
} from '#components/sidebar/sidebar_section.states';
import { defineComponentDocs } from '#site/docs_format.ts';
import { SidebarEntryFrame } from '#testing/states/sidebar_entry_frame.tsx';

export const sidebarSectionDocs = defineComponentDocs<SidebarSectionState>({
	name: 'SidebarSection',
	section: 'Display',
	summary:
		'A titled group of entries in a `Sidebar`. In an `icons` or `rail` column the title is hidden and a separator marks the group.',
	nativeElement: 'div',
	render: ({ mode = 'expanded', ...props }) => (
		<SidebarEntryFrame
			mode={mode}
			label={`Section ${mode} ${props.unstyled ? 'unstyled' : 'styled'}`}
		>
			<SidebarSection {...props} title="Projects">
				<SidebarLink href="https://example.com/inbox" icon="ms-icon-info">
					Inbox
				</SidebarLink>
			</SidebarSection>
		</SidebarEntryFrame>
	),
	controls: [
		{ kind: 'choice', prop: 'mode', options: ['expanded', 'icons', 'rail'] },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
	],
	states: SIDEBAR_SECTION_STATES,
	contrastPairs: ['ink'],
	examples: [],
});
