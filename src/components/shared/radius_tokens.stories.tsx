import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

import { Avatar } from '#components/avatar/avatar';
import { Badge } from '#components/badge/badge';
import { BottomSheet } from '#components/bottom_sheet/bottom_sheet';
import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { Checkbox } from '#components/checkbox/checkbox';
import { Drawer } from '#components/drawer/drawer';
import { Highlight } from '#components/highlight/highlight';
import { MenuItem } from '#components/menu_item/menu_item';
import { Popover } from '#components/popover/popover';
import { getPortalScope, waitForDialogOpen } from '#storybook/play_helpers';
import { getParent, readStyle, withTokens } from '#storybook/play_tokens';

const meta = {
	title: 'Theme/Radius tokens drive the components',
	parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const RADIUS = 'border-top-left-radius';
const noop = () => undefined;

export const InlineFamilies: Story = {
	render: () => (
		<div className="flex flex-col items-start gap-3">
			<Button>Control</Button>
			<Checkbox label="Selector" />
			<div role="menu" aria-label="Items">
				<MenuItem onClick={noop}>Item</MenuItem>
			</div>
			<Card title="Panel">Body</Card>
			<Badge>Tag</Badge>
			<Highlight text="Mark" ranges={[0, 4]} />
			<Avatar name="Sonny Pill" />
		</div>
	),
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await withTokens(
			{
				'--ms-radius-control': '1px',
				'--ms-radius-selector': '2px',
				'--ms-radius-item': '3px',
				'--ms-radius-panel': '4px',
				'--ms-radius-tag': '5px',
				'--ms-radius-mark': '6px',
				'--ms-radius-pill': '7px',
			},
			async () => {
				const checkbox = canvas.getByRole('checkbox');
				await expect(
					readStyle(canvas.getByRole('button', { name: 'Control' }), RADIUS)
				).toBe('1px');
				await expect(readStyle(getParent(checkbox), RADIUS)).toBe('2px');
				await expect(
					readStyle(canvas.getByRole('menuitem', { name: 'Item' }), RADIUS)
				).toBe('3px');
				await expect(
					readStyle(canvas.getByRole('region', { name: 'Panel' }), RADIUS)
				).toBe('4px');
				await expect(readStyle(canvas.getByText('Tag'), RADIUS)).toBe('5px');
				await expect(readStyle(canvas.getByText('Mark'), RADIUS)).toBe('6px');
				await expect(readStyle(canvas.getByRole('img'), RADIUS)).toBe('7px');
			}
		);
	},
};

export const ExplicitStepReadsTheScale: Story = {
	render: () => <Button radius="lg">Explicit</Button>,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await withTokens(
			{ '--ms-radius-lg': '9px', '--ms-radius-control': '1px' },
			async () => {
				await expect(
					readStyle(canvas.getByRole('button', { name: 'Explicit' }), RADIUS)
				).toBe('9px');
			}
		);
	},
};

export const FloatingFamily: Story = {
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
		await withTokens({ '--ms-radius-floating': '8px' }, async () => {
			const dialog = getPortalScope(canvasElement).getByRole('dialog');
			await expect(readStyle(dialog, RADIUS)).toBe('8px');
		});
	},
};

export const DialogFamily: Story = {
	render: () => (
		<BottomSheet isOpen onClose={noop} title="Sheet">
			Body
		</BottomSheet>
	),
	play: async ({ canvasElement }) => {
		await withTokens({ '--ms-radius-dialog': '10px' }, async () => {
			const dialog = getPortalScope(canvasElement).getByRole('dialog');
			await waitForDialogOpen(dialog);
			await expect(readStyle(dialog, RADIUS)).toBe('10px');
		});
	},
};

export const EdgeFamily: Story = {
	render: () => (
		<Drawer isOpen onClose={noop} title="Drawer">
			Body
		</Drawer>
	),
	play: async ({ canvasElement }) => {
		await withTokens({ '--ms-radius-edge': '11px' }, async () => {
			const dialog = getPortalScope(canvasElement).getByRole('dialog');
			await waitForDialogOpen(dialog);
			await expect(readStyle(dialog, RADIUS)).toBe('11px');
		});
	},
};
