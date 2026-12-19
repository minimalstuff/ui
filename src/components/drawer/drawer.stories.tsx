import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { Drawer, type DrawerProps } from '#components/drawer/drawer';
import { Input } from '#components/input/input';
import { ConfirmModal } from '#components/modal/confirm_modal';
import { ModalFooter } from '#components/modal/modal_footer';
import { consumerUtilitiesDecorator } from '#storybook/consumer_utilities_decorator';
import {
	expectDialogCreatesNoContainingBlock,
	expectFocusOn,
	getPortalScope,
	waitForDialogOpen,
	waitForRemoval,
	waitPastModalExitAnimation,
} from '#storybook/play_helpers';
import { withMotionEnabled } from '#storybook/play_tokens';

type DrawerTriggerProps = Omit<
	DrawerProps,
	'isOpen' | 'onClose' | 'width' | 'onWidthChange'
> & {
	isResizable?: boolean;
	hasFooter?: boolean;
};

function DrawerTrigger({
	isResizable = false,
	hasFooter = true,
	footer,
	children,
	...drawerProps
}: Readonly<DrawerTriggerProps>) {
	const [isOpen, setIsOpen] = useState(false);
	const [width, setWidth] = useState<number>();
	const shownWidth = width === undefined ? 'default' : `${width} px`;

	return (
		<>
			<Button onClick={() => setIsOpen(true)}>Open drawer</Button>
			<Drawer
				{...drawerProps}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				footer={hasFooter ? footer : undefined}
				width={width}
				onWidthChange={isResizable ? setWidth : undefined}
			>
				{isResizable && <p className="mb-4">Width: {shownWidth}</p>}
				{children}
			</Drawer>
		</>
	);
}
// Pins the name the "Show code" panel reconstructs from `component.name` —
// without it, production minification mangles `DrawerTrigger`.
DrawerTrigger.displayName = 'Drawer';

const LongBody = () => (
	<>
		{Array.from({ length: 40 }, (_, index) => (
			<p key={index} className="mb-4">
				Paragraph {index + 1}: Lorem ipsum dolor sit amet, consectetur
				adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
				magna aliqua.
			</p>
		))}
	</>
);

const CancelAndSave = (
	<>
		<Button variant="subtle" color="neutral" size="sm">
			Cancel
		</Button>
		<Button size="sm">Save</Button>
	</>
);

const classArgType = (description: string, story: string) => ({
	control: false as const,
	description: `${description} See the ${story} story.`,
	table: { category: 'Classes' },
});

const meta = {
	title: 'Components/Drawer',
	component: DrawerTrigger,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		size: {
			control: 'inline-radio',
			options: ['sm', 'md', 'lg'],
			description: 'Drawer width from the sm breakpoint up: 360, 420 or 520px',
		},
		side: {
			control: 'inline-radio',
			options: ['right', 'left'],
			description: 'Edge the drawer is attached to',
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
			description: 'Border radius of the corners facing the page',
		},
		title: {
			control: 'text',
			description: 'Header title',
		},
		isResizable: {
			name: 'resizable (width + onWidthChange)',
			control: 'boolean',
			description:
				'Passing `onWidthChange` shows a handle on the inner edge from 640px up: drag it, use the arrow keys, click to cycle minimum, default and maximum, double-click to reset.',
		},
		minWidth: {
			control: { type: 'number', min: 200, step: 20 },
			description: 'Smallest width of the handle, in px (280 when omitted)',
		},
		maxWidth: {
			control: { type: 'number', min: 300, step: 20 },
			description: 'Largest width of the handle, in px (720 when omitted)',
		},
		dismissible: {
			control: 'boolean',
			description:
				'`false` hides the close button and blocks Escape and backdrop dismissal',
		},
		closeLabel: {
			control: 'text',
			description: 'Accessible name of the close button',
		},
		hasFooter: { name: 'footer', control: 'boolean' },
		unstyled: {
			control: 'boolean',
			description:
				'Strips the look, the slide and the backdrop tint: see the Unstyled story',
		},
		className: classArgType('Class on the scrolling body.', 'Custom Classes'),
		headerClassName: classArgType('Class on the title row.', 'Custom Classes'),
		footerClassName: classArgType('Class on the footer.', 'Custom Classes'),
		closeButtonClassName: classArgType(
			'Class on the close button.',
			'Custom Classes'
		),
		resizeHandleClassName: classArgType(
			'Class on the resize handle.',
			'Custom Classes'
		),
		panelClassName: classArgType('Class on the dialog.', 'Unstyled'),
		backdropClassName: classArgType('Class on the backdrop.', 'Unstyled'),
	},
	args: {
		title: 'Settings',
		children: <LongBody />,
		footer: CancelAndSave,
		size: 'md',
		side: 'right',
		isResizable: false,
		minWidth: 280,
		maxWidth: 720,
		dismissible: true,
		hasFooter: true,
		unstyled: false,
	},
} satisfies Meta<typeof DrawerTrigger>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Every option is in the Controls panel. The panel slides in and out; pick
 * "Reduced" in the motion toolbar to see it open at once.
 */
