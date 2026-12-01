import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { Button } from '#components/button/button';
import { Popover } from '#components/popover/popover';
import { POPOVER_STATES } from '#components/popover/popover.states';
import { RadioOptions } from '#components/radio_options/radio_options';
import { waitForOverlayOpen } from '#storybook/play_helpers';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const PANEL_SELECTOR = '[role="dialog"][data-state]';
const PANEL_SLOT_SIZE_CLASS_NAME = 'min-h-56 min-w-56';
const ORDER_OPTIONS = ['Newest', 'Oldest', 'Most popular'];

const meta = {
	title: 'Components/Popover/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

async function expectEveryPopoverOpen(canvasElement: Element): Promise<void> {
	await waitFor(
		async () => {
			const panels =
				canvasElement.ownerDocument.querySelectorAll<HTMLElement>(
					PANEL_SELECTOR
				);
			await expect(panels).toHaveLength(POPOVER_STATES.states.length);
		},
		{ timeout: 10_000 }
	);
	const panels = Array.from(
		canvasElement.ownerDocument.querySelectorAll<HTMLElement>(PANEL_SELECTOR)
	);
	await Promise.all(panels.map(waitForOverlayOpen));
}

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={POPOVER_STATES}
			render={(props) => (
				<div className={PANEL_SLOT_SIZE_CLASS_NAME}>
					<Popover
						{...props}
						isOpen
						aria-label="Display options"
						trigger={<Button>Display</Button>}
					>
						<RadioOptions
							label="Order"
							options={ORDER_OPTIONS}
							defaultValue="Newest"
						/>
					</Popover>
				</div>
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectEveryPopoverOpen(canvasElement);
		await expectStatesRendered(canvasElement, POPOVER_STATES);
	},
};
