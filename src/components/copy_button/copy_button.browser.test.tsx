import { render, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { copyButtonDocs } from '#components/copy_button/copy_button.docs';
import { StatesGallery } from '#testing/states/states_gallery.tsx';

const COPIED_INDICATOR_TIMEOUT_MS = 2_000;
const IMMEDIATELY = 0;

function holdCopiedIndicator(): void {
	const originalSetTimeout = globalThis.setTimeout;
	vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
	vi.spyOn(globalThis, 'setTimeout').mockImplementation(((
		handler: TimerHandler,
		delay?: number,
		...args: unknown[]
	) =>
		delay === COPIED_INDICATOR_TIMEOUT_MS
			? originalSetTimeout(() => undefined, IMMEDIATELY)
			: originalSetTimeout(handler, delay, ...args)) as typeof setTimeout);
}

describe('CopyButton', () => {
	beforeEach(holdCopiedIndicator);

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('should announce the copy and keep the indicator of the copied state once its button is clicked', async () => {
		const { container } = render(
			<StatesGallery
				manifest={copyButtonDocs.states}
				render={copyButtonDocs.render}
			/>
		);
		const copiedState = container.querySelector<HTMLElement>(
			'[data-ms-state="copied"]'
		);
		if (!copiedState) throw new Error('The copied state is not rendered');

		await userEvent.click(within(copiedState).getByRole('button'));

		await waitFor(() => {
			expect(within(copiedState).getByRole('status')).not.toBeEmptyDOMElement();
		});
	});
});
