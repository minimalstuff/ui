import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { ModalShell } from '#components/modal/modal_shell';
import { SidePanel } from '#components/side_panel/side_panel';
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
