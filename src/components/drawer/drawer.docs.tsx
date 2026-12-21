import {
	DRAWER_STATES,
	type DrawerState,
} from '#components/drawer/drawer.states';
import { DrawerTrigger } from '#components/drawer/drawer_trigger';
import { LongContentExample } from '#components/drawer/examples/long_content.example';
import { NestedDrawersExample } from '#components/drawer/examples/nested_drawers.example';
import { WithConfirmModalExample } from '#components/drawer/examples/with_confirm_modal.example';
import { WithFormExample } from '#components/drawer/examples/with_form.example';
import { WithModalFooterExample } from '#components/drawer/examples/with_modal_footer.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

export const drawerDocs = defineComponentDocs<DrawerState>({
	name: 'Drawer',
	section: 'Overlays',
	summary:
		'A modal panel attached to the left or right edge, with the same focus handling, stacking and footer slot as `Modal`. The panel slides in and out unless the visitor prefers reduced motion. The owner holds `isOpen` and closes it from `onClose`.',
	render: (props) => <DrawerTrigger {...props} />,
	controls: [
		{ kind: 'text', prop: 'label', initial: 'Settings' },
		{ kind: 'choice', prop: 'size', options: ['sm', 'md', 'lg'] },
		{ kind: 'choice', prop: 'side', options: ['right', 'left'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'isDismissible' },
		{ kind: 'toggle', prop: 'isResizable' },
		{ kind: 'toggle', prop: 'hasFooter' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'headerClassName' },
		{ kind: 'text', prop: 'footerClassName' },
		{ kind: 'text', prop: 'closeButtonClassName' },
		{ kind: 'text', prop: 'resizeHandleClassName' },
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'text', prop: 'backdropClassName' },
	],
	states: DRAWER_STATES,
	contrastPairs: ['ink', 'focus'],
	examples: [
		{
			name: 'Long content',
			description:
				'Content taller than the panel scrolls under the header while the footer stays pinned.',
			component: LongContentExample,
			source: EXAMPLE_SOURCES['./examples/long_content.example.tsx'],
		},
		{
			name: 'With a form',
			description:
				'A submit button in the footer reaches the form in the body through its `form` attribute.',
			component: WithFormExample,
			source: EXAMPLE_SOURCES['./examples/with_form.example.tsx'],
		},
		{
			name: 'With a modal footer',
			description:
				'A `ModalFooter` inside the body renders in the same pinned place as the `footer` prop.',
			component: WithModalFooterExample,
			source: EXAMPLE_SOURCES['./examples/with_modal_footer.example.tsx'],
		},
		{
			name: 'With a confirmation',
			description:
				'A `ConfirmModal` opened from the drawer takes Escape first; focus returns inside the drawer. A `ModalProvider` must be mounted once.',
			component: WithConfirmModalExample,
			source: EXAMPLE_SOURCES['./examples/with_confirm_modal.example.tsx'],
		},
		{
			name: 'Nested drawers',
			description:
				'A drawer rendered inside another opens on top of it. Closing both returns focus to the first opener.',
			component: NestedDrawersExample,
			source: EXAMPLE_SOURCES['./examples/nested_drawers.example.tsx'],
		},
	],
});
