import { render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Drawer } from '#components/drawer/drawer';
import { ModalShell } from '#components/modal/modal_shell';
import { SidePanel } from '#components/side_panel/side_panel';
import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { readStyle, withTokens } from '#storybook/play_tokens';
import { publishDeclaredConditions } from '#storybook/style_check/publish_declared_conditions.ts';
import {
	withoutReducedMotion,
	withViewport,
} from '#testing/browser_environment.ts';
import { waitForDialogOpen } from '#testing/play_helpers.ts';

const noop = () => undefined;
const PHONE_VIEWPORT = { width: 375, height: 700 };
const NARROW_VIEWPORT = { width: 320, height: 700 };
const DESKTOP_VIEWPORT = { width: 1024, height: 768 };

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

function findParts(role: string): DialogParts {
	const body = within(document.body);
	return {
		dialog: body.getByRole(role),
		header: body.getByRole('heading', { name: 'Heading' })
			.parentElement as HTMLElement,
		content: body.getByText('Body'),
		footer: body.getByRole('button', { name: 'Save' })
			.parentElement as HTMLElement,
	};
}

type AppliedHooks = {
	readonly backgroundColor: string;
	readonly borderColor: string;
	readonly borderWidths: string[];
	readonly headerPadding: readonly [string, string];
	readonly contentPadding: readonly [string, string];
	readonly contentColor: string;
	readonly footerPadding: readonly [string, string];
	readonly footerBorderColor: string;
};

type BorderSide = 'top' | 'left' | 'right' | 'all';

function readAppliedHooks(
	parts: Readonly<DialogParts>,
	borderSide: BorderSide
): AppliedHooks {
	const { dialog, header, content, footer } = parts;
	const sides =
		borderSide === 'all' ? ['top', 'right', 'bottom', 'left'] : [borderSide];
	return {
		backgroundColor: readStyle(dialog, 'background-color'),
		borderColor: readStyle(dialog, 'border-top-color'),
		borderWidths: sides.map((side) =>
			readStyle(dialog, `border-${side}-width`)
		),
		headerPadding: [
			readStyle(header, 'padding-left'),
			readStyle(header, 'padding-top'),
		],
		contentPadding: [
			readStyle(content, 'padding-left'),
			readStyle(content, 'padding-bottom'),
		],
		contentColor: readStyle(content, 'color'),
		footerPadding: [
			readStyle(footer, 'padding-left'),
			readStyle(footer, 'padding-top'),
		],
		footerBorderColor: readStyle(footer, 'border-top-color'),
	};
}

function getExpectedHooks(sideCount: number): AppliedHooks {
	return {
		backgroundColor: 'rgb(1, 2, 3)',
		borderColor: 'rgb(4, 5, 6)',
		borderWidths: Array.from({ length: sideCount }, () => '3px'),
		headerPadding: ['11px', '13px'],
		contentPadding: ['11px', '15px'],
		contentColor: 'rgb(7, 8, 9)',
		footerPadding: ['17px', '19px'],
		footerBorderColor: 'rgb(10, 11, 12)',
	};
}

const ALL_SIDES_COUNT = 4;
const ONE_SIDE_COUNT = 1;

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

async function findOpenDialog(): Promise<HTMLElement> {
	const dialog = await within(document.body).findByRole('dialog');
	await waitForDialogOpen(dialog);
	return dialog;
}

const STYLE_CHECK_VIEWPORT_WIDTH = 1300;

beforeEach(() => {
	publishDeclaredConditions({
		conditions: [{ viewportWidth: STYLE_CHECK_VIEWPORT_WIDTH }],
	});
});

