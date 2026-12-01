import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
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
import { type UISlotName } from '#components/shared/ui_slot';
import { SplitButton } from '#components/split_button/split_button';
import { Tabs } from '#components/tabs/tabs';
import { Tooltip } from '#components/tooltip/tooltip';
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';
import { UIProvider } from '#components/ui_provider/ui_provider';

type AllKeys<TUnion> = TUnion extends unknown ? keyof TUnion : never;

type DefaultCheck = {
	/** Defaults holding exactly the prop under test. */
	defaults: UIComponentDefaults;
	/** The slot of the element the prop must reach. */
	slot: UISlotName;
	hasClasses?: readonly string[];
	lacksClasses?: readonly string[];
	hasAttributes?: Readonly<Record<string, string>>;
	/** Selectors no descendant of the slot element may match. */
	lacksDescendants?: readonly string[];
	/** Replaces the mount of the row, for a prop only visible next to another one. */
	mount?: (defaults: UIComponentDefaults) => Promise<void> | void;
};

type CoverageRow<TName extends keyof UIComponentDefaults> = {
	name: TName;
	mount: (defaults: UIComponentDefaults) => Promise<void> | void;
	/** One check per prop of the defaults type: a prop added without a row fails the type check. */
	checks: Record<
		AllKeys<NonNullable<UIComponentDefaults[TName]>>,
		DefaultCheck
	>;
};

type ErasedRow = {
	name: keyof UIComponentDefaults;
	mount: (defaults: UIComponentDefaults) => Promise<void> | void;
	checks: Record<string, DefaultCheck>;
};

function noop() {}

function defineRow<TName extends keyof UIComponentDefaults>(
	row: CoverageRow<TName>
): ErasedRow {
	return row;
}

function mountInProvider(
	defaults: UIComponentDefaults,
	subject: ReactNode
): void {
	render(<UIProvider components={defaults}>{subject}</UIProvider>);
}

async function mountModal(
	defaults: UIComponentDefaults,
	open: () => void,
	role: 'dialog' | 'alertdialog'
): Promise<void> {
	render(
		<UIProvider components={defaults}>
			<ModalProvider />
		</UIProvider>
	);
	act(open);
	await screen.findByRole(role);
}

function findSlot(root: HTMLElement, slotName: string): HTMLElement {
	const element = root.querySelector<HTMLElement>(
		`[data-ms-slot="${slotName}"]`
	);
	if (!element) throw new Error(`No element has the slot ${slotName}.`);
	return element;
}

function TabsSubject({
	variant,
}: Readonly<{ variant?: 'line' | 'segmented' }>) {
	return (
		<Tabs
			aria-label="Sections"
			variant={variant}
			items={[
				{ title: 'One', content: 'First' },
				{ title: 'Two', content: 'Second' },
			]}
		/>
	);
}

