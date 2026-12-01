import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { ModalShell } from '#components/modal/modal_shell';
import { SidePanel } from '#components/side_panel/side_panel';
import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { setViewport } from '#storybook/browser_page';
import { getPortalScope, waitForDialogOpen } from '#storybook/play_helpers';
import { readStyle, withTokens } from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Component hooks/Dialogs',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => undefined;
const ARBITRARY_TEST_COLOURS = { a11y: { test: 'off' } } as const;
const PHONE_WIDTH = 375;
const NARROW_WIDTH = 320;
const PHONE_HEIGHT = 700;
const DESKTOP_WIDTH = 1024;
const DESKTOP_HEIGHT = 768;

const DIALOG_HOOKS = {
	'--ms-dialog-bg': 'rgb(1, 2, 3)',
	'--ms-dialog-border-width': '3px',
	'--ms-dialog-border-color': 'rgb(4, 5, 6)',
	'--ms-dialog-padding-x': '11px',
	'--ms-dialog-padding-top': '13px',
	'--ms-dialog-padding-bottom': '15px',
	'--ms-dialog-content-color': 'rgb(7, 8, 9)',
	'--ms-dialog-footer-padding-x': '17px',
	'--ms-dialog-footer-padding-y': '19px',
	'--ms-dialog-footer-border-color': 'rgb(10, 11, 12)',
};

const FOOTER = <Button>Save</Button>;

type DialogParts = {
	dialog: HTMLElement;
	header: HTMLElement;
	content: HTMLElement;
	footer: HTMLElement;
};

function findParts(canvasElement: HTMLElement, role: string): DialogParts {
	const body = getPortalScope(canvasElement);
	const dialog = body.getByRole(role);
	return {
		dialog,
		header: body.getByRole('heading', { name: 'Heading' })
			.parentElement as HTMLElement,
		content: body.getByText('Body'),
		footer: body.getByRole('button', { name: 'Save' })
			.parentElement as HTMLElement,
	};
}

async function expectHooksApplied(
	parts: Readonly<DialogParts>,
	borderSide: 'top' | 'left' | 'right' | 'all'
): Promise<void> {
	const { dialog, header, content, footer } = parts;
	await expect(readStyle(dialog, 'background-color')).toBe('rgb(1, 2, 3)');
	await expect(readStyle(dialog, 'border-top-color')).toBe('rgb(4, 5, 6)');
	const sides =
		borderSide === 'all' ? ['top', 'right', 'bottom', 'left'] : [borderSide];
	await Promise.all(
		sides.map((side) =>
			expect(readStyle(dialog, `border-${side}-width`)).toBe('3px')
		)
	);
	await expect(readStyle(header, 'padding-left')).toBe('11px');
	await expect(readStyle(header, 'padding-top')).toBe('13px');
	await expect(readStyle(content, 'padding-left')).toBe('11px');
	await expect(readStyle(content, 'padding-bottom')).toBe('15px');
	await expect(readStyle(content, 'color')).toBe('rgb(7, 8, 9)');
	await expect(readStyle(footer, 'padding-left')).toBe('17px');
	await expect(readStyle(footer, 'padding-top')).toBe('19px');
	await expect(readStyle(footer, 'border-top-color')).toBe('rgb(10, 11, 12)');
}

export const ModalHooks: Story = {
	render: () => (
		<ModalShell
			isEnded={false}
			onExitComplete={noop}
			onDismiss={noop}
			title="Heading"
			footer={FOOTER}
		>
			Body
		</ModalShell>
	),
	play: async ({ canvasElement }) => {
		await withTokens(DIALOG_HOOKS, async () => {
			const parts = findParts(canvasElement, 'dialog');
			await waitForDialogOpen(parts.dialog);
			await expectHooksApplied(parts, 'all');
		});
	},
};

export const ModalWithoutTitleReadsTheTopPaddingHook: Story = {
	render: () => (
		<ModalShell
			isEnded={false}
			onExitComplete={noop}
			onDismiss={noop}
			aria-label="Untitled"
		>
			Body
		</ModalShell>
	),
	play: async ({ canvasElement }) => {
		const body = getPortalScope(canvasElement);
		const content = body.getByText('Body');
		await waitForDialogOpen(body.getByRole('dialog'));
		await expect(readStyle(content, 'padding-top')).toBe('24px');
		await withTokens({ '--ms-dialog-padding-top': '13px' }, () =>
			expect(readStyle(content, 'padding-top')).toBe('13px')
		);
	},
};

export const ModalSheetKeepsOnlyTheTopBorderOnPhones: Story = {
	render: () => (
		<ModalShell
			isEnded={false}
			onExitComplete={noop}
			onDismiss={noop}
			title="Heading"
			phoneLayout="sheet"
		>
			Body
		</ModalShell>
	),
	play: async ({ canvasElement }) => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		try {
			await withTokens({ '--ms-dialog-border-width': '3px' }, async () => {
				await setViewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);
				await expect(readStyle(dialog, 'border-bottom-width')).toBe('3px');
				await setViewport(PHONE_WIDTH, PHONE_HEIGHT);
				await expect(readStyle(dialog, 'border-top-width')).toBe('3px');
				await expect(readStyle(dialog, 'border-bottom-width')).toBe('0px');
				await expect(readStyle(dialog, 'border-left-width')).toBe('0px');
			});
		} finally {
			await setViewport(previousWidth, previousHeight);
		}
	},
};

