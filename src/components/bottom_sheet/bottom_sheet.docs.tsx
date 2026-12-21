import {
	BOTTOM_SHEET_STATES,
	type BottomSheetState,
} from '#components/bottom_sheet/bottom_sheet.states';
import { BottomSheetTrigger } from '#components/bottom_sheet/bottom_sheet_trigger';
import { ActionSheetExample } from '#components/bottom_sheet/examples/action_sheet.example';
import { CenteredExample } from '#components/bottom_sheet/examples/centered.example';
import { CommentsExample } from '#components/bottom_sheet/examples/comments.example';
import { FormWithComboboxExample } from '#components/bottom_sheet/examples/form_with_combobox.example';
import { WithoutHeaderExample } from '#components/bottom_sheet/examples/without_header.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

export const bottomSheetDocs = defineComponentDocs<BottomSheetState>({
	name: 'BottomSheet',
	section: 'Overlays',
	summary:
		'A modal sheet attached to the bottom edge, with the same focus handling, stacking and footer slot as `Modal`. Drag the handle or the header down to close it, or tap the handle. While it is open it sits above the virtual keyboard and bottom toasts move to the top. The owner holds `isOpen` and closes it from `onClose`, which says how the visitor closed it.',
	render: (props) => <BottomSheetTrigger {...props} />,
	controls: [
		{ kind: 'text', prop: 'label', initial: 'Comments' },
		{ kind: 'choice', prop: 'height', options: ['auto', 'fixed'] },
		{ kind: 'choice', prop: 'wideLayout', options: ['sheet', 'center'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'expandable' },
		{ kind: 'toggle', prop: 'isDismissible' },
		{ kind: 'toggle', prop: 'hasFooter' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'headerClassName' },
		{ kind: 'text', prop: 'footerClassName' },
		{ kind: 'text', prop: 'closeButtonClassName' },
		{ kind: 'text', prop: 'expandButtonClassName' },
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'text', prop: 'backdropClassName' },
	],
	states: BOTTOM_SHEET_STATES,
	contrastPairs: ['ink', 'focus'],
	examples: [
		{
			name: 'Comments',
			description:
				'A list taller than the sheet scrolls under the header while the composer stays pinned in the footer. `--ms-sheet-height` sets the height of a `fixed` sheet.',
			component: CommentsExample,
			source: EXAMPLE_SOURCES['./examples/comments.example.tsx'],
		},
		{
			name: 'Action sheet',
			description: 'An `auto` height sheet that fits a short list of actions.',
			component: ActionSheetExample,
			source: EXAMPLE_SOURCES['./examples/action_sheet.example.tsx'],
		},
		{
			name: 'Form with a combobox',
			description:
				'The list of a `Combobox` opens inside the sheet and stays within the viewport; a `ModalFooter` pins the save button.',
			component: FormWithComboboxExample,
			source: EXAMPLE_SOURCES['./examples/form_with_combobox.example.tsx'],
		},
		{
			name: 'Without a header',
			description:
				'`aria-label` names a sheet with no `title`: it has no header row, the handle is the way to close it, and `onClose` receives the reason (`handle`, `drag`, `escape`...).',
			component: WithoutHeaderExample,
			source: EXAMPLE_SOURCES['./examples/without_header.example.tsx'],
		},
		{
			name: 'Centered from the sm breakpoint',
			description:
				'`wideLayout="center"` shows a window in the middle of the viewport from `sm` up, with no handle; below `sm` it stays a sheet.',
			component: CenteredExample,
			source: EXAMPLE_SOURCES['./examples/centered.example.tsx'],
		},
	],
});