export const Default: Story = {};

/** Drag the inner edge, use the arrow keys, click its grip to cycle the widths, double-click to reset. */
export const Resizable: Story = {
	args: { isResizable: true },
};

/** The class props of the drawer; `backdropClassName` is in Unstyled. */
export const CustomClasses: Story = {
	args: {
		isResizable: true,
		panelClassName: 'bg-blue-50 dark:bg-blue-950',
		headerClassName: 'bg-blue-100 dark:bg-blue-900',
		className: 'font-mono',
		footerClassName: 'bg-blue-100 dark:bg-blue-900',
		closeButtonClassName: 'bg-blue-200 dark:bg-blue-800',
		resizeHandleClassName: 'bg-blue-300 dark:bg-blue-700',
	},
};

export const EscapeClosesTheDrawer: Story = {
	...Default,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);
		const trigger = canvas.getByRole('button', { name: 'Open drawer' });

		await step('opens named by its title', async () => {
			await userEvent.click(trigger);
			const dialog = await body.findByRole('dialog', { name: 'Settings' });
			await expectDialogCreatesNoContainingBlock(dialog);
		});

		await step(
			'Escape closes it and returns focus to the trigger',
			async () => {
				await userEvent.keyboard('{Escape}');
				await waitForRemoval(() => body.queryByRole('dialog'));
				await expectFocusOn(trigger);
			}
		);
	},
};

export const Unstyled: Story = {
	args: {
		unstyled: true,
		panelClassName:
			'bg-slate-900 text-slate-100 border-l-4 border-fuchsia-500 p-6',
		backdropClassName: 'bg-fuchsia-950/70',
	},
};

export const UnstyledDrawerOpensAndEscapeCloses: Story = {
	...Unstyled,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await step('opens named by its title', async () => {
			await userEvent.click(
				canvas.getByRole('button', { name: 'Open drawer' })
			);
			const dialog = await body.findByRole('dialog', { name: 'Settings' });
			await expectDialogCreatesNoContainingBlock(dialog);
		});

		await step('Escape closes it', async () => {
			await userEvent.keyboard('{Escape}');
			await waitForRemoval(() => body.queryByRole('dialog'));
		});
	},
};

export const Left: Story = {
	args: { side: 'left' },
};

export const Sizes: Story = {
	args: { children: 'The width is set by the size prop.' },
	render: (args) => (
		<div className="flex gap-3">
			{(['sm', 'md', 'lg'] as const).map((size) => (
				<DrawerTrigger
					key={size}
					{...args}
					size={size}
					title={`Size ${size}`}
				/>
			))}
		</div>
	),
};

export const LargeSizeOpensNamedBySize: Story = {
	...Sizes,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.click(
			canvas.getAllByRole('button', { name: 'Open drawer' })[2]
		);

		await body.findByRole('dialog', { name: 'Size lg' });
	},
};