export const DrawerHooks: Story = {
	render: () => (
		<Drawer isOpen onClose={noop} title="Heading" footer={FOOTER}>
			Body
		</Drawer>
	),
	play: async ({ canvasElement }) => {
		await withTokens(DIALOG_HOOKS, async () => {
			const parts = findParts(canvasElement, 'dialog');
			await waitForDialogOpen(parts.dialog);
			await expectHooksApplied(parts, 'left');
			await expect(readStyle(parts.dialog, 'border-right-width')).toBe('0px');
		});
	},
};

export const BottomSheetHooks: Story = {
	render: () => (
		<BottomSheet isOpen onClose={noop} title="Heading" footer={FOOTER}>
			Body
		</BottomSheet>
	),
	play: async ({ canvasElement }) => {
		await withTokens(DIALOG_HOOKS, async () => {
			const parts = findParts(canvasElement, 'dialog');
			await waitForDialogOpen(parts.dialog);
			await expectHooksApplied(parts, 'top');
			await expect(readStyle(parts.dialog, 'border-bottom-width')).toBe('0px');
		});
	},
};

export const SidePanelHooks: Story = {
	render: () => (
		<SidePanel isOpen onClose={noop} title="Heading" footer={FOOTER}>
			Body
		</SidePanel>
	),
	play: async ({ canvasElement }) => {
		const parts = findParts(canvasElement, 'complementary');
		await expect(readStyle(parts.dialog, 'border-left-width')).toBe('1px');
		await withTokens(DIALOG_HOOKS, () => expectHooksApplied(parts, 'left'));
	},
};

export const DialogHooksFollowALocalSemanticToken: Story = {
	parameters: ARBITRARY_TEST_COLOURS,
	render: () => (
		<Drawer
			isOpen
			onClose={noop}
			title="Heading"
			footer={FOOTER}
			panelClassName="[--ms-color-surface-overlay:rgb(9,8,7)] [--ms-color-ink-subtle:rgb(6,5,4)] [--ms-color-border-overlay:rgb(3,2,1)]"
		>
			Body
		</Drawer>
	),
	play: async ({ canvasElement }) => {
		const parts = findParts(canvasElement, 'dialog');
		await waitForDialogOpen(parts.dialog);
		await expect(readStyle(parts.dialog, 'background-color')).toBe(
			'rgb(9, 8, 7)'
		);
		await expect(readStyle(parts.content, 'color')).toBe('rgb(6, 5, 4)');
		await expect(readStyle(parts.footer, 'border-top-color')).toBe(
			'rgb(3, 2, 1)'
		);
		await expect(readStyle(parts.dialog, 'border-left-color')).toBe(
			'rgb(3, 2, 1)'
		);
	},
};

export const SidePanelFallsBackToItsOwnBorder: Story = {
	parameters: ARBITRARY_TEST_COLOURS,
	render: () => (
		<SidePanel
			isOpen
			onClose={noop}
			title="Heading"
			panelClassName="[--ms-color-border:rgb(3,2,1)]"
		>
			Body
		</SidePanel>
	),
	play: async ({ canvasElement }) => {
		const panel = within(canvasElement).getByRole('complementary');
		await expect(readStyle(panel, 'border-left-color')).toBe('rgb(3, 2, 1)');
	},
};

function SizedModal({
	size,
	panelClassName,
	phoneLayout,
}: Readonly<{
	size?: React.ComponentProps<typeof ModalShell>['size'];
	panelClassName?: string;
	phoneLayout?: 'sheet';
}>) {
	return (
		<ModalShell
			isEnded={false}
			onExitComplete={noop}
			onDismiss={noop}
			title="Heading"
			size={size}
			panelClassName={panelClassName}
			phoneLayout={phoneLayout}
		>
			Body
		</ModalShell>
	);
}

export const ModalWidthAndHeightHooks: Story = {
	render: () => <SizedModal size="md" />,
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		await setViewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);
		await withTokens(
			{
				'--ms-modal-width': '300px',
				'--ms-modal-max-width-md': '333px',
				'--ms-modal-max-height': '222px',
			},
			async () => {
				await expect(readStyle(dialog, 'width')).toBe('300px');
				await expect(readStyle(dialog, 'max-width')).toBe('min(333px, 100%)');
				await expect(readStyle(dialog, 'max-height')).toBe('222px');
			}
		);
	},
};

export const ModalMaxWidthHooksAreOnePerSize: Story = {
	render: () => <SizedModal size="sm" />,
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		await setViewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);
		await withTokens({ '--ms-modal-max-width-md': '333px' }, async () => {
			await expect(readStyle(dialog, 'max-width')).toBe('min(448px, 100%)');
		});
		await withTokens({ '--ms-modal-max-width-sm': '333px' }, async () => {
			await expect(readStyle(dialog, 'max-width')).toBe('min(333px, 100%)');
		});
	},
};

