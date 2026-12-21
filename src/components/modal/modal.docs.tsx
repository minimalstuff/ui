import { Button } from '#components/button/button';
import { AlertDialogExample } from '#components/modal/examples/alert_dialog.example';
import { ComboboxInModalExample } from '#components/modal/examples/combobox_in_modal.example';
import { DismissGuardExample } from '#components/modal/examples/dismiss_guard.example';
import { FooterFromNestedComponentExample } from '#components/modal/examples/footer_from_nested_component.example';
import { InitialFocusExample } from '#components/modal/examples/initial_focus.example';
import { LongContentExample } from '#components/modal/examples/long_content.example';
import { LongContentWithFooterExample } from '#components/modal/examples/long_content_with_footer.example';
import { LongFormExample } from '#components/modal/examples/long_form.example';
import { MenuInModalExample } from '#components/modal/examples/menu_in_modal.example';
import { NonDismissibleExample } from '#components/modal/examples/non_dismissible.example';
import { RadioOptionsExample } from '#components/modal/examples/radio_options.example';
import { SettingsWithVerticalTabsExample } from '#components/modal/examples/settings_with_vertical_tabs.example';
import { SmallFormExample } from '#components/modal/examples/small_form.example';
import { StackedModalsExample } from '#components/modal/examples/stacked_modals.example';
import { Modal } from '#components/modal/modal';
import { MODAL_STATES, type ModalState } from '#components/modal/modal.states';
import { ModalFooter } from '#components/modal/modal_footer';
import { defineComponentDocs } from '#site/docs_format.ts';

const EXAMPLE_SOURCES = import.meta.glob<string>('./examples/*.example.tsx', {
	eager: true,
	query: '?raw',
	import: 'default',
});

const DEFAULT_LABEL = 'Modal title';

function renderModalTrigger({
	label = DEFAULT_LABEL,
	hasTitle = true,
	hasFooter = false,
	isDismissible = true,
	isAlert = false,
	...defaults
}: Readonly<Partial<ModalState>>) {
	const accessibleName = hasTitle ? { title: label } : { 'aria-label': label };
	const handleOpen = () => {
		void Modal.call({
			...defaults,
			...accessibleName,
			dismissible: isDismissible,
			role: isAlert ? 'alertdialog' : 'dialog',
			children: (close) => (
				<>
					<p>Content of the dialog.</p>
					{(hasFooter || !isDismissible) && (
						<ModalFooter>
							<Button onClick={close}>Done</Button>
						</ModalFooter>
					)}
				</>
			),
		});
	};

	return (
		<Button aria-haspopup="dialog" onClick={handleOpen}>
			Open modal
		</Button>
	);
}

export const modalDocs = defineComponentDocs<ModalState>({
	name: 'Modal',
	section: 'Overlays',
	summary:
		'A modal dialog opened with `Modal.call(props)`, which resolves when it closes. A `ModalProvider` must be mounted once, inside `UIProvider`. Focus is trapped, Escape closes it, and below the `sm` breakpoint it can become a bottom sheet.',
	render: renderModalTrigger,
	controls: [
		{ kind: 'text', prop: 'label', initial: DEFAULT_LABEL },
		{ kind: 'choice', prop: 'size', options: ['sm', 'md', 'lg', 'xl', 'full'] },
		{ kind: 'choice', prop: 'height', options: ['auto', 'fixed'] },
		{ kind: 'choice', prop: 'phoneLayout', options: ['center', 'sheet'] },
		{
			kind: 'choice',
			prop: 'radius',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
		{ kind: 'toggle', prop: 'hasFooter' },
		{ kind: 'toggle', prop: 'isAlert' },
		{ kind: 'toggle', prop: 'unstyled' },
		{ kind: 'text', prop: 'panelClassName' },
		{ kind: 'text', prop: 'backdropClassName' },
	],
	states: MODAL_STATES,
	contrastPairs: ['ink', 'focus'],
	examples: [
		{
			name: 'Long content',
			description:
				'Content taller than the dialog scrolls inside it, under the header.',
			component: LongContentExample,
			source: EXAMPLE_SOURCES['./examples/long_content.example.tsx'],
		},
		{
			name: 'Long content with a footer',
			description: '`ModalFooter` stays pinned under the scrolling content.',
			component: LongContentWithFooterExample,
			source:
				EXAMPLE_SOURCES['./examples/long_content_with_footer.example.tsx'],
		},
		{
			name: 'Not dismissible',
			description:
				'`dismissible={false}` ignores Escape, a click on the backdrop and the close button.',
			component: NonDismissibleExample,
			source: EXAMPLE_SOURCES['./examples/non_dismissible.example.tsx'],
		},
		{
			name: 'Alert dialog',
			description:
				'`role="alertdialog"` for an urgent message that needs a response; the content describes the dialog and Escape is ignored.',
			component: AlertDialogExample,
			source: EXAMPLE_SOURCES['./examples/alert_dialog.example.tsx'],
		},
		{
			name: 'Initial focus',
			description:
				'`initialFocusRef` wins over the first tabbable element for where focus lands on open.',
			component: InitialFocusExample,
			source: EXAMPLE_SOURCES['./examples/initial_focus.example.tsx'],
		},
		{
			name: 'Settings with vertical tabs',
			description:
				'A fixed-height dialog holding a form in vertical tabs that stay mounted: typed values survive a tab change and the save button stays visible.',
			component: SettingsWithVerticalTabsExample,
			source:
				EXAMPLE_SOURCES['./examples/settings_with_vertical_tabs.example.tsx'],
		},
		{
			name: 'Small form',
			description: 'Inputs and a select above a footer.',
			component: SmallFormExample,
			source: EXAMPLE_SOURCES['./examples/small_form.example.tsx'],
		},
		{
			name: 'Long form',
			description:
				'A form taller than the viewport scrolls while the footer stays.',
			component: LongFormExample,
			source: EXAMPLE_SOURCES['./examples/long_form.example.tsx'],
		},
		{
			name: 'Footer from a nested component',
			description:
				'`ModalFooter` is found even when a child component renders it.',
			component: FooterFromNestedComponentExample,
			source:
				EXAMPLE_SOURCES['./examples/footer_from_nested_component.example.tsx'],
		},
		{
			name: 'Dismiss guard',
			description:
				'`useDismissGuard` asks before closing a dirty form, with a `ConfirmModal`.',
			component: DismissGuardExample,
			source: EXAMPLE_SOURCES['./examples/dismiss_guard.example.tsx'],
		},
		{
			name: 'Combobox in a modal',
			description: 'Escape closes the open list first, then the dialog.',
			component: ComboboxInModalExample,
			source: EXAMPLE_SOURCES['./examples/combobox_in_modal.example.tsx'],
		},
		{
			name: 'Menu in a modal',
			description: 'Escape closes the open menu first, then the dialog.',
			component: MenuInModalExample,
			source: EXAMPLE_SOURCES['./examples/menu_in_modal.example.tsx'],
		},
		{
			name: 'Stacked modals',
			description:
				'A `ConfirmModal` opened from a modal sits on top; Escape closes the topmost first.',
			component: StackedModalsExample,
			source: EXAMPLE_SOURCES['./examples/stacked_modals.example.tsx'],
		},
		{
			name: 'Radio options',
			description: 'Focus starts on the checked radio.',
			component: RadioOptionsExample,
			source: EXAMPLE_SOURCES['./examples/radio_options.example.tsx'],
		},
	],
});
