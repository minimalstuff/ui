import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'vitest';

import { Button } from '#components/button/button';
import { Card } from '#components/card/card';
import { CopyButton } from '#components/copy_button/copy_button';
import { IconButton } from '#components/icon_button/icon_button';
import { Input } from '#components/input/input';
import { MenuItem } from '#components/menu_item/menu_item';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { Modal } from '#components/modal/modal';
import { ModalProvider } from '#components/modal_provider/modal_provider';
import { installExitTransition } from '#components/shared/exit_test_style';
import { UI_SLOT_NAMES } from '#components/shared/ui_slot';
import { SplitButton } from '#components/split_button/split_button';
import { Tabs } from '#components/tabs/tabs';
import { Tooltip } from '#components/tooltip/tooltip';

beforeEach(() => installExitTransition());

function noop() {}

function collectRenderedSlotNames(): string[] {
	return Array.from(document.querySelectorAll('[data-ms-slot]'))
		.map((element) => element.getAttribute('data-ms-slot') ?? '')
		.sort();
}

describe('data-ms-slot', () => {
	test('should render exactly the slot names of the list, with every optional part shown', async () => {
		render(
			<>
				<ModalProvider />
				<Button startIcon="ms-icon-check" disabledReason="Not yet">
					Reason
				</Button>
				<Button loading>Busy</Button>
				<IconButton icon="ms-icon-check" aria-label="Icon" />
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Split
				</SplitButton>
				<CopyButton value="text" />
				<Tooltip content="Tip">
					<button>Hover</button>
				</Tooltip>
				<Tabs
					aria-label="Sections"
					items={[
						{ title: 'One', content: 'First', icon: 'ms-icon-check' },
						{ title: 'Two', content: 'Second' },
					]}
				/>
				<Input label="Name" description="Your name" error="Required" />
				<Card title="Title" description="About">
					Body
				</Card>
			</>
		);
		act(() => {
			fireEvent.pointerEnter(
				document.querySelector('[data-ms-slot="tooltip"]') as HTMLElement
			);
			void Modal.call({ title: 'Hello', children: 'Body' });
			void ConfirmModal.call({ title: 'Sure?' });
		});
		await screen.findByRole('dialog');
		await screen.findByRole('alertdialog');

		const renderedNames = new Set(collectRenderedSlotNames());

		expect(Array.from(renderedNames).sort()).toEqual([...UI_SLOT_NAMES].sort());
	});

	test('should render at most one slot per element and no empty slot', () => {
		render(<Button>Go</Button>);

		for (const element of document.querySelectorAll('[data-ms-slot]')) {
			expect(element.getAttribute('data-ms-slot')).toMatch(
				/^[a-z]+(-[a-z]+)*$/
			);
		}
	});
});
