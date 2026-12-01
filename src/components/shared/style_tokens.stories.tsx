import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { commands } from 'vitest/browser';

import { Alert } from '#components/alert/alert';
import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Checkbox } from '#components/checkbox/checkbox';
import { Drawer } from '#components/drawer/drawer';
import { Input } from '#components/input/input';
import { Menu } from '#components/menu/menu';
import { MenuItem } from '#components/menu_item/menu_item';
import { ModalShell } from '#components/modal/modal_shell';
import { Popover } from '#components/popover/popover';
import { Select } from '#components/select/select';
import { SidePanel } from '#components/side_panel/side_panel';
import { SplitButton } from '#components/split_button/split_button';
import { Switch } from '#components/switch/switch';
import { Tabs } from '#components/tabs/tabs';
import { Tooltip } from '#components/tooltip/tooltip';
import {
	getPortalScope,
	waitForDialogOpen,
	waitForRemoval,
} from '#storybook/play_helpers';
import {
	getNextSibling,
	getPreviousSibling,
	queryRequired,
	readStyle,
	withMotionEnabled,
	withTokens,
} from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Style tokens drive the components',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => undefined;

export const BorderWidths: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-3">
			<Input label="Field" />
			<Checkbox label="Box" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await withTokens(
			{ '--ms-border-width': '3px', '--ms-border-width-thick': '4px' },
			async () => {
				const field = canvas.getByRole('textbox');
				const box = getNextSibling(canvas.getByRole('checkbox'));
				await expect(readStyle(field, 'border-top-width')).toBe('3px');
				await expect(readStyle(box, 'border-top-width')).toBe('4px');
			}
		);
	},
};

export const FocusWidths: Story = {
	render: () => <Button>Focus</Button>,
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button');
		await withTokens(
			{ '--ms-focus-width': '5px', '--ms-focus-offset-width': '6px' },
			async () => {
				await commands.forceStoryPseudoState('focus-visible');
				try {
					await expect(readStyle(button, 'outline-width')).toBe('5px');
					await expect(readStyle(button, 'outline-offset')).toBe('6px');
				} finally {
					await commands.clearStoryPseudoStates();
				}
			}
		);
	},
};

export const RaisedShadow: Story = {
	render: () => <Switch label="Raised" />,
	play: async ({ canvasElement }) => {
		const thumb = queryRequired(canvasElement, '.ms-shadow-raised');
		await withTokens({ '--ms-shadow-raised': '0 0 0 7px rgb(1, 2, 3)' }, () =>
			expect(readStyle(thumb, 'box-shadow')).toContain('7px')
		);
	},
};

export const FloatingShadowAndBlur: Story = {
	render: () => (
		<Popover
			trigger={<Button>Open</Button>}
			aria-label="Panel"
			isOpen
			onOpenChange={noop}
		>
			Content
		</Popover>
	),
	play: async ({ canvasElement }) => {
		await withTokens(
			{
				'--ms-shadow-floating': '0 0 0 8px rgb(1, 2, 3)',
				'--ms-floating-backdrop-filter': 'blur(3px)',
			},
			async () => {
				const panel = getPortalScope(canvasElement).getByRole('dialog');
				await expect(readStyle(panel, 'box-shadow')).toContain('8px');
				await expect(readStyle(panel, 'backdrop-filter')).toBe('blur(3px)');
			}
		);
	},
};

export const DialogShadowBlurAndHeading: Story = {
	render: () => (
		<BottomSheet isOpen onClose={noop} title="Heading">
			Body
		</BottomSheet>
	),
	play: async ({ canvasElement }) => {
		await withTokens(
			{
				'--ms-shadow-dialog': '0 0 0 9px rgb(1, 2, 3)',
				'--ms-backdrop-filter': 'blur(4px)',
				'--ms-font-family': 'Courier New',
				'--ms-heading-font-weight': '800',
				'--ms-heading-font-size': '33px',
				'--ms-heading-line-height': '44px',
				'--ms-heading-letter-spacing': '3px',
			},
			async () => {
				const body = getPortalScope(canvasElement);
				const dialog = body.getByRole('dialog');
				const heading = body.getByRole('heading', { name: 'Heading' });
				await waitForDialogOpen(dialog);
				await expect(readStyle(dialog, 'box-shadow')).toContain('9px');
				await expect(
					readStyle(getPreviousSibling(dialog), 'backdrop-filter')
				).toBe('blur(4px)');
				await expect(readStyle(heading, 'font-family')).toContain(
					'Courier New'
				);
				await expect(readStyle(heading, 'font-weight')).toBe('800');
				await expect(readStyle(heading, 'font-size')).toBe('33px');
				await expect(readStyle(heading, 'line-height')).toBe('44px');
				await expect(readStyle(heading, 'letter-spacing')).toBe('3px');
			}
		);
	},
};

