import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { Button } from '#components/button/button';
import { Tooltip } from '#components/tooltip/tooltip';
import { TOOLTIP_STATES } from '#components/tooltip/tooltip.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const TRIGGER_SELECTOR = '[data-ms-slot="tooltip"]';
const OPEN_TOOLTIP_SELECTOR = '[role="tooltip"][data-state="open"]';
const TOOLTIPS_OPEN_TIMEOUT_MS = 10_000;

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