const ROWS: readonly ErasedRow[] = [
	defineRow({
		name: 'Button',
		mount: (defaults) => mountInProvider(defaults, <Button>Go</Button>),
		checks: {
			size: {
				defaults: { Button: { size: 'lg' } },
				slot: 'button',
				hasClasses: ['ms-py-3'],
			},
			className: {
				defaults: { Button: { className: 'from-provider' } },
				slot: 'button',
				hasClasses: ['from-provider'],
			},
			fullWidth: {
				defaults: { Button: { fullWidth: true } },
				slot: 'button',
				hasClasses: ['ms-w-full'],
			},
			unstyled: {
				defaults: { Button: { unstyled: true } },
				slot: 'button',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { Button: { variant: 'outline' } },
				slot: 'button',
				lacksClasses: ['ms-bg-primary'],
			},
			color: {
				defaults: { Button: { color: 'danger' } },
				slot: 'button',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { Button: { radius: 'full' } },
				slot: 'button',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'IconButton',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<IconButton icon="ms-icon-check" aria-label="Go" />
			),
		checks: {
			size: {
				defaults: { IconButton: { size: 'lg' } },
				slot: 'icon-button',
				hasClasses: ['ms-p-3'],
			},
			className: {
				defaults: { IconButton: { className: 'from-provider' } },
				slot: 'icon-button',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { IconButton: { unstyled: true } },
				slot: 'icon-button',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { IconButton: { variant: 'solid' } },
				slot: 'icon-button',
				hasClasses: ['ms-bg-neutral'],
			},
			color: {
				defaults: { IconButton: { color: 'danger' } },
				slot: 'icon-button',
				hasClasses: ['ms-border-danger-border'],
			},
			radius: {
				defaults: { IconButton: { radius: 'full' } },
				slot: 'icon-button',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'SplitButton',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<SplitButton
					menu={<MenuItem onClick={noop}>More</MenuItem>}
					menuLabel="More"
				>
					Go
				</SplitButton>
			),
		checks: {
			size: {
				defaults: { SplitButton: { size: 'lg' } },
				slot: 'split-button-main',
				hasClasses: ['ms-py-3'],
			},
			menuAlign: {
				defaults: { SplitButton: { menuAlign: 'start' } },
				slot: 'split-button-trigger',
				hasAttributes: { 'aria-haspopup': 'menu' },
			},
			className: {
				defaults: { SplitButton: { className: 'from-provider' } },
				slot: 'split-button',
				hasClasses: ['from-provider'],
			},
			mainButtonClassName: {
				defaults: { SplitButton: { mainButtonClassName: 'from-provider' } },
				slot: 'split-button-main',
				hasClasses: ['from-provider'],
			},
			menuButtonClassName: {
				defaults: { SplitButton: { menuButtonClassName: 'from-provider' } },
				slot: 'split-button-trigger',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { SplitButton: { unstyled: true } },
				slot: 'split-button-main',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { SplitButton: { variant: 'outline' } },
				slot: 'split-button-main',
				lacksClasses: ['ms-bg-primary'],
			},
			color: {
				defaults: { SplitButton: { color: 'danger' } },
				slot: 'split-button-main',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { SplitButton: { radius: 'full' } },
				slot: 'split-button-trigger',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'CopyButton',
		mount: (defaults) => mountInProvider(defaults, <CopyButton value="text" />),
		checks: {
			size: {
				defaults: { CopyButton: { size: 'lg' } },
				slot: 'copy-button',
				hasClasses: ['ms-p-3'],
			},
			className: {
				defaults: { CopyButton: { className: 'from-provider' } },
				slot: 'copy-button',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { CopyButton: { unstyled: true } },
				slot: 'copy-button',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { CopyButton: { variant: 'solid' } },
				slot: 'copy-button',
				hasClasses: ['ms-bg-neutral'],
			},
			color: {
				defaults: { CopyButton: { color: 'danger' } },
				slot: 'copy-button',
				hasClasses: ['ms-border-danger-border'],
			},
			radius: {
				defaults: { CopyButton: { radius: 'full' } },
				slot: 'copy-button',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
	defineRow({
		name: 'Tooltip',
		mount: (defaults) => {
			mountInProvider(
				defaults,
				<Tooltip content="Helpful text">
					<button>Hover me</button>
				</Tooltip>
			);
			act(() => {
				fireEvent.pointerEnter(findSlot(document.body, 'tooltip'));
			});
		},
		checks: {
			position: {
				defaults: { Tooltip: { position: 'bottom' } },
				slot: 'tooltip-panel',
				hasClasses: ['ms-tooltip-enter-bottom'],
			},
			radius: {
				defaults: { Tooltip: { radius: 'full' } },
				slot: 'tooltip-panel',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Tooltip: { unstyled: true } },
				slot: 'tooltip-panel',
				lacksClasses: ['ms-bg-surface-inverse'],
			},
			panelClassName: {
				defaults: { Tooltip: { panelClassName: 'from-provider' } },
				slot: 'tooltip-panel',
				hasClasses: ['from-provider'],
			},
			className: {
				defaults: { Tooltip: { className: 'from-provider' } },
				slot: 'tooltip',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Modal',
		mount: (defaults) =>
			mountModal(
				defaults,
				() => {
					void Modal.call({ title: 'Hello', children: 'Body' });
				},
				'dialog'
			),
		checks: {
			size: {
				defaults: { Modal: { size: 'lg' } },
				slot: 'modal-panel',
				hasClasses: ['ms-modal-max-width-lg'],
			},
			height: {
				defaults: { Modal: { height: 'fixed' } },
				slot: 'modal-panel',
				hasClasses: ['ms-modal-height-fixed'],
			},
			phoneLayout: {
				defaults: { Modal: { phoneLayout: 'sheet' } },
				slot: 'modal-panel',
				hasAttributes: { 'data-phone-layout': 'sheet' },
			},
			radius: {
				defaults: { Modal: { radius: 'full' } },
				slot: 'modal-panel',
				hasClasses: ['ms-rounded-full'],
			},
			className: {
				defaults: { Modal: { className: 'from-provider' } },
				slot: 'modal-content',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { Modal: { panelClassName: 'from-provider' } },
				slot: 'modal-panel',
				hasClasses: ['from-provider'],
			},
			backdropClassName: {
				defaults: { Modal: { backdropClassName: 'from-provider' } },
				slot: 'modal-backdrop',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { Modal: { headerClassName: 'from-provider' } },
				slot: 'modal-header',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { Modal: { footerClassName: 'from-provider' } },
				slot: 'modal-footer',
				hasClasses: ['from-provider'],
			},
			closeButtonClassName: {
				defaults: { Modal: { closeButtonClassName: 'from-provider' } },
				slot: 'modal-close',
				hasClasses: ['from-provider'],
			},
			unstyled: {
				defaults: { Modal: { unstyled: true } },
				slot: 'modal-panel',
				lacksClasses: ['ms-scheme'],
			},
		},
	}),
	defineRow({
		name: 'ConfirmModal',
		mount: (defaults) =>
			mountModal(
				defaults,
				() => {
					void ConfirmModal.call({ title: 'Sure?' });
				},
				'alertdialog'
			),
		checks: {
			confirmColor: {
				defaults: { ConfirmModal: { confirmColor: 'danger' } },
				slot: 'confirm-modal-confirm',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { ConfirmModal: { radius: 'full' } },
				slot: 'confirm-modal-panel',
				hasClasses: ['ms-rounded-full'],
			},
			className: {
				defaults: { ConfirmModal: { className: 'from-provider' } },
				slot: 'confirm-modal-content',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { ConfirmModal: { panelClassName: 'from-provider' } },
				slot: 'confirm-modal-panel',
				hasClasses: ['from-provider'],
			},
			backdropClassName: {
				defaults: { ConfirmModal: { backdropClassName: 'from-provider' } },
				slot: 'confirm-modal-backdrop',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { ConfirmModal: { headerClassName: 'from-provider' } },
				slot: 'confirm-modal-header',
				hasClasses: ['from-provider'],
			},
			footerClassName: {
				defaults: { ConfirmModal: { footerClassName: 'from-provider' } },
				slot: 'confirm-modal-footer',
				hasClasses: ['from-provider'],
			},
			closeButtonClassName: {
				defaults: { ConfirmModal: { closeButtonClassName: 'from-provider' } },
				slot: 'confirm-modal-close',
				hasClasses: ['from-provider'],
			},
			confirmButtonClassName: {
				defaults: { ConfirmModal: { confirmButtonClassName: 'from-provider' } },
				slot: 'confirm-modal-confirm',
				hasClasses: ['from-provider'],
			},
			cancelButtonClassName: {
				defaults: { ConfirmModal: { cancelButtonClassName: 'from-provider' } },
				slot: 'confirm-modal-cancel',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Tabs',
		mount: (defaults) => mountInProvider(defaults, <TabsSubject />),
		checks: {
			variant: {
				defaults: { Tabs: { variant: 'segmented' } },
				slot: 'tabs-list',
				hasClasses: ['ms-bg-neutral-soft'],
			},
			orientation: {
				defaults: { Tabs: { orientation: 'vertical' } },
				slot: 'tabs-list',
				hasClasses: ['ms-flex-col'],
			},
			size: {
				defaults: { Tabs: { size: 'lg' } },
				slot: 'tabs-tab',
				hasClasses: ['ms-py-3'],
			},
			radius: {
				defaults: { Tabs: { radius: 'full' } },
				slot: 'tabs-list',
				hasClasses: ['ms-rounded-full'],
				mount: (defaults) =>
					mountInProvider(defaults, <TabsSubject variant="segmented" />),
			},
			fullWidth: {
				defaults: { Tabs: { fullWidth: true } },
				slot: 'tabs-tab',
				hasClasses: ['ms-flex-1'],
			},
			unstyled: {
				defaults: { Tabs: { unstyled: true } },
				slot: 'tabs-tab',
				lacksClasses: ['ms-font-medium'],
			},
			animated: {
				defaults: { Tabs: { animated: false } },
				slot: 'tabs-panel',
				lacksDescendants: ['.ms-tabs-panel-inner'],
			},
			className: {
				defaults: { Tabs: { className: 'from-provider' } },
				slot: 'tabs',
				hasClasses: ['from-provider'],
			},
			tabListClassName: {
				defaults: { Tabs: { tabListClassName: 'from-provider' } },
				slot: 'tabs-list',
				hasClasses: ['from-provider'],
			},
			panelClassName: {
				defaults: { Tabs: { panelClassName: 'from-provider' } },
				slot: 'tabs-panel',
				hasClasses: ['from-provider'],
			},
			tabClassName: {
				defaults: { Tabs: { tabClassName: 'from-provider' } },
				slot: 'tabs-tab',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Input',
		mount: (defaults) =>
			mountInProvider(defaults, <Input label="Name" description="Your name" />),
		checks: {
			radius: {
				defaults: { Input: { radius: 'full' } },
				slot: 'input-field',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Input: { unstyled: true } },
				slot: 'input-field',
				lacksClasses: ['ms-px-3'],
			},
			className: {
				defaults: { Input: { className: 'from-provider' } },
				slot: 'input-field',
				hasClasses: ['from-provider'],
			},
			wrapperClassName: {
				defaults: { Input: { wrapperClassName: 'from-provider' } },
				slot: 'input',
				hasClasses: ['from-provider'],
			},
		},
	}),
	defineRow({
		name: 'Card',
		mount: (defaults) =>
			mountInProvider(
				defaults,
				<Card title="Title" description="About">
					Body
				</Card>
			),
		checks: {
			titleSize: {
				defaults: { Card: { titleSize: 'sm' } },
				slot: 'card-title',
				hasClasses: ['ms-text-base'],
			},
			padding: {
				defaults: { Card: { padding: 'lg' } },
				slot: 'card',
				hasClasses: ['ms-p-8'],
			},
			radius: {
				defaults: { Card: { radius: 'full' } },
				slot: 'card',
				hasClasses: ['ms-rounded-full'],
			},
			unstyled: {
				defaults: { Card: { unstyled: true } },
				slot: 'card',
				lacksClasses: ['ms-border'],
			},
			className: {
				defaults: { Card: { className: 'from-provider' } },
				slot: 'card',
				hasClasses: ['from-provider'],
			},
			headerClassName: {
				defaults: { Card: { headerClassName: 'from-provider' } },
				slot: 'card-header',
				hasClasses: ['from-provider'],
			},
		},
	}),
];

beforeEach(() => installExitTransition());

describe('component defaults reach the component', () => {
	describe.each(ROWS)('$name', (row) => {
		test.each(Object.entries(row.checks))(
			'should apply the %s default',
			async (propName, check) => {
				expect(Object.keys(check.defaults[row.name] ?? {})).toEqual([propName]);

				await (check.mount ?? row.mount)(check.defaults);

				const element = findSlot(document.body, check.slot);
				for (const className of check.hasClasses ?? []) {
					expect(element).toHaveClass(className);
				}
				for (const className of check.lacksClasses ?? []) {
					expect(element).not.toHaveClass(className);
				}
				for (const selector of check.lacksDescendants ?? []) {
					expect(element.querySelector(selector)).toBeNull();
				}
				for (const [name, value] of Object.entries(check.hasAttributes ?? {})) {
					expect(element).toHaveAttribute(name, value);
				}
			}
		);
	});
});