export const TypographyAndDensity: Story = {
	render: () => <Button>Scaled</Button>,
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button');
		await withTokens(
			{ '--ms-font-size-sm': '30px', '--ms-spacing': '0.5rem' },
			async () => {
				await expect(readStyle(button, 'font-size')).toBe('30px');
				await expect(readStyle(button, 'padding-left')).toBe('32px');
			}
		);
	},
};

export const DisabledOpacity: Story = {
	render: () => <Button disabled>Disabled</Button>,
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button');
		await withTokens({ '--ms-disabled-opacity': '.3' }, () =>
			expect(readStyle(button, 'opacity')).toBe('0.3')
		);
	},
};

export const DividerOpacity: Story = {
	render: () => (
		<SplitButton menu={null} menuLabel="More">
			Save
		</SplitButton>
	),
	play: async ({ canvasElement }) => {
		const trigger = within(canvasElement).getByRole('button', { name: 'More' });
		const before = readStyle(trigger, 'border-left-color');
		await withTokens({ '--ms-divider-opacity': '0%' }, () =>
			expect(readStyle(trigger, 'border-left-color')).not.toBe(before)
		);
	},
};

const COURIER = 'Courier New';

export const FontFamily: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-3">
			<Button>Plain</Button>
			<Input label="Field" />
			<Select label="Choice" options={[{ value: 'a', label: 'Option A' }]} />
			<Menu trigger={<Button>Menu</Button>}>
				<MenuItem onClick={noop}>Item</MenuItem>
			</Menu>
			<Tooltip content="Hint">
				<Button>Tip</Button>
			</Tooltip>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);
		await withTokens({ '--ms-font-family': COURIER }, async () => {
			await expect(
				readStyle(canvas.getByRole('button', { name: 'Plain' }), 'font-family')
			).toContain(COURIER);
			await expect(
				readStyle(canvas.getByRole('textbox'), 'font-family')
			).toContain(COURIER);
			await expect(
				readStyle(canvas.getByRole('combobox'), 'font-family')
			).toContain(COURIER);
			await userEvent.click(canvas.getByRole('button', { name: 'Menu' }));
			await expect(
				readStyle(await body.findByRole('menu'), 'font-family')
			).toContain(COURIER);
			await userEvent.keyboard('{Escape}');
			canvas.getByRole('button', { name: 'Tip' }).focus();
			await expect(
				readStyle(await body.findByRole('tooltip'), 'font-family')
			).toContain(COURIER);
		});
	},
};

export const PressScale: Story = {
	globals: { motion: 'full' },
	render: () => <Button>Press</Button>,
	play: async ({ canvasElement }) => {
		const button = within(canvasElement).getByRole('button');
		await withTokens({ '--ms-press-scale': '.8' }, async () => {
			await commands.forceStoryPseudoState('active');
			try {
				await waitFor(() => expect(readStyle(button, 'scale')).toBe('0.8'));
			} finally {
				await commands.clearStoryPseudoStates();
			}
		});
	},
};

const REPLACEMENT_ICON =
	"url(\"data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='24' height='24'/%3E%3C/svg%3E\")";
const LONG_EXIT_MS = 1200;
const HALF_OF_LONG_EXIT_MS = 500;

export const MotionDurations: Story = {
	globals: { motion: 'full' },
	render: () => (
		<div className="flex flex-col items-start gap-3">
			<Button>Press</Button>
			<Menu trigger={<Button>Menu</Button>}>
				<MenuItem onClick={noop}>Item</MenuItem>
			</Menu>
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);
		const button = canvas.getByRole('button', { name: 'Press' });
		await withTokens(
			{
				'--ms-duration-fast': '.31s',
				'--ms-duration-normal': '.42s',
				'--ms-duration-instant': '.13s',
			},
			async () => {
				await withMotionEnabled(async () => {
					await expect(readStyle(button, 'transition-duration')).toBe('0.42s');
					await commands.forceStoryPseudoState('active');
					try {
						await waitFor(() =>
							expect(readStyle(button, 'transition-duration')).toBe('0.13s')
						);
					} finally {
						await commands.clearStoryPseudoStates();
					}
					await userEvent.click(canvas.getByRole('button', { name: 'Menu' }));
					await expect(
						readStyle(await body.findByRole('menu'), 'transition-duration')
					).toBe('0.31s');
				});
			}
		);
	},
};

