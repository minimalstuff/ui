import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';
import { Tooltip } from '#components/tooltip/tooltip';
import {
	expectFocusOn,
	getPortalScope,
	waitForOverlayOpen,
} from '#storybook/play_helpers';

const meta = {
	title: 'Components/Tooltip',
	component: Tooltip,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		content: {
			control: 'text',
			description: 'Content shown inside the tooltip bubble',
		},
		position: {
			control: 'select',
			options: ['top', 'bottom', 'left', 'right'],
		},
		disabled: {
			control: 'boolean',
			description: 'Never show the tooltip',
		},
		showOnClick: {
			control: 'boolean',
			description: 'Show temporaryContent when the trigger is clicked',
		},
		temporaryContent: {
			control: 'text',
			description: 'Content shown for temporaryDuration after a click',
		},
		describeChild: {
			control: 'boolean',
			description:
				'Describe the trigger with the tooltip. Unset: only when the text differs from the trigger name',
		},
		hoverable: {
			control: 'boolean',
			description:
				'Keep the tooltip open while the pointer is on it (WCAG 1.4.13). It then captures the pointer and can block clicks on controls it covers: use it for long content away from other controls',
		},
		portalContainer: {
			control: false,
			description:
				"Element the tooltip is rendered into. Defaults to the trigger's closest landmark or dialog, then document.body",
		},
		radius: {
			control: 'select',
			options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
		},
	},
	args: {
		content: 'Helpful text',
		children: (
			<Button variant="outline" color="neutral">
				Hover me
			</Button>
		),
	},
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Positions: Story = {
	render: () => (
		<div className="flex items-center gap-12 p-12">
			{(['top', 'bottom', 'left', 'right'] as const).map((position) => (
				<Tooltip
					key={position}
					content={`Position: ${position}`}
					position={position}
				>
					<Button variant="outline" color="neutral">
						{position}
					</Button>
				</Tooltip>
			))}
		</div>
	),
};

export const OnIconButton: Story = {
	render: () => (
		<Tooltip content="Delete permanently">
			<IconButton icon="i-mdi-delete" aria-label="Delete" color="danger" />
		</Tooltip>
	),
};

export const FocusShowsTheTooltipAndEscapeHidesIt: Story = {
	...OnIconButton,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);
		const trigger = canvas.getByRole('button', { name: 'Delete' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		const tooltip = await body.findByRole('tooltip');
		await waitForOverlayOpen(tooltip);
		await waitFor(async () => {
			await expect(trigger).toHaveAttribute('aria-describedby', tooltip.id);
		});

		await userEvent.keyboard('{Escape}');
		await waitFor(async () => {
			await expect(body.queryByRole('tooltip')).not.toBeInTheDocument();
		});
		await expectFocusOn(trigger);
	},
};

export const WithOwnDescription: Story = {
	render: () => (
		<div className="flex items-center gap-2">
			<Tooltip content="Delete permanently">
				<IconButton
					icon="i-mdi-delete"
					aria-label="Delete"
					color="danger"
					aria-describedby="delete-hint"
				/>
			</Tooltip>
			<p id="delete-hint">This action cannot be undone</p>
		</div>
	),
};

export const TooltipKeepsTheOwnDescription: Story = {
	...WithOwnDescription,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);
		const trigger = canvas.getByRole('button', { name: 'Delete' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		const tooltip = await body.findByRole('tooltip');
		await waitForOverlayOpen(tooltip);
		await waitFor(async () => {
			const describedBy = trigger.getAttribute('aria-describedby');
			await expect(describedBy).toContain('delete-hint');
			await expect(describedBy).toContain(tooltip.id);
		});

		await userEvent.keyboard('{Escape}');
		await waitFor(async () => {
			await expect(trigger).toHaveAttribute('aria-describedby', 'delete-hint');
		});
	},
};

