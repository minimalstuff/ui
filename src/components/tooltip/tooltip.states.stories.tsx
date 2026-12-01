import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';

import { Button } from '#components/button/button';
import { Tooltip } from '#components/tooltip/tooltip';
import { TOOLTIP_STATES } from '#components/tooltip/tooltip.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { HoldExitStyle } from '#storybook/states/hold_exit_style';
import { StatesGallery } from '#storybook/states/states_gallery';

const TRIGGER_SELECTOR = '[data-ms-slot="tooltip"]';
const OPEN_TOOLTIP_SELECTOR = '[role="tooltip"][data-state="open"]';
const TOOLTIPS_OPEN_TIMEOUT_MS = 10_000;
const CLOSED_TOOLTIP_SELECTOR = '[role=tooltip][data-state=closed]';
const CLOSING_POSITIONS = ['top', 'bottom', 'left', 'right'] as const;

const meta = {
	title: 'Components/Tooltip/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<div className="p-16">
			<StatesGallery
				manifest={TOOLTIP_STATES}
				render={(props) => (
					<Tooltip {...props} content="Tooltip text">
						<Button>Trigger</Button>
					</Tooltip>
				)}
			/>
		</div>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, TOOLTIP_STATES);
		const triggers = canvasElement.querySelectorAll(TRIGGER_SELECTOR);
		triggers.forEach((trigger) =>
			trigger.dispatchEvent(
				new PointerEvent('pointerover', {
					bubbles: true,
					pointerType: 'mouse',
				})
			)
		);
		await waitFor(
			() =>
				expect(
					canvasElement.ownerDocument.querySelectorAll(OPEN_TOOLTIP_SELECTOR)
				).toHaveLength(TOOLTIP_STATES.states.length),
			{ timeout: TOOLTIPS_OPEN_TIMEOUT_MS }
		);
	},
};

async function hoverThenLeave(trigger: HTMLElement): Promise<void> {
	await userEvent.hover(trigger);
	await waitFor(
		() =>
			expect(
				trigger.ownerDocument.querySelector(OPEN_TOOLTIP_SELECTOR)
			).not.toBeNull(),
		{ timeout: TOOLTIPS_OPEN_TIMEOUT_MS }
	);
	await userEvent.unhover(trigger);
	await waitFor(() =>
		expect(
			trigger.ownerDocument.querySelector(CLOSED_TOOLTIP_SELECTOR)
		).not.toBeNull()
	);
}

export const Closing: Story = {
	parameters: {
		styleCheck: {
			conditions: [{ motion: 'reduce' }, { motion: 'no-preference' }],
		},
	},
	render: () => (
		<div className="flex flex-wrap gap-32 p-32">
			<HoldExitStyle selector={CLOSED_TOOLTIP_SELECTOR} />
			{CLOSING_POSITIONS.map((position) => (
				<Tooltip key={position} position={position} content="Tooltip text">
					<Button>{position}</Button>
				</Tooltip>
			))}
		</div>
	),
	play: async ({ canvasElement }) => {
		const triggers = Array.from(
			canvasElement.querySelectorAll<HTMLElement>(TRIGGER_SELECTOR)
		);
		for (const trigger of triggers) {
			// oxlint-disable-next-line no-await-in-loop -- the pointer visits one trigger at a time
			await hoverThenLeave(trigger);
		}
		await waitFor(() =>
			expect(
				canvasElement.ownerDocument.querySelectorAll(CLOSED_TOOLTIP_SELECTOR)
			).toHaveLength(CLOSING_POSITIONS.length)
		);
	},
};