export const ModalFitContentWidth: Story = {
	render: () => (
		<SizedModal size="xl" panelClassName="[--ms-modal-width:fit-content]" />
	),
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		await setViewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);
		await expect(dialog.getBoundingClientRect().width).toBeLessThan(
			DESKTOP_WIDTH / 2
		);
	},
};

export const ModalMaxWidthFollowsALocalContainerToken: Story = {
	render: () => (
		<SizedModal size="sm" panelClassName="[--ms-container-md:111px]" />
	),
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		await expect(readStyle(dialog, 'max-width')).toBe('min(111px, 100%)');
	},
};

async function expectFillsViewport(
	dialog: HTMLElement,
	width: number,
	height: number
): Promise<void> {
	await setViewport(width, height);
	await waitFor(async () => {
		const rect = dialog.getBoundingClientRect();
		await expect(rect.width).toBe(document.documentElement.clientWidth);
		await expect(rect.height).toBe(window.innerHeight);
	});
}

export const ModalFullFillsTheViewport: Story = {
	render: () => <SizedModal size="full" phoneLayout="sheet" />,
	play: async ({ canvasElement }) => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		try {
			await withTokens(
				{ '--ms-modal-width': '300px', '--ms-modal-max-width-xl': '300px' },
				async () => {
					await expectFillsViewport(dialog, DESKTOP_WIDTH, DESKTOP_HEIGHT);
					await expectFillsViewport(dialog, PHONE_WIDTH, PHONE_HEIGHT);
				}
			);
		} finally {
			await setViewport(previousWidth, previousHeight);
		}
	},
};

function EndedUnstyledModal() {
	return (
		<ModalShell
			isEnded
			onExitComplete={noop}
			onDismiss={noop}
			title="Heading"
			unstyled
		>
			Body
		</ModalShell>
	);
}

export const UnstyledModalKeepsItsExitAnimation: Story = {
	globals: { motion: 'full' },
	render: () => <EndedUnstyledModal />,
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog', {
			hidden: true,
		});
		await expect(readStyle(dialog, 'opacity')).toBe('0');
		await expect(readStyle(dialog, 'scale')).not.toBe('none');
	},
};

export const UnstyledModalKeepsItsReducedMotionHandling: Story = {
	globals: { motion: 'reduced' },
	render: () => <EndedUnstyledModal />,
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog', {
			hidden: true,
		});
		await expect(['none', '1']).toContain(readStyle(dialog, 'scale'));
		await expect(['none', '0px']).toContain(
			readStyle(dialog, 'translate').split(' ').at(-1) ?? 'none'
		);
	},
};

export const ModalSheetKeepsItsWidth: Story = {
	render: () => <SizedModal phoneLayout="sheet" />,
	play: async ({ canvasElement }) => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		try {
			await setViewport(DESKTOP_WIDTH, DESKTOP_HEIGHT);
			await expect(readStyle(dialog, 'width')).toBe('512px');
			await setViewport(PHONE_WIDTH, PHONE_HEIGHT);
			await waitFor(() =>
				expect(dialog.getBoundingClientRect().width).toBe(
					document.documentElement.clientWidth
				)
			);
			await withTokens({ '--ms-modal-width': '300px' }, () =>
				expect(dialog.getBoundingClientRect().width).toBe(
					document.documentElement.clientWidth
				)
			);
		} finally {
			await setViewport(previousWidth, previousHeight);
		}
	},
};

function FullModalWithToaster() {
	return (
		<>
			<SizedModal size="full" />
			<Toaster />
		</>
	);
}

export const ModalFullHasSquareCornersAndMovesTheToasts: Story = {
	render: () => <FullModalWithToaster />,
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		await expect(readStyle(dialog, 'border-top-left-radius')).toBe('0px');
		toast('Saved');
		const item = await waitFor(() => {
			const found = document.querySelector<HTMLElement>('[data-ms-toast-id]');
			if (!found) throw new Error('the toast is not shown yet');
			return found;
		});
		await waitFor(() =>
			expect(item.getBoundingClientRect().top).toBeLessThan(
				window.innerHeight / 2
			)
		);
	},
};

export const ModalWidthHookNeverOverflowsANarrowViewport: Story = {
	render: () => <SizedModal size="xl" />,
	play: async ({ canvasElement }) => {
		const previousWidth = window.innerWidth;
		const previousHeight = window.innerHeight;
		const dialog = getPortalScope(canvasElement).getByRole('dialog');
		await waitForDialogOpen(dialog);
		try {
			await setViewport(NARROW_WIDTH, PHONE_HEIGHT);
			await withTokens({ '--ms-modal-width': '600px' }, async () => {
				await waitFor(() =>
					expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(
						NARROW_WIDTH
					)
				);
				const root = document.documentElement;
				await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
			});
		} finally {
			await setViewport(previousWidth, previousHeight);
		}
	},
};