const DESKTOP_WIDTH_BY_SIZE = {
	sm: '360px',
	md: '420px',
	lg: '520px',
} as const;

async function expectDesktopWidthAfterOpening(
	canvasElement: HTMLElement,
	size: keyof typeof DESKTOP_WIDTH_BY_SIZE
): Promise<void> {
	const canvas = within(canvasElement);
	const body = getPortalScope(canvasElement);

	await userEvent.click(canvas.getByRole('button', { name: 'Open drawer' }));
	const panel = await body.findByRole('dialog', { name: 'Settings' });

	await expect(getComputedStyle(panel).width).toBe(DESKTOP_WIDTH_BY_SIZE[size]);
}

export const SmallWidthWithConsumerUtilities: Story = {
	tags: ['!dev', '!autodocs'],
	args: { size: 'sm', children: 'The width is set by the size prop.' },
	decorators: [consumerUtilitiesDecorator],
	globals: { viewport: { value: 'desktop', isRotated: false } },
	play: ({ canvasElement }) =>
		expectDesktopWidthAfterOpening(canvasElement, 'sm'),
};

export const MediumWidthWithConsumerUtilities: Story = {
	tags: ['!dev', '!autodocs'],
	args: { size: 'md', children: 'The width is set by the size prop.' },
	decorators: [consumerUtilitiesDecorator],
	globals: { viewport: { value: 'desktop', isRotated: false } },
	play: ({ canvasElement }) =>
		expectDesktopWidthAfterOpening(canvasElement, 'md'),
};

export const LargeWidthWithConsumerUtilities: Story = {
	tags: ['!dev', '!autodocs'],
	args: { size: 'lg', children: 'The width is set by the size prop.' },
	decorators: [consumerUtilitiesDecorator],
	globals: { viewport: { value: 'desktop', isRotated: false } },
	play: ({ canvasElement }) =>
		expectDesktopWidthAfterOpening(canvasElement, 'lg'),
};

export const NonDismissible: Story = {
	args: {
		dismissible: false,
		children: 'Use the footer to leave.',
	},
};

export const EscapeDoesNotCloseNonDismissibleDrawer: Story = {
	...NonDismissible,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Open drawer' }));
		const dialog = await body.findByRole('dialog', { name: 'Settings' });
		await waitForDialogOpen(dialog);
		await userEvent.keyboard('{Escape}');
		await waitPastModalExitAnimation();

		await expect(dialog).toHaveAttribute('data-state', 'open');
		await expect(dialog).toBeVisible();
	},
};

function DrawerWithConfirmContent() {
	const handleDiscard = () => {
		void ConfirmModal.call({
			title: 'Discard changes?',
			children: 'Your changes will be lost.',
		});
	};

	return <Button onClick={handleDiscard}>Discard changes…</Button>;
}

export const WithConfirmModal: Story = {
	args: {
		children: <DrawerWithConfirmContent />,
	},
};

export const ConfirmationTakesEscapeFirst: Story = {
	...WithConfirmModal,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement, step }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Open drawer' }));
		const drawer = await body.findByRole('dialog', { name: 'Settings' });
		await waitForDialogOpen(drawer);

		await step('the confirmation takes Escape first', async () => {
			await userEvent.click(
				body.getByRole('button', { name: 'Discard changes…' })
			);
			const confirmation = await body.findByRole('alertdialog', {
				name: 'Discard changes?',
			});
			await waitForDialogOpen(confirmation);
			await userEvent.keyboard('{Escape}');
			await waitForRemoval(() => body.queryByRole('alertdialog'));
			await expect(drawer).toBeVisible();
		});

		await step('focus returns inside the drawer', async () => {
			await expect(drawer.contains(document.activeElement)).toBe(true);
		});
	},
};

const FORM_ID = 'drawer-profile-form';

