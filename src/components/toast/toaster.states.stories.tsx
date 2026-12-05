import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { expect, waitFor } from 'storybook/test';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { toast } from '#components/toast/toast';
import { Toaster, type ToasterPosition } from '#components/toast/toaster';
import { TOASTER_STATES } from '#components/toast/toaster.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const TOASTS_OPEN_TIMEOUT_MS = 10_000;
const PERSISTENT_DURATION = 0;
const TIMED_DURATION_MS = 600_000;
const PHONE_WIDTH_PX = 500;
const WIDE_WIDTH_PX = 700;
const CLOSING_POSITIONS: readonly ToasterPosition[] = [
	'top-left',
	'top-center',
	'top-right',
	'bottom-left',
	'bottom-center',
	'bottom-right',
];
const CLOSING_CONDITIONS = [
	{ viewportWidth: PHONE_WIDTH_PX, motion: 'no-preference' },
	{ viewportWidth: WIDE_WIDTH_PX, motion: 'no-preference' },
] as const;
const PAUSED_EXIT_STYLE = [
	'@keyframes ms-hold-closing-toast{from{outline-width:0}to{outline-width:0}}',
	'.ms-toaster-item-transition[data-state=closed]{transition:none !important;animation:ms-hold-closing-toast 600s linear infinite !important}',
].join('');
const OPEN_TOAST_SELECTOR = '[data-ms-toast-id][data-state="open"]';
const CLOSED_TOAST_SELECTOR = '[data-ms-toast-id][data-state="closed"]';

type ToasterStateProps = (typeof TOASTER_STATES.states)[number]['props'];

function ignoreAction(): void {}

function ShownToast({ state }: Readonly<{ state: ToasterStateProps }>) {
	useEffect(() => {
		const {
			tone,
			hasDescription = false,
			hasAction = false,
			isPersistent = false,
		} = state;
		toast[tone](`Toast ${tone}`, {
			description: hasDescription ? 'More about this toast.' : undefined,
			action: hasAction ? { label: 'Undo', onClick: ignoreAction } : undefined,
			duration: isPersistent ? PERSISTENT_DURATION : TIMED_DURATION_MS,
		});
	}, [state]);

	return <span className="text-xs">shows a toast</span>;
}

const meta = {
	title: 'Components/Toaster/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<>
			<StatesGallery
				manifest={TOASTER_STATES}
				render={(state) => <ShownToast state={state} />}
			/>
			<Toaster />
		</>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, TOASTER_STATES);
		await waitFor(
			() =>
				expect(
					document.querySelectorAll('[data-ms-toast-id][data-state="open"]')
				).toHaveLength(TOASTER_STATES.states.length),
			{ timeout: TOASTS_OPEN_TIMEOUT_MS }
		);
	},
};

function ClosingToast() {
	useEffect(() => {
		toast('Closing toast', { duration: PERSISTENT_DURATION });
	}, []);

	return <style>{PAUSED_EXIT_STYLE}</style>;
}

function createClosingStory(position: ToasterPosition): Story {
	return {
		tags: ['!dev', '!autodocs'],
		parameters: { styleCheck: { conditions: CLOSING_CONDITIONS } },
		render: () => (
			<>
				<ClosingToast />
				<Toaster position={position} />
			</>
		),
		play: async () => {
			await waitFor(
				() =>
					expect(document.querySelector(OPEN_TOAST_SELECTOR)).not.toBeNull(),
				{ timeout: TOASTS_OPEN_TIMEOUT_MS }
			);
			toast.dismiss();
			await waitFor(() =>
				expect(document.querySelector(CLOSED_TOAST_SELECTOR)).not.toBeNull()
			);
		},
	};
}

export const ClosingTopLeft = createClosingStory(CLOSING_POSITIONS[0]);
export const ClosingTopCenter = createClosingStory(CLOSING_POSITIONS[1]);
export const ClosingTopRight = createClosingStory(CLOSING_POSITIONS[2]);
export const ClosingBottomLeft = createClosingStory(CLOSING_POSITIONS[3]);
export const ClosingBottomCenter = createClosingStory(CLOSING_POSITIONS[4]);
export const ClosingBottomRight = createClosingStory(CLOSING_POSITIONS[5]);

function ignoreClose(): void {}

export const OverBottomSheet: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: { styleCheck: { conditions: [{}] } },
	render: () => (
		<>
			<BottomSheet isOpen onClose={ignoreClose} title="Sheet">
				<p>Content of the sheet.</p>
			</BottomSheet>
			<Toaster position="bottom-right" />
		</>
	),
	play: async () => {
		await waitFor(
			() =>
				expect(
					document.querySelector('[data-bottom-sheet][data-state="open"]')
				).not.toBeNull(),
			{ timeout: TOASTS_OPEN_TIMEOUT_MS }
		);
	},
};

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

export const OverPhoneSheetModal: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: {
		styleCheck: { conditions: [{ viewportWidth: PHONE_WIDTH_PX }] },
	},
	render: () => (
		<>
			<ModalProvider />
			<PhoneSheetModal />
			<Toaster position="bottom-right" />
		</>
	),
	play: async () => {
		await waitFor(
			() =>
				expect(
					document.querySelector('[data-phone-layout=sheet][data-state=open]')
				).not.toBeNull(),
			{ timeout: TOASTS_OPEN_TIMEOUT_MS }
		);
	},
};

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
		async () => {
			const shownToast = document.querySelector(OPEN_TOAST_SELECTOR);
			await expect(shownToast).not.toBeNull();
			const isInTopHalf =
				(shownToast?.getBoundingClientRect().top ?? 0) < window.innerHeight / 2;
			await expect(isInTopHalf).toBe(half === 'top');
		},
		{ timeout: TOASTS_OPEN_TIMEOUT_MS }
	);
}

export const OverCenteredBottomSheet: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: {
		styleCheck: { conditions: [{ viewportWidth: WIDE_WIDTH_PX }] },
	},
	globals: { viewport: { value: 'tablet', isRotated: false } },
	render: () => <CenteredSheetWithToast />,
	play: () => expectToastInViewportHalf('bottom'),
};

export const OverCenteredBottomSheetOnPhone: Story = {
	tags: ['!dev', '!autodocs'],
	parameters: {
		styleCheck: { conditions: [{ viewportWidth: PHONE_WIDTH_PX }] },
	},
	globals: { viewport: { value: 'mobile1', isRotated: false } },
	render: () => <CenteredSheetWithToast />,
	play: () => expectToastInViewportHalf('top'),
};
