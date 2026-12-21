import { Button } from '#components/button/button';
import { ConfirmModal } from '#components/modal/confirm_modal';
import {
	CONFIRM_MODAL_STATES,
	type ConfirmModalState,
} from '#components/modal/confirm_modal.states';
import { AsyncConfirmExample } from '#components/modal/examples/async_confirm.example';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_LABEL = 'Confirm action';
const DESCRIPTION = 'This cannot be undone.';

function waitForever(): Promise<void> {
	return new Promise(() => undefined);
}

function renderConfirmTrigger({
	label = DEFAULT_LABEL,
	hasDescription = true,
	isLoading = false,
	...defaults
}: Readonly<Partial<ConfirmModalState>>) {
	const handleOpen = () => {
		void ConfirmModal.call({
			...defaults,
			onConfirm: isLoading ? waitForever : undefined,
			title: label,
			children: hasDescription ? DESCRIPTION : undefined,
		});
	};

	return (
		<Button aria-haspopup="dialog" onClick={handleOpen}>
			Open confirm
		</Button>
	);
}

export const confirmModalDocs = defineComponentDocs<ConfirmModalState>({
	name: 'ConfirmModal',
	section: 'Overlays',
	summary:
		'A confirmation dialog opened with `ConfirmModal.call(props)`, which resolves to whether the user confirmed. It is an `alertdialog` with initial focus on Cancel; an async `onConfirm` keeps it open and loading until it settles. A `ModalProvider` must be mounted once.',
	render: renderConfirmTrigger,
	controls: [
		{ kind: 'text', prop: 'label', initial: DEFAULT_LABEL },
		{
			kind: 'choice',
			prop: 'confirmColor',
			options: ['primary', 'danger', 'success', 'info'],
		},
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'text', prop: 'backdropClassName' },
	],
	states: CONFIRM_MODAL_STATES,
	contrastPairs: ['ink', 'tone-ink', 'focus'],
	examples: [
		{
			name: 'Waiting for the action',
			description:
				'An `onConfirm` that returns a promise keeps the dialog open: the confirm button shows it is loading, focus stays inside, and the dialog closes once the promise resolves.',
			component: AsyncConfirmExample,
			source: EXAMPLE_SOURCES['./examples/async_confirm.example.tsx'],
		},
	],
});
