import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '#components/button/button';
import { AlertDialogExample } from '#components/modal/examples/alert_dialog.example';
import { ComboboxInModalExample } from '#components/modal/examples/combobox_in_modal.example';
import { DismissGuardExample } from '#components/modal/examples/dismiss_guard.example';
import { InitialFocusExample } from '#components/modal/examples/initial_focus.example';
import { MenuInModalExample } from '#components/modal/examples/menu_in_modal.example';
import { RadioOptionsExample } from '#components/modal/examples/radio_options.example';
import { SettingsWithVerticalTabsExample } from '#components/modal/examples/settings_with_vertical_tabs.example';
import { StackedModalsExample } from '#components/modal/examples/stacked_modals.example';
import { Modal, type ModalProps } from '#components/modal/modal';
import { MODAL_SHEET_STATES } from '#components/modal/modal.states.sheet';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { ConsumerUtilities } from '#storybook/consumer_utilities';
import { HoldExitStyle } from '#storybook/states/hold_exit_style';
import { withViewport } from '#testing/browser_environment.ts';
import {
	expectDialogCreatesNoContainingBlock,
	expectFocusOn,
	waitForMenuReady,
	waitForRemoval,
	waitPastModalExitAnimation,
} from '#testing/play_helpers.ts';

const DESKTOP_VIEWPORT = { width: 1280, height: 800 };
const TABLET_VIEWPORT = { width: 768, height: 1024 };
const PHONE_VIEWPORT = { width: 320, height: 568 };
const DESKTOP_BACKDROP_PADDING_TOP = '80px';
const TABLET_BACKDROP_PADDING_TOP = '48px';
const OPEN_DIALOGS_SELECTOR = '[aria-modal="true"][data-state="open"]';
const CLOSED_SHEET_SELECTOR = '[data-phone-layout=sheet][data-state=closed]';
const DIALOGS_OPEN_TIMEOUT_MS = 10_000;

function ModalTrigger(props: Readonly<ModalProps>) {
	const handleOpen = () => {
		void Modal.call(props);
	};

	return <Button onClick={handleOpen}>Open modal</Button>;
}

function renderWithProvider(ui: React.ReactNode) {
	return render(
		<>
			<ModalProvider />
			{ui}
		</>
	);
}

async function openModalFromTrigger(): Promise<HTMLElement> {
	await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
	return within(document.body).findByRole('dialog');
}

