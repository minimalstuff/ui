import type { Meta, StoryObj } from '@storybook/react-vite';
import { spyOn, userEvent, within } from 'storybook/test';

import { CopyButton } from '#components/copy_button/copy_button';
import { COPY_BUTTON_STATES } from '#components/copy_button/copy_button.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const COPIED_STATE_SELECTOR = '[data-ms-state="copied"]';
const COPIED_INDICATOR_TIMEOUT_MS = 2_000;
function ignoreTimer(): void {}

const meta = {
	title: 'Components/CopyButton/States',
	tags: ['!dev', '!autodocs'],
	beforeEach: () => {
		const writeText = spyOn(
			navigator.clipboard,
			'writeText'
		).mockResolvedValue();
		const originalSetTimeout = globalThis.setTimeout;
		const setTimeoutSpy = spyOn(globalThis, 'setTimeout').mockImplementation(
			(handler, delay) =>
				delay === COPIED_INDICATOR_TIMEOUT_MS
					? originalSetTimeout(ignoreTimer, 0)
					: originalSetTimeout(handler, delay)
		);
		return () => {
			setTimeoutSpy.mockRestore();
			writeText.mockRestore();
		};
	},
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<StatesGallery
			manifest={COPY_BUTTON_STATES}
			render={({ isCopied: _isCopied, ...props }) => (
				<CopyButton value="npm install @minimalstuff/ui" {...props} />
			)}
		/>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, COPY_BUTTON_STATES);
		const copiedState = canvasElement.querySelector<HTMLElement>(
			COPIED_STATE_SELECTOR
		);
		if (!copiedState) throw new Error('The copied state is not rendered');
		await userEvent.click(within(copiedState).getByRole('button'));
	},
};