describe('Dialog component hooks', () => {
	it('should read the dialog hooks on a modal', async () => {
		render(
			<ModalShell
				isEnded={false}
				onExitComplete={noop}
				onDismiss={noop}
				title="Heading"
				footer={FOOTER}
			>
				Body
			</ModalShell>
		);
		await findOpenDialog();

		await withTokens(DIALOG_HOOKS, () =>
			expect(readAppliedHooks(findParts('dialog'), 'all')).toEqual(
				getExpectedHooks(ALL_SIDES_COUNT)
			)
		);
	});

	it('should read the top padding hook on a modal without a title', async () => {
		render(
			<ModalShell
				isEnded={false}
				onExitComplete={noop}
				onDismiss={noop}
				aria-label="Untitled"
			>
				Body
			</ModalShell>
		);
		await findOpenDialog();
		const content = screen.getByText('Body');

		expect(readStyle(content, 'padding-top')).toBe('24px');
		await withTokens({ '--ms-dialog-padding-top': '13px' }, () =>
			expect(readStyle(content, 'padding-top')).toBe('13px')
		);
	});

	it('should keep only the top border of a modal sheet on phones', async () => {
		render(
			<ModalShell
				isEnded={false}
				onExitComplete={noop}
				onDismiss={noop}
				title="Heading"
				phoneLayout="sheet"
			>
				Body
			</ModalShell>
		);
		const dialog = await findOpenDialog();

		await withTokens({ '--ms-dialog-border-width': '3px' }, async () => {
			await withViewport(DESKTOP_VIEWPORT, async () => {
				expect(readStyle(dialog, 'border-bottom-width')).toBe('3px');
			});
			await withViewport(PHONE_VIEWPORT, async () => {
				expect(readStyle(dialog, 'border-top-width')).toBe('3px');
				expect(readStyle(dialog, 'border-bottom-width')).toBe('0px');
				expect(readStyle(dialog, 'border-left-width')).toBe('0px');
			});
		});
	});

	it('should read the dialog hooks on a drawer and drop its right border', async () => {
		render(
			<Drawer isOpen onClose={noop} title="Heading" footer={FOOTER}>
				Body
			</Drawer>
		);
		await findOpenDialog();

		await withTokens(DIALOG_HOOKS, () => {
			const parts = findParts('dialog');
			expect(readAppliedHooks(parts, 'left')).toEqual(
				getExpectedHooks(ONE_SIDE_COUNT)
			);
			expect(readStyle(parts.dialog, 'border-right-width')).toBe('0px');
		});
	});

	it('should read the dialog hooks on a bottom sheet and drop its bottom border', async () => {
		render(
			<BottomSheet isOpen onClose={noop} title="Heading" footer={FOOTER}>
				Body
			</BottomSheet>
		);
		await findOpenDialog();

		await withTokens(DIALOG_HOOKS, () => {
			const parts = findParts('dialog');
			expect(readAppliedHooks(parts, 'top')).toEqual(
				getExpectedHooks(ONE_SIDE_COUNT)
			);
			expect(readStyle(parts.dialog, 'border-bottom-width')).toBe('0px');
		});
	});

	it('should read the dialog hooks on a side panel and keep a one pixel border by default', async () => {
		render(
			<SidePanel isOpen onClose={noop} title="Heading" footer={FOOTER}>
				Body
			</SidePanel>
		);
		const parts = findParts('complementary');

		expect(readStyle(parts.dialog, 'border-left-width')).toBe('1px');
		await withTokens(DIALOG_HOOKS, () =>
			expect(readAppliedHooks(parts, 'left')).toEqual(
				getExpectedHooks(ONE_SIDE_COUNT)
			)
		);
	});

	it('should make the dialog hooks follow a semantic token set locally', async () => {
		const { unmount } = render(
			<Drawer
				isOpen
				onClose={noop}
				title="Heading"
				footer={FOOTER}
				panelClassName="[--ms-color-surface-overlay:rgb(9,8,7)] [--ms-color-ink-subtle:rgb(6,5,4)] [--ms-color-border-overlay:rgb(3,2,1)]"
			>
				Body
			</Drawer>
		);
		await findOpenDialog();
		const parts = findParts('dialog');

		expect(readStyle(parts.dialog, 'background-color')).toBe('rgb(9, 8, 7)');
		expect(readStyle(parts.content, 'color')).toBe('rgb(6, 5, 4)');
		expect(readStyle(parts.footer, 'border-top-color')).toBe('rgb(3, 2, 1)');
		expect(readStyle(parts.dialog, 'border-left-color')).toBe('rgb(3, 2, 1)');
		unmount();
	});

	it('should make the side panel border fall back to its own semantic token', () => {
		const { unmount } = render(
			<SidePanel
				isOpen
				onClose={noop}
				title="Heading"
				panelClassName="[--ms-color-border:rgb(3,2,1)]"
			>
				Body
			</SidePanel>
		);

		expect(
			readStyle(screen.getByRole('complementary'), 'border-left-color')
		).toBe('rgb(3, 2, 1)');
		unmount();
	});

	it('should read the modal width and height hooks', async () => {
		render(<SizedModal size="md" />);
		const dialog = await findOpenDialog();

		await withViewport(DESKTOP_VIEWPORT, () =>
			withTokens(
				{
					'--ms-modal-width': '300px',
					'--ms-modal-max-width-md': '333px',
					'--ms-modal-max-height': '222px',
				},
				() => {
					expect(readStyle(dialog, 'width')).toBe('300px');
					expect(readStyle(dialog, 'max-width')).toBe('min(333px, 100%)');
					expect(readStyle(dialog, 'max-height')).toBe('222px');
				}
			)
		);
	});

	it('should read one modal max width hook per size', async () => {
		render(<SizedModal size="sm" />);
		const dialog = await findOpenDialog();

		await withViewport(DESKTOP_VIEWPORT, async () => {
			await withTokens({ '--ms-modal-max-width-md': '333px' }, () =>
				expect(readStyle(dialog, 'max-width')).toBe('min(448px, 100%)')
			);
			await withTokens({ '--ms-modal-max-width-sm': '333px' }, () =>
				expect(readStyle(dialog, 'max-width')).toBe('min(333px, 100%)')
			);
		});
	});

	it('should size a modal to its content when its width is fit-content', async () => {
		render(
			<SizedModal size="xl" panelClassName="[--ms-modal-width:fit-content]" />
		);
		const dialog = await findOpenDialog();

		await withViewport(DESKTOP_VIEWPORT, async () => {
			expect(dialog.getBoundingClientRect().width).toBeLessThan(
				DESKTOP_VIEWPORT.width / 2
			);
		});
	});

	it('should make the modal max width follow a container token set locally', async () => {
		render(<SizedModal size="sm" panelClassName="[--ms-container-md:111px]" />);
		const dialog = await findOpenDialog();

		expect(readStyle(dialog, 'max-width')).toBe('min(111px, 100%)');
	});

	it('should fill the viewport with a full modal on desktop and on phones', async () => {
		render(<SizedModal size="full" phoneLayout="sheet" />);
		const dialog = await findOpenDialog();

		await withTokens(
			{ '--ms-modal-width': '300px', '--ms-modal-max-width-xl': '300px' },
			async () => {
				for (const viewport of [DESKTOP_VIEWPORT, PHONE_VIEWPORT]) {
					await withViewport(viewport, () =>
						waitFor(() => {
							const rect = dialog.getBoundingClientRect();
							expect(rect.width).toBe(document.documentElement.clientWidth);
							expect(rect.height).toBe(window.innerHeight);
						})
					);
				}
			}
		);
	});

	it('should keep the exit animation of an unstyled modal', async () => {
		await withoutReducedMotion(async () => {
			render(<EndedUnstyledModal />);
			const dialog = within(document.body).getByRole('dialog', {
				hidden: true,
			});

			expect(readStyle(dialog, 'opacity')).toBe('0');
			expect(readStyle(dialog, 'scale')).not.toBe('none');
		});
	});

	it('should keep the reduced motion handling of an unstyled modal', () => {
		render(<EndedUnstyledModal />);
		const dialog = within(document.body).getByRole('dialog', { hidden: true });

		expect(['none', '1']).toContain(readStyle(dialog, 'scale'));
		expect(['none', '0px']).toContain(
			readStyle(dialog, 'translate').split(' ').at(-1) ?? 'none'
		);
	});

	it('should keep the width of a modal sheet on desktop and fill the phone width whatever the width hook is', async () => {
		render(<SizedModal phoneLayout="sheet" />);
		const dialog = await findOpenDialog();

		await withViewport(DESKTOP_VIEWPORT, async () => {
			expect(readStyle(dialog, 'width')).toBe('512px');
		});
		await withViewport(PHONE_VIEWPORT, async () => {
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
		});
	});

	it('should give a full modal square corners and move the toasts to the top', async () => {
		render(
			<>
				<SizedModal size="full" />
				<Toaster />
			</>
		);
		const dialog = await findOpenDialog();

		expect(readStyle(dialog, 'border-top-left-radius')).toBe('0px');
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
	});

	it('should never overflow a narrow viewport whatever the modal width hook is', async () => {
		render(<SizedModal size="xl" />);
		const dialog = await findOpenDialog();

		await withViewport(NARROW_VIEWPORT, () =>
			withTokens({ '--ms-modal-width': '600px' }, async () => {
				await waitFor(() =>
					expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(
						NARROW_VIEWPORT.width
					)
				);
				const root = document.documentElement;
				expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
			})
		);
	});
});
