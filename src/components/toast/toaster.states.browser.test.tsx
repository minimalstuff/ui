import { render, waitFor } from '@testing-library/react';
import { useEffect } from 'react';
import { describe, expect, it } from 'vitest';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { ToasterStateDemo } from '#components/toast/examples/toaster_demo.example';
import { toast } from '#components/toast/toast';
import { Toaster, type ToasterPosition } from '#components/toast/toaster';
import { TOASTER_STATES } from '#components/toast/toaster.states';
import { withViewport } from '#testing/browser_environment.ts';
import { readRenderedStateNames } from '#testing/read_rendered_states.ts';
import { HoldExitStyle } from '#testing/states/hold_exit_style.tsx';
import { StatesGallery } from '#testing/states/states_gallery.tsx';
import { publishDeclaredConditions } from '#testing/style_check/publish_declared_conditions.ts';

const TOASTS_OPEN_TIMEOUT_MS = 10_000;
const PERSISTENT_DURATION = 0;
const PHONE_VIEWPORT = { width: 320, height: 568 };
const TABLET_VIEWPORT = { width: 768, height: 1024 };
const CLOSING_POSITIONS = [
	'top-left',
	'top-center',
	'top-right',
	'bottom-left',
	'bottom-center',
	'bottom-right',
] as const satisfies readonly ToasterPosition[];
const OPEN_TOAST_SELECTOR = '[data-ms-toast-id][data-state="open"]';
const CLOSED_TOAST_SELECTOR = '[data-ms-toast-id][data-state="closed"]';
const HELD_TOAST_SELECTOR = '.ms-toaster-item-transition[data-state=closed]';

function ignoreClose(): void {}

function ClosingToast() {
	useEffect(() => {
		toast('Closing toast', { duration: PERSISTENT_DURATION });
	}, []);

	return null;
}

function PhoneSheetModal() {
	useEffect(() => {
		void Modal.call({
			title: 'Phone sheet',
			phoneLayout: 'sheet',
			children: <p>Content of the modal.</p>,
		});
	}, []);

	return null;
}

function CenteredSheetWithToast() {
	useEffect(() => {
		toast('Saved', { duration: PERSISTENT_DURATION });
	}, []);

	return (
		<>
			<BottomSheet
				isOpen
				onClose={ignoreClose}
				title="Sheet"
				wideLayout="center"
			>
				<p>Content of the sheet.</p>
			</BottomSheet>
			<Toaster position="bottom-right" />
		</>
	);
}

async function expectToastInViewportHalf(
	half: 'top' | 'bottom'
): Promise<void> {
	await waitFor(
		() => {
			const shownToast = document.querySelector(OPEN_TOAST_SELECTOR);
			expect(shownToast).not.toBeNull();
			const isInTopHalf =
				(shownToast?.getBoundingClientRect().top ?? 0) < window.innerHeight / 2;
			expect(isInTopHalf).toBe(half === 'top');
		},
		{ timeout: TOASTS_OPEN_TIMEOUT_MS }
	);
}

describe('Toaster states', () => {
	it('should show one open toast for every state of the manifest', async () => {
		const { container } = render(
			<StatesGallery
				manifest={TOASTER_STATES}
				render={(state) => <ToasterStateDemo {...state} />}
			/>
		);

		expect(readRenderedStateNames(container)).toEqual(
			TOASTER_STATES.states.map(({ name }) => name)
		);
		await waitFor(
			() =>
				expect(document.querySelectorAll(OPEN_TOAST_SELECTOR)).toHaveLength(
					TOASTER_STATES.states.length
				),
			{ timeout: TOASTS_OPEN_TIMEOUT_MS }
		);
	});

	it.each(CLOSING_POSITIONS)(
		'should keep a closing toast on screen at %s while its exit is held',
		async (position) => {
			publishDeclaredConditions({
				conditions: [
					{ viewportWidth: 500, motion: 'no-preference' },
					{ viewportWidth: 700, motion: 'no-preference' },
				],
			});
			render(
				<>
					<HoldExitStyle selector={HELD_TOAST_SELECTOR} />
					<ClosingToast />
					<Toaster position={position} />
				</>
			);
			await waitFor(
				() =>
					expect(document.querySelector(OPEN_TOAST_SELECTOR)).not.toBeNull(),
				{ timeout: TOASTS_OPEN_TIMEOUT_MS }
			);

			toast.dismiss();

			await waitFor(() =>
				expect(document.querySelector(CLOSED_TOAST_SELECTOR)).not.toBeNull()
			);
		}
	);

	it('should show the toaster over an open bottom sheet', async () => {
		publishDeclaredConditions({ conditions: [{}] });
		render(
			<>
				<BottomSheet isOpen onClose={ignoreClose} title="Sheet">
					<p>Content of the sheet.</p>
				</BottomSheet>
				<Toaster position="bottom-right" />
			</>
		);

		await waitFor(
			() =>
				expect(
					document.querySelector('[data-bottom-sheet][data-state="open"]')
				).not.toBeNull(),
			{ timeout: TOASTS_OPEN_TIMEOUT_MS }
		);
	});

	it('should show the toaster over a modal laid out as a phone sheet', async () => {
		publishDeclaredConditions({ conditions: [{ viewportWidth: 500 }] });
		render(
			<>
				<ModalProvider />
				<PhoneSheetModal />
				<Toaster position="bottom-right" />
			</>
		);

		await withViewport(PHONE_VIEWPORT, async () => {
			await waitFor(
				() =>
					expect(
						document.querySelector('[data-phone-layout=sheet][data-state=open]')
					).not.toBeNull(),
				{ timeout: TOASTS_OPEN_TIMEOUT_MS }
			);
		});
	});

	it('should keep a toast at the bottom over a centered bottom sheet on a tablet', async () => {
		publishDeclaredConditions({ conditions: [{ viewportWidth: 700 }] });
		render(<CenteredSheetWithToast />);

		await withViewport(TABLET_VIEWPORT, () =>
			expectToastInViewportHalf('bottom')
		);
		expect(document.querySelector(OPEN_TOAST_SELECTOR)).not.toBeNull();
	});

	it('should move a toast to the top over a centered bottom sheet that is a sheet on a phone', async () => {
		publishDeclaredConditions({ conditions: [{ viewportWidth: 500 }] });
		render(<CenteredSheetWithToast />);

		await withViewport(PHONE_VIEWPORT, () => expectToastInViewportHalf('top'));
		expect(document.querySelector(OPEN_TOAST_SELECTOR)).not.toBeNull();
	});
});
