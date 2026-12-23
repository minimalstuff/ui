import {
	ToasterDemo,
	ToasterStateDemo,
} from '#components/toast/examples/toaster_demo.example';
import {
	TOASTER_STATES,
	type ToasterState,
} from '#components/toast/toaster.states';
import { defineComponentDocs } from '#site/docs_format.ts';

export const toasterDocs = defineComponentDocs<ToasterState>({
	name: 'Toaster',
	section: 'Overlays',
	summary:
		'Renders the toasts shown with `toast()`. Mount it once at the app root: it positions the stack in a corner of the viewport (full width at the top or bottom on phones), above `Modal` and `Drawer`, and announces each toast to screen readers. Info toasts expire on a timer; warning, error and loading toasts, and toasts with an action, stay until dismissed. `toast.loading()` shows a spinner until another toast with the same id replaces it. Press F8 to jump to the toasts, Escape to close the focused one.',
	render: ({ tone, ...props }) =>
		tone === undefined ? (
			<ToasterDemo {...props} />
		) : (
			<ToasterStateDemo tone={tone} {...props} />
		),
	controls: [
		{
			kind: 'choice',
			prop: 'position',
			options: [
				'top-left',
				'top-center',
				'top-right',
				'bottom-left',
				'bottom-center',
				'bottom-right',
			],
		},
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'className' },
		{ kind: 'text', prop: 'toastClassName' },
	],
	states: TOASTER_STATES,
	contrastPairs: ['ink', 'focus'],
	examples: [],
});