export const EnterScaleAndOffset: Story = {
	globals: { motion: 'full' },
	render: () => (
		<ModalShell isEnded onExitComplete={noop} onDismiss={noop} title="Closed">
			Body
		</ModalShell>
	),
	play: async ({ canvasElement }) => {
		const dialog = getPortalScope(canvasElement).getByRole('dialog', {
			hidden: true,
		});
		await withTokens(
			{ '--ms-enter-scale': '.8', '--ms-enter-offset': '9px' },
			async () => {
				await expect(readStyle(dialog, 'scale')).toBe('0.8');
				await expect(readStyle(dialog, 'translate')).toBe('0px 9px');
			}
		);
	},
};

export const TabPanelEnterAnimation: Story = {
	globals: { motion: 'full' },
	render: () => (
		<Tabs
			items={[
				{ title: 'First', content: 'First panel' },
				{ title: 'Second', content: 'Second panel' },
			]}
		/>
	),
	play: async ({ canvasElement }) => {
		const panel = queryRequired(canvasElement, '.ms-tabs-panel-inner');
		await withTokens({ '--ms-duration-slow': '1.7s' }, () =>
			withMotionEnabled(() =>
				expect(readStyle(panel, 'animation-duration')).toBe('1.7s')
			)
		);
	},
};

export const IconReplacedByAnotherImage: Story = {
	render: () => <Alert tone="info">Heads up</Alert>,
	play: async ({ canvasElement }) => {
		const icon = queryRequired(canvasElement, '.ms-icon-info');
		const before = readStyle(icon, 'mask-image');
		await withTokens({ '--ms-icon-info': REPLACEMENT_ICON }, async () => {
			await expect(readStyle(icon, 'mask-image')).not.toBe(before);
			await expect(readStyle(icon, 'mask-image')).toContain('%3Crect');
		});
	},
};

function ClosableDrawer() {
	const [isOpen, setIsOpen] = useState(true);
	return (
		<Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} title="Long exit">
			Body
		</Drawer>
	);
}

export const ExitRunsToItsEndWithLongDurations: Story = {
	globals: { motion: 'full' },
	render: () => <ClosableDrawer />,
	play: async ({ canvasElement }) => {
		const body = getPortalScope(canvasElement);
		await withTokens({ '--ms-duration-normal': `${LONG_EXIT_MS}ms` }, () =>
			withMotionEnabled(async () => {
				await waitForDialogOpen(body.getByRole('dialog'));
				const closedAt = performance.now();
				await userEvent.click(body.getByRole('button', { name: 'Close' }));
				await new Promise((resolve) =>
					setTimeout(resolve, HALF_OF_LONG_EXIT_MS)
				);
				await expect(
					body.queryByRole('dialog', { hidden: true })
				).not.toBeNull();
				await waitForRemoval(() =>
					body.queryByRole('dialog', { hidden: true })
				);
				await expect(performance.now() - closedAt).toBeGreaterThanOrEqual(
					LONG_EXIT_MS * 0.9
				);
			})
		);
	},
};

function ClosableSidePanel() {
	const [isOpen, setIsOpen] = useState(true);
	return (
		<SidePanel isOpen={isOpen} onClose={() => setIsOpen(false)} title="Panel">
			Body
		</SidePanel>
	);
}

export const ExitIsImmediateWithReducedMotion: Story = {
	globals: { motion: 'reduced' },
	render: () => <ClosableSidePanel />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await withTokens({ '--ms-duration-normal': `${LONG_EXIT_MS}ms` }, () =>
			withMotionEnabled(async () => {
				const closedAt = performance.now();
				await userEvent.click(
					canvas.getByRole('button', { name: 'Collapse panel' })
				);
				await waitFor(() =>
					expect(
						canvas.queryByRole('complementary', { hidden: true })
					).toBeNull()
				);
				await expect(performance.now() - closedAt).toBeLessThan(
					HALF_OF_LONG_EXIT_MS
				);
			})
		);
	},
};