const ProfileForm = () => (
	<form id={FORM_ID} className="space-y-4" onSubmit={(e) => e.preventDefault()}>
		<Input label="Name" required placeholder="Enter a name" />
		<Input label="Email" type="email" required placeholder="you@example.com" />
	</form>
);

export const WithForm: Story = {
	args: {
		title: 'Profile',
		children: <ProfileForm />,
		footer: (
			<>
				<Button variant="subtle" color="neutral" size="sm">
					Cancel
				</Button>
				<Button size="sm" type="submit" form={FORM_ID}>
					Save
				</Button>
			</>
		),
	},
};

export const WithModalFooter: Story = {
	args: {
		title: 'Profile',
		footer: undefined,
		children: (
			<>
				<ProfileForm />
				<ModalFooter>{CancelAndSave}</ModalFooter>
			</>
		),
	},
};

function NestedDrawers() {
	const [openCount, setOpenCount] = useState(0);
	const closeBoth = () => setOpenCount(0);

	return (
		<main>
			<Button onClick={() => setOpenCount(1)}>Open the first drawer</Button>
			<Drawer title="First" isOpen={openCount > 0} onClose={closeBoth}>
				<Button onClick={() => setOpenCount(2)}>Open the second drawer</Button>
				<Drawer title="Second" isOpen={openCount > 1} onClose={closeBoth}>
					<Button onClick={closeBoth}>Close both</Button>
				</Drawer>
			</Drawer>
		</main>
	);
}

export const NestedDrawersClosedTogetherReturnFocus: Story = {
	tags: ['!dev', '!autodocs'],
	render: () => <NestedDrawers />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);
		const opener = canvas.getByRole('button', {
			name: 'Open the first drawer',
		});

		await userEvent.click(opener);
		await waitForDialogOpen(await body.findByRole('dialog', { name: 'First' }));
		await userEvent.click(
			body.getByRole('button', { name: 'Open the second drawer' })
		);
		await waitForDialogOpen(
			await body.findByRole('dialog', { name: 'Second' })
		);
		await userEvent.click(body.getByRole('button', { name: 'Close both' }));

		await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
		await expectFocusOn(opener);
	},
};

async function expectSliding(panel: HTMLElement): Promise<void> {
	await waitFor(() =>
		expect(
			panel
				.getAnimations()
				.map((animation) =>
					animation instanceof CSSTransition ? animation.transitionProperty : ''
				)
		).toContain('translate')
	);
}

export const SlidesInAndOut: Story = {
	globals: { motion: 'full' },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		await withMotionEnabled(async () => {
			const canvas = within(canvasElement);
			const body = getPortalScope(canvasElement);

			await userEvent.click(
				canvas.getByRole('button', { name: 'Open drawer' })
			);
			const panel = await body.findByRole('dialog', { name: 'Settings' });
			await expectSliding(panel);
			await waitForDialogOpen(panel);

			await userEvent.click(body.getByRole('button', { name: 'Close' }));
			await expectSliding(panel);
			await waitForRemoval(() => body.queryByRole('dialog'));
		});
	},
};

export const NoSlideUnderReducedMotion: Story = {
	globals: { motion: 'reduced' },
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.click(canvas.getByRole('button', { name: 'Open drawer' }));
		const panel = await body.findByRole('dialog', { name: 'Settings' });
		await waitFor(() => expect(panel).toHaveAttribute('data-state', 'open'));
		const translatesWhenClosed: string[] = [];
		const closedObserver = new MutationObserver(() => {
			if (panel.getAttribute('data-state') !== 'closed') return;
			translatesWhenClosed.push(getComputedStyle(panel).translate);
		});
		closedObserver.observe(panel, {
			attributes: true,
			attributeFilter: ['data-state'],
		});
		await userEvent.click(body.getByRole('button', { name: 'Close' }));
		await waitFor(() => expect(translatesWhenClosed).toHaveLength(1));
		closedObserver.disconnect();

		await expect(translatesWhenClosed[0]).not.toContain('100%');
		await expect(translatesWhenClosed[0]).toMatch(/^(none|0px)/);
	},
};
