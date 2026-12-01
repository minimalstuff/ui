import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { expect, waitFor } from 'storybook/test';

import { toast } from '#components/toast/toast';
import { Toaster } from '#components/toast/toaster';
import { TOASTER_STATES } from '#components/toast/toaster.states';
import { expectStatesRendered } from '#storybook/states/expect_states_rendered.ts';
import { StatesGallery } from '#storybook/states/states_gallery';

const TOASTS_OPEN_TIMEOUT_MS = 10_000;
const PERSISTENT_DURATION = 0;
const TIMED_DURATION_MS = 600_000;

type ToasterStateProps = (typeof TOASTER_STATES.states)[number]['props'];

function ignoreAction(): void {}

function ShownToast({ state }: Readonly<{ state: ToasterStateProps }>) {
	useEffect(() => {
		const {
			tone,
			hasDescription = false,
			hasAction = false,
			isPersistent = false,
		} = state;
		toast[tone](`Toast ${tone}`, {
			description: hasDescription ? 'More about this toast.' : undefined,
			action: hasAction ? { label: 'Undo', onClick: ignoreAction } : undefined,
			duration: isPersistent ? PERSISTENT_DURATION : TIMED_DURATION_MS,
		});
	}, [state]);

	return <span className="text-xs">shows a toast</span>;
}

const meta = {
	title: 'Components/Toaster/States',
	tags: ['!dev', '!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: () => (
		<>
			<StatesGallery
				manifest={TOASTER_STATES}
				render={(state) => <ShownToast state={state} />}
			/>
			<Toaster />
		</>
	),
	play: async ({ canvasElement }) => {
		await expectStatesRendered(canvasElement, TOASTER_STATES);
		await waitFor(
			() =>
				expect(
					document.querySelectorAll('[data-ms-toast-id][data-state="open"]')
				).toHaveLength(TOASTER_STATES.states.length),
			{ timeout: TOASTS_OPEN_TIMEOUT_MS }
		);
	},
};
