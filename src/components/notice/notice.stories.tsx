import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState, type CSSProperties } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Button } from '#components/button/button';
import { Notice } from '#components/notice/notice';

const RADIUS_OPTIONS = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const;

const meta = {
	title: 'Components/Notice',
	component: Notice,
	parameters: { layout: 'centered' },
	tags: ['autodocs'],
	argTypes: {
		tone: {
			control: 'select',
			options: ['info', 'success', 'warning', 'danger'],
		},
		radius: { control: 'select', options: RADIUS_OPTIONS },
		as: { control: 'select', options: ['div', 'output', 'section'] },
		role: {
			control: 'select',
			options: [undefined, 'status', 'alert', 'note'],
		},
		icon: { control: 'text' },
		unstyled: { control: 'boolean' },
	},
	args: {
		children: '3 suggestions are waiting for your review.',
	},
	decorators: [
		(Story) => (
			<div className="w-[36rem] max-w-full">
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Notice>;

export default meta;

type Story = StoryObj<typeof meta>;

const reviewButton = (
	<Button size="sm" variant="outline" color="neutral">
		Review
	</Button>
);

export const Default: Story = {};

export const Tones: Story = {
	render: () => (
		<div className="flex flex-col gap-3">
			<Notice tone="info" actions={reviewButton}>
				3 suggestions are waiting for your review.
			</Notice>
			<Notice tone="success">Back online, your changes are being sent.</Notice>
			<Notice tone="warning" actions={reviewButton}>
				2 changes need your attention before they are published.
			</Notice>
			<Notice tone="danger">2 changes failed.</Notice>
		</div>
	),
};

export const CustomColour: Story = {
	render: () => (
		<Notice
			icon="ms-icon-help"
			actions={reviewButton}
			style={
				{ '--ms-notice-color': 'light-dark(#0f766e, #5eead4)' } as CSSProperties
			}
		>
			3 suggestions from your assistant are waiting.
		</Notice>
	),
};

export const Narrow: Story = {
	render: () => (
		<div className="w-72">
			<Notice tone="warning" actions={reviewButton} onDismiss={() => undefined}>
				2 changes need your attention before they are published.
			</Notice>
		</div>
	),
};

function Dismissible() {
	const [isOpen, setIsOpen] = useState(true);
	const showButtonRef = useRef<HTMLButtonElement>(null);

	const dismiss = () => {
		setIsOpen(false);
		showButtonRef.current?.focus();
	};

	return (
		<div className="flex flex-col items-start gap-3">
			<Button ref={showButtonRef} onClick={() => setIsOpen(true)}>
				Show the notice
			</Button>
			<Notice as="output" onDismiss={dismiss} dismissLabel="Dismiss">
				{isOpen ? 'You are offline.' : null}
			</Notice>
		</div>
	);
}

export const AnnouncedAndDismissible: Story = {
	render: () => <Dismissible />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const region = canvas.getByRole('status');

		await userEvent.click(canvas.getByRole('button', { name: 'Dismiss' }));
		await expect(region).toBeEmptyDOMElement();
		await expect(
			canvas.getByRole('button', { name: 'Show the notice' })
		).toHaveFocus();

		await userEvent.click(
			canvas.getByRole('button', { name: 'Show the notice' })
		);
		await expect(canvas.getByRole('status')).toBe(region);
		await expect(region).toHaveTextContent('You are offline.');
	},
};

export const Unstyled: Story = {
	args: { unstyled: true, icon: 'ms-icon-info' },
};