describe('Modal', () => {
	it('should open from the keyboard, cycle Tab inside and return focus to the trigger when Escape is pressed', async () => {
		renderWithProvider(
			<ModalTrigger title="Modal title">Modal content goes here.</ModalTrigger>
		);
		const body = within(document.body);
		const trigger = screen.getByRole('button', { name: 'Open modal' });

		await userEvent.tab();
		await expectFocusOn(trigger);
		await userEvent.keyboard('{Enter}');
		const dialog = await body.findByRole('dialog', { name: 'Modal title' });

		await expectDialogCreatesNoContainingBlock(dialog);
		await userEvent.tab();
		expect(dialog.contains(document.activeElement)).toBe(true);

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
		await expectFocusOn(trigger);
	});

	it.each([
		['desktop', DESKTOP_VIEWPORT, DESKTOP_BACKDROP_PADDING_TOP],
		['tablet', TABLET_VIEWPORT, TABLET_BACKDROP_PADDING_TOP],
	])(
		'should keep the %s backdrop padding when a consumer stylesheet loads after the library one',
		async (_viewportName, viewport, expectedPaddingTop) => {
			renderWithProvider(
				<ConsumerUtilities>
					<ModalTrigger title="Modal title">Content</ModalTrigger>
				</ConsumerUtilities>
			);

			await withViewport(viewport, async () => {
				const dialog = await openModalFromTrigger();
				const backdrop = dialog.parentElement as HTMLElement;

				expect(getComputedStyle(backdrop).paddingTop).toBe(expectedPaddingTop);
			});
		}
	);

	it.each([
		['styled', {}],
		[
			'unstyled',
			{ unstyled: true, panelClassName: 'bg-slate-900 text-slate-100 p-6' },
		],
	])(
		'should fill the viewport width at the bottom without a containing block when the %s phone sheet opens',
		async (_variantName, variantProps) => {
			renderWithProvider(
				<ModalTrigger title="Modal title" phoneLayout="sheet" {...variantProps}>
					On phones this dialog is a bottom sheet.
				</ModalTrigger>
			);

			await withViewport(PHONE_VIEWPORT, async () => {
				const dialog = await openModalFromTrigger();

				await waitFor(() => {
					const { bottom, width } = dialog.getBoundingClientRect();
					expect(bottom).toBe(window.innerHeight);
					expect(width).toBe(window.innerWidth);
				});
				await expectDialogCreatesNoContainingBlock(dialog);
			});
		}
	);

	it('should show every sheet variant at once when the viewport is a phone', async () => {
		await withViewport(PHONE_VIEWPORT, async () => {
			renderWithProvider(
				<>
					{MODAL_SHEET_STATES.states.map(({ name, props }) => {
						const { label, ...modalProps } = props;
						return (
							<ModalTrigger key={name} {...modalProps} title={label}>
								Content of the dialog.
							</ModalTrigger>
						);
					})}
				</>
			);

			for (const trigger of screen.getAllByRole('button')) {
				trigger.click();
			}

			await waitFor(
				() =>
					expect(document.querySelectorAll(OPEN_DIALOGS_SELECTOR)).toHaveLength(
						MODAL_SHEET_STATES.states.length
					),
				{ timeout: DIALOGS_OPEN_TIMEOUT_MS }
			);
		});
	});

	it('should keep the sheet on screen while it closes when the exit is held', async () => {
		renderWithProvider(
			<>
				<HoldExitStyle selector={CLOSED_SHEET_SELECTOR} />
				<ModalTrigger title="Closing sheet" phoneLayout="sheet">
					Content of the dialog.
				</ModalTrigger>
			</>
		);

		await withViewport(PHONE_VIEWPORT, async () => {
			await openModalFromTrigger();
			await userEvent.click(
				within(document.body).getByRole('button', { name: 'Close' })
			);

			await waitFor(() =>
				expect(document.querySelector(CLOSED_SHEET_SELECTOR)).not.toBeNull()
			);
		});
	});

	it('should be named by aria-label when it has no title', async () => {
		renderWithProvider(
			<ModalTrigger aria-label="Notice">This modal has no header.</ModalTrigger>
		);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		expect(
			await body.findByRole('dialog', { name: 'Notice' })
		).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
	});

	it('should open without a containing block and close on Escape when it is unstyled', async () => {
		renderWithProvider(
			<ModalTrigger
				title="Modal title"
				unstyled
				panelClassName="bg-slate-900 text-slate-100 border-2 border-fuchsia-500 rounded-none p-6"
				backdropClassName="bg-fuchsia-950/70"
			>
				Content
			</ModalTrigger>
		);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		const dialog = await body.findByRole('dialog', { name: 'Modal title' });
		await expectDialogCreatesNoContainingBlock(dialog);

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(body.queryByRole('dialog')).toBeNull();
	});

	it('should ignore Escape and close from its action when it is an alert dialog', async () => {
		renderWithProvider(<AlertDialogExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await body.findByRole('alertdialog', { name: 'Connection lost' });
		await userEvent.keyboard('{Escape}');
		await waitPastModalExitAnimation();
		expect(body.getByRole('alertdialog')).toBeInTheDocument();

		await userEvent.click(body.getByRole('button', { name: 'Reconnect' }));
		await waitForRemoval(() => body.queryByRole('alertdialog'));
	});

	it('should start focus on the initial focus button when one is given', async () => {
		renderWithProvider(<InitialFocusExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		const rejectButton = await body.findByRole('button', { name: 'Reject' });

		expect(rejectButton).toHaveFocus();
	});

	it('should keep typed values and the save button when the vertical tabs change', async () => {
		renderWithProvider(<SettingsWithVerticalTabsExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		const dialog = within(
			await body.findByRole('dialog', { name: 'Paramètres' })
		);

		await userEvent.click(dialog.getByRole('tab', { name: 'Général' }));
		await userEvent.keyboard('{ArrowDown}');
		expect(dialog.getByRole('tab', { name: 'Réseau' })).toHaveFocus();

		await userEvent.click(dialog.getByRole('tab', { name: 'Général' }));
		await userEvent.type(dialog.getByLabelText(/Description/), 'Mon serveur');
		await userEvent.click(dialog.getByRole('tab', { name: 'Avancé' }));
		await userEvent.click(dialog.getByRole('tab', { name: 'Général' }));

		expect(dialog.getByLabelText(/Description/)).toHaveValue('Mon serveur');
		expect(dialog.getByRole('button', { name: 'Enregistrer' })).toBeVisible();
	});

	it('should close a clean form on Escape without asking when it has a dismiss guard', async () => {
		renderWithProvider(<DismissGuardExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await body.findByRole('dialog', { name: 'Profile' });
		await userEvent.keyboard('{Escape}');

		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(body.queryByRole('alertdialog')).toBeNull();
	});

	it('should ask before closing a dirty form and keep it open with focus on the input when declining', async () => {
		renderWithProvider(<DismissGuardExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await body.findByRole('dialog', { name: 'Profile' });
		await userEvent.type(body.getByLabelText('Display name'), ' King');
		await userEvent.keyboard('{Escape}');
		await body.findByRole('alertdialog', { name: 'Discard your changes?' });

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('alertdialog'));
		await waitPastModalExitAnimation();

		expect(body.getByRole('dialog', { name: 'Profile' })).toBeInTheDocument();
		await expectFocusOn(body.getByLabelText('Display name'));
	});

	it('should close a dirty form when the discard is confirmed', async () => {
		renderWithProvider(<DismissGuardExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await body.findByRole('dialog', { name: 'Profile' });
		await userEvent.type(body.getByLabelText('Display name'), ' King');
		await userEvent.keyboard('{Escape}');
		await userEvent.click(await body.findByRole('button', { name: 'Discard' }));

		await waitForRemoval(() => body.queryByRole('dialog'));
		expect(body.queryByRole('dialog')).toBeNull();
	});

	it('should close the combobox list before the dialog when Escape is pressed', async () => {
		renderWithProvider(<ComboboxInModalExample />);
		const body = within(document.body);
		const trigger = screen.getByRole('button', { name: 'Open modal' });

		await userEvent.click(trigger);
		await body.findByRole('dialog', { name: 'Pick a fruit' });
		await expectFocusOn(body.getByRole('combobox', { name: 'Fruit' }));

		await userEvent.keyboard('{ArrowDown}');
		await body.findByRole('listbox');
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(body.queryByRole('listbox')).toBeNull());
		await waitPastModalExitAnimation();
		expect(
			body.getByRole('dialog', { name: 'Pick a fruit' })
		).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
		await expectFocusOn(trigger);
	});

	it('should close the menu before the dialog when Escape is pressed', async () => {
		renderWithProvider(<MenuInModalExample />);
		const body = within(document.body);
		const trigger = screen.getByRole('button', { name: 'Open modal' });

		await userEvent.click(trigger);
		await body.findByRole('dialog', { name: 'Item actions' });
		await expectFocusOn(body.getByRole('button', { name: 'Options' }));

		await userEvent.keyboard('{ArrowDown}');
		await waitForMenuReady(await body.findByRole('menu'));
		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('menu'));
		await waitPastModalExitAnimation();
		expect(
			body.getByRole('dialog', { name: 'Item actions' })
		).toBeInTheDocument();

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
		await expectFocusOn(trigger);
	});

	it('should close the topmost modal first when Escape is pressed on stacked modals', async () => {
		renderWithProvider(<StackedModalsExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await body.findByRole('dialog', { name: 'Manage item' });
		await userEvent.click(body.getByRole('button', { name: 'Delete…' }));
		await body.findByRole('alertdialog');

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('alertdialog'));
		await waitPastModalExitAnimation();
		expect(
			body.getByRole('dialog', { name: 'Manage item' })
		).toBeInTheDocument();
		await expectFocusOn(body.getByRole('button', { name: 'Delete…' }));

		await userEvent.keyboard('{Escape}');
		await waitForRemoval(() => body.queryByRole('dialog'));
	});

	it('should start focus on the checked radio and wrap Tab to the close button', async () => {
		renderWithProvider(<RadioOptionsExample />);
		const body = within(document.body);

		await userEvent.click(screen.getByRole('button', { name: 'Open modal' }));
		await body.findByRole('dialog', { name: 'Choose a size' });
		await expectFocusOn(body.getByRole('radio', { name: 'Medium' }));

		await userEvent.tab();

		expect(body.getByRole('button', { name: 'Close' })).toHaveFocus();
	});
});