export const DescribeChild: Story = {
	render: () => (
		<div className="flex items-center gap-4">
			<Tooltip content="Delete">
				<IconButton icon="i-mdi-delete" aria-label="Delete" />
			</Tooltip>
			<Tooltip content="Removes the item permanently">
				<IconButton icon="i-mdi-delete" aria-label="Remove" />
			</Tooltip>
			<Tooltip content="Archive" describeChild>
				<IconButton icon="i-mdi-archive" aria-label="Archive" />
			</Tooltip>
		</div>
	),
};

export const TooltipDescribesTheButtonOnlyWhenTextDiffersFromItsName: Story = {
	...DescribeChild,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.tab();
		const sameName = canvas.getByRole('button', { name: 'Delete' });
		await expectFocusOn(sameName);
		await body.findByRole('tooltip', { name: 'Delete' });
		await expect(sameName).not.toHaveAttribute('aria-describedby');

		await userEvent.tab();
		const differentName = canvas.getByRole('button', { name: 'Remove' });
		await expectFocusOn(differentName);
		const tooltip = await body.findByRole('tooltip', {
			name: 'Removes the item permanently',
		});
		await waitFor(async () => {
			await expect(body.getAllByRole('tooltip')).toHaveLength(1);
			await expect(differentName).toHaveAttribute(
				'aria-describedby',
				tooltip.id
			);
		});
	},
};

export const Hoverable: Story = {
	args: {
		hoverable: true,
		position: 'bottom',
		content:
			'Hoverable: the pointer can move onto this long text without closing it, so it can be read with a magnifier. It captures the pointer, so keep it away from other controls.',
	},
};

export const InsideLandmark: Story = {
	render: () => (
		<main aria-label="Content" className="p-12">
			<Tooltip content="Removes the item permanently">
				<IconButton icon="i-mdi-delete" aria-label="Delete" color="danger" />
			</Tooltip>
		</main>
	),
};

export const TooltipRendersInsideTheLandmark: Story = {
	...InsideLandmark,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.tab();
		await expectFocusOn(canvas.getByRole('button', { name: 'Delete' }));

		const tooltip = await body.findByRole('tooltip');
		await expect(canvas.getByRole('main')).toContainElement(tooltip);
	},
};

export const ClickToCopy: Story = {
	render: () => (
		<Tooltip
			content="Click to copy"
			temporaryContent="Copied!"
			showOnClick
			position="bottom"
		>
			<IconButton icon="i-mdi-content-copy" aria-label="Copy link" />
		</Tooltip>
	),
};

export const EnterShowsTheCopiedStatus: Story = {
	...ClickToCopy,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);
		const trigger = canvas.getByRole('button', { name: 'Copy link' });

		await userEvent.tab();
		await expectFocusOn(trigger);

		await userEvent.keyboard('{Enter}');
		await waitFor(async () => {
			await expect(body.getByRole('status')).toHaveTextContent('Copied!');
		});
	},
};

export const Disabled: Story = {
	render: () => (
		<Tooltip content="You will never see this" disabled>
			<Button variant="outline" color="neutral">
				Hover me
			</Button>
		</Tooltip>
	),
};

export const Unstyled: Story = {
	render: () => (
		<Tooltip
			content="Delete permanently"
			unstyled
			panelClassName="rounded-md border border-indigo-300 bg-indigo-50 px-2 py-1 text-xs text-indigo-950"
		>
			<Button variant="outline" color="neutral">
				Hover me
			</Button>
		</Tooltip>
	),
};

export const UnstyledTooltipAppliesItsOwnClasses: Story = {
	...Unstyled,
	tags: ['!dev', '!autodocs'],
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const body = getPortalScope(canvasElement);

		await userEvent.hover(canvas.getByRole('button', { name: 'Hover me' }));

		const tooltip = await body.findByRole('tooltip');
		await expect(tooltip).toHaveTextContent('Delete permanently');
		await expect(tooltip).toHaveClass('bg-indigo-50');
	},
};
