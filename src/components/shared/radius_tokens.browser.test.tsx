import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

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
import { waitForDialogOpen } from '#testing/play_helpers.ts';
import { getParent, readStyle, withTokens } from '#testing/play_tokens.ts';

const RADIUS = 'border-top-left-radius';
const noop = () => undefined;

describe('Radius tokens drive the components', () => {
	it('should apply each inline radius token to its family', async () => {
		render(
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
		);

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
			() => {
				const checkbox = screen.getByRole('checkbox');
				expect(
					readStyle(screen.getByRole('button', { name: 'Control' }), RADIUS)
				).toBe('1px');
				expect(readStyle(getParent(checkbox), RADIUS)).toBe('2px');
				expect(
					readStyle(screen.getByRole('menuitem', { name: 'Item' }), RADIUS)
				).toBe('3px');
				expect(
					readStyle(screen.getByRole('region', { name: 'Panel' }), RADIUS)
				).toBe('4px');
				expect(readStyle(screen.getByText('Tag'), RADIUS)).toBe('5px');
				expect(readStyle(screen.getByText('Mark'), RADIUS)).toBe('6px');
				expect(readStyle(screen.getByRole('img'), RADIUS)).toBe('7px');
			}
		);
	});

	it('should read the scale when the radius prop is an explicit step', async () => {
		render(<Button radius="lg">Explicit</Button>);

		await withTokens(
			{ '--ms-radius-lg': '9px', '--ms-radius-control': '1px' },
			() =>
				expect(
					readStyle(screen.getByRole('button', { name: 'Explicit' }), RADIUS)
				).toBe('9px')
		);
	});

	it('should apply the floating radius token to a Popover', async () => {
		render(
			<Popover
				trigger={<Button>Open</Button>}
				aria-label="Panel"
				isOpen
				onOpenChange={noop}
			>
				Content
			</Popover>
		);

		await withTokens({ '--ms-radius-floating': '8px' }, async () => {
			const dialog = await screen.findByRole('dialog');
			expect(readStyle(dialog, RADIUS)).toBe('8px');
		});
	});

	it('should apply the dialog radius token to a BottomSheet', async () => {
		render(
			<BottomSheet isOpen onClose={noop} title="Sheet">
				Body
			</BottomSheet>
		);

		await withTokens({ '--ms-radius-dialog': '10px' }, async () => {
			const dialog = await screen.findByRole('dialog');
			await waitForDialogOpen(dialog);
			expect(readStyle(dialog, RADIUS)).toBe('10px');
		});
	});

	it('should apply the edge radius token to a Drawer', async () => {
		render(
			<Drawer isOpen onClose={noop} title="Drawer">
				Body
			</Drawer>
		);

		await withTokens({ '--ms-radius-edge': '11px' }, async () => {
			const dialog = await screen.findByRole('dialog');
			await waitForDialogOpen(dialog);
			expect(readStyle(dialog, RADIUS)).toBe('11px');
		});
	});
});
