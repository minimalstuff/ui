import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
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
	withFullMotion,
	withoutReducedMotion,
} from '#testing/browser_environment.ts';
import { waitForDialogOpen, waitForRemoval } from '#testing/play_helpers.ts';
import {
	getNextSibling,
	getPreviousSibling,
	queryRequired,
	readStyle,
	withMotionEnabled,
	withTokens,
} from '#testing/play_tokens.ts';

const noop = () => undefined;
const COURIER = 'Courier New';
const REPLACEMENT_ICON =
	"url(\"data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='24' height='24'/%3E%3C/svg%3E\")";
const LONG_EXIT_MS = 1200;
const HALF_OF_LONG_EXIT_MS = 500;
const EXIT_DURATION_TOLERANCE = 0.9;

function ClosableDrawer() {
	const [isOpen, setIsOpen] = useState(true);
	return (
		<Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} title="Long exit">
			Body
		</Drawer>
	);
}

function ClosableSidePanel() {
	const [isOpen, setIsOpen] = useState(true);
	return (
		<SidePanel isOpen={isOpen} onClose={() => setIsOpen(false)} title="Panel">
			Body
		</SidePanel>
	);
}

function waitHalfOfLongExit(): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, HALF_OF_LONG_EXIT_MS));
}

describe('Style tokens drive the components', () => {
	it('should apply the border width tokens to a field and to a checkbox box', async () => {
		render(
			<div className="flex flex-col items-start gap-3">
				<Input label="Field" />
				<Checkbox label="Box" />
			</div>
		);

		await withTokens(
			{ '--ms-border-width': '3px', '--ms-border-width-thick': '4px' },
			() => {
				const field = screen.getByRole('textbox');
				const box = getNextSibling(screen.getByRole('checkbox'));
				expect(readStyle(field, 'border-top-width')).toBe('3px');
				expect(readStyle(box, 'border-top-width')).toBe('4px');
			}
		);
	});

	it('should apply the focus width tokens to the focus ring', async () => {
		render(<Button>Focus</Button>);
		const button = screen.getByRole('button');

		await withTokens(
			{ '--ms-focus-width': '5px', '--ms-focus-offset-width': '6px' },
			async () => {
				await commands.forceStoryPseudoState('focus-visible');
				try {
					expect(readStyle(button, 'outline-width')).toBe('5px');
					expect(readStyle(button, 'outline-offset')).toBe('6px');
				} finally {
					await commands.clearStoryPseudoStates();
				}
			}
		);
	});

	it('should apply the raised shadow token to a switch thumb', async () => {
		const { container } = render(<Switch label="Raised" />);
		const thumb = queryRequired(container, '.ms-shadow-raised');

		await withTokens({ '--ms-shadow-raised': '0 0 0 7px rgb(1, 2, 3)' }, () =>
			expect(readStyle(thumb, 'box-shadow')).toContain('7px')
		);
	});

	it('should apply the floating shadow and blur tokens to a popover', async () => {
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

		await withTokens(
			{
				'--ms-shadow-floating': '0 0 0 8px rgb(1, 2, 3)',
				'--ms-floating-backdrop-filter': 'blur(3px)',
			},
			async () => {
				const panel = await screen.findByRole('dialog');
				expect(readStyle(panel, 'box-shadow')).toContain('8px');
				expect(readStyle(panel, 'backdrop-filter')).toBe('blur(3px)');
			}
		);
	});

	it('should apply the dialog shadow, backdrop blur and heading tokens to a bottom sheet', async () => {
		render(
			<BottomSheet isOpen onClose={noop} title="Heading">
				Body
			</BottomSheet>
		);

		await withTokens(
			{
				'--ms-shadow-dialog': '0 0 0 9px rgb(1, 2, 3)',
				'--ms-backdrop-filter': 'blur(4px)',
				'--ms-font-family': COURIER,
				'--ms-heading-font-weight': '800',
				'--ms-heading-font-size': '33px',
				'--ms-heading-line-height': '44px',
				'--ms-heading-letter-spacing': '3px',
			},
			async () => {
				const body = within(document.body);
				const dialog = await body.findByRole('dialog');
				const heading = body.getByRole('heading', { name: 'Heading' });
				await waitForDialogOpen(dialog);
				expect(readStyle(dialog, 'box-shadow')).toContain('9px');
				expect(readStyle(getPreviousSibling(dialog), 'backdrop-filter')).toBe(
					'blur(4px)'
				);
				expect(readStyle(heading, 'font-family')).toContain(COURIER);
				expect(readStyle(heading, 'font-weight')).toBe('800');
				expect(readStyle(heading, 'font-size')).toBe('33px');
				expect(readStyle(heading, 'line-height')).toBe('44px');
				expect(readStyle(heading, 'letter-spacing')).toBe('3px');
			}
		);
	});

	it('should scale the font size and the padding of a button with the typography and density tokens', async () => {
		render(<Button>Scaled</Button>);
		const button = screen.getByRole('button');

		await withTokens(
			{ '--ms-font-size-sm': '30px', '--ms-spacing': '0.5rem' },
			() => {
				expect(readStyle(button, 'font-size')).toBe('30px');
				expect(readStyle(button, 'padding-left')).toBe('32px');
			}
		);
	});

	it('should apply the disabled opacity token to a disabled button', async () => {
		render(<Button disabled>Disabled</Button>);
		const button = screen.getByRole('button');

		await withTokens({ '--ms-disabled-opacity': '.3' }, () =>
			expect(readStyle(button, 'opacity')).toBe('0.3')
		);
	});

	it('should apply the divider opacity token to the split button divider', async () => {
		render(
			<SplitButton menu={null} menuLabel="More">
				Save
			</SplitButton>
		);
		const trigger = screen.getByRole('button', { name: 'More' });
		const before = readStyle(trigger, 'border-left-color');

		await withTokens({ '--ms-divider-opacity': '0%' }, () =>
			expect(readStyle(trigger, 'border-left-color')).not.toBe(before)
		);
	});

	it('should apply the font family token to controls, menus and tooltips', async () => {
		render(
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
		);
		const body = within(document.body);

		await withTokens({ '--ms-font-family': COURIER }, async () => {
			expect(
				readStyle(screen.getByRole('button', { name: 'Plain' }), 'font-family')
			).toContain(COURIER);
			expect(readStyle(screen.getByRole('textbox'), 'font-family')).toContain(
				COURIER
			);
			expect(readStyle(screen.getByRole('combobox'), 'font-family')).toContain(
				COURIER
			);
			await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
			expect(readStyle(await body.findByRole('menu'), 'font-family')).toContain(
				COURIER
			);
			await userEvent.keyboard('{Escape}');
			screen.getByRole('button', { name: 'Tip' }).focus();
			expect(
				readStyle(await body.findByRole('tooltip'), 'font-family')
			).toContain(COURIER);
		});
	});

	it('should apply the press scale token to a pressed button', async () => {
		await withoutReducedMotion(async () => {
			render(<Button>Press</Button>);
			const button = screen.getByRole('button');

			await withTokens({ '--ms-press-scale': '.8' }, async () => {
				await commands.forceStoryPseudoState('active');
				try {
					await waitFor(() => expect(readStyle(button, 'scale')).toBe('0.8'));
				} finally {
					await commands.clearStoryPseudoStates();
				}
			});
		});
	});

	it('should apply the motion duration tokens to a button and to a menu', async () => {
		await withFullMotion(async () => {
			render(
				<div className="flex flex-col items-start gap-3">
					<Button>Press</Button>
					<Menu trigger={<Button>Menu</Button>}>
						<MenuItem onClick={noop}>Item</MenuItem>
					</Menu>
				</div>
			);
			const body = within(document.body);
			const button = screen.getByRole('button', { name: 'Press' });

			await withTokens(
				{
					'--ms-duration-fast': '.31s',
					'--ms-duration-normal': '.42s',
					'--ms-duration-instant': '.13s',
				},
				async () => {
					expect(readStyle(button, 'transition-duration')).toBe('0.42s');
					await commands.forceStoryPseudoState('active');
					try {
						await waitFor(() =>
							expect(readStyle(button, 'transition-duration')).toBe('0.13s')
						);
					} finally {
						await commands.clearStoryPseudoStates();
					}
					await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
					expect(
						readStyle(await body.findByRole('menu'), 'transition-duration')
					).toBe('0.31s');
				}
			);
		});
	});

	it('should apply the enter scale and offset tokens to a closed modal', async () => {
		await withoutReducedMotion(async () => {
			render(
				<ModalShell
					isEnded
					onExitComplete={noop}
					onDismiss={noop}
					title="Closed"
				>
					Body
				</ModalShell>
			);
			const dialog = within(document.body).getByRole('dialog', {
				hidden: true,
			});

			await withTokens(
				{ '--ms-enter-scale': '.8', '--ms-enter-offset': '9px' },
				() => {
					expect(readStyle(dialog, 'scale')).toBe('0.8');
					expect(readStyle(dialog, 'translate')).toBe('0px 9px');
				}
			);
		});
	});

	it('should apply the slow duration token to the tab panel enter animation', async () => {
		await withFullMotion(async () => {
			const { container } = render(
				<Tabs
					items={[
						{ title: 'First', content: 'First panel' },
						{ title: 'Second', content: 'Second panel' },
					]}
				/>
			);
			const panel = queryRequired(container, '.ms-tabs-panel-inner');

			await withTokens({ '--ms-duration-slow': '1.7s' }, () =>
				expect(readStyle(panel, 'animation-duration')).toBe('1.7s')
			);
		});
	});

	it('should replace an icon when its token is set to another image', async () => {
		const { container } = render(<Alert tone="info">Heads up</Alert>);
		const icon = queryRequired(container, '.ms-icon-info');
		const before = readStyle(icon, 'mask-image');

		await withTokens({ '--ms-icon-info': REPLACEMENT_ICON }, () => {
			expect(readStyle(icon, 'mask-image')).not.toBe(before);
			expect(readStyle(icon, 'mask-image')).toContain('%3Crect');
		});
	});

	it('should run the exit of a drawer to its end when the durations are long', async () => {
		await withFullMotion(async () => {
			render(<ClosableDrawer />);
			const body = within(document.body);

			await withTokens(
				{ '--ms-duration-normal': `${LONG_EXIT_MS}ms` },
				async () => {
					await waitForDialogOpen(await body.findByRole('dialog'));
					const closedAt = performance.now();
					await userEvent.click(body.getByRole('button', { name: 'Close' }));
					await waitHalfOfLongExit();
					expect(body.queryByRole('dialog', { hidden: true })).not.toBeNull();
					await waitForRemoval(() =>
						body.queryByRole('dialog', { hidden: true })
					);
					expect(performance.now() - closedAt).toBeGreaterThanOrEqual(
						LONG_EXIT_MS * EXIT_DURATION_TOLERANCE
					);
				}
			);
		});
	});

	it('should leave a side panel immediately when the motion is reduced whatever the durations are', async () => {
		render(<ClosableSidePanel />);

		await withTokens({ '--ms-duration-normal': `${LONG_EXIT_MS}ms` }, () =>
			withMotionEnabled(async () => {
				const closedAt = performance.now();
				await userEvent.click(
					screen.getByRole('button', { name: 'Collapse panel' })
				);
				await waitFor(() =>
					expect(
						screen.queryByRole('complementary', { hidden: true })
					).toBeNull()
				);
				expect(performance.now() - closedAt).toBeLessThan(HALF_OF_LONG_EXIT_MS);
			})
		);
	});
});
