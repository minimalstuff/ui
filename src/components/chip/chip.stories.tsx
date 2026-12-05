import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { Chip } from '#components/chip/chip';

const meta = {
	title: 'Components/Chip',
	component: Chip,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		pressed: { control: 'boolean' },
		size: { control: 'select', options: ['xs', 'sm', 'md', 'lg'] },
		unstyled: { control: 'boolean', description: 'Strip built-in styling' },
	},
	args: {
		pressed: false,
		children: 'Action',
	},
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Pressed: Story = {
	args: { pressed: true, badge: 42 },
};

const GENRES = [
	{ name: 'Action', count: 42 },
	{ name: 'Comedy', count: 17 },
	{ name: 'Drama', count: 9 },
];

function GenreFilters() {
	const [selectedGenres, setSelectedGenres] = useState<readonly string[]>([
		'Action',
	]);

	const toggleGenre = (genre: string) => {
		setSelectedGenres((current) =>
			current.includes(genre)
				? current.filter((candidate) => candidate !== genre)
				: [...current, genre]
		);
	};

	return (
		<fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
			<legend className="mb-2 text-sm font-medium">Genres</legend>
			{GENRES.map((genre) => (
				<Chip
					key={genre.name}
					pressed={selectedGenres.includes(genre.name)}
					badge={genre.count}
					onClick={() => toggleGenre(genre.name)}
				>
					{genre.name}
				</Chip>
			))}
		</fieldset>
	);
}

export const FilterGroup: Story = {
	render: () => <GenreFilters />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const comedy = canvas.getByRole('button', { name: 'Comedy 17' });

		await userEvent.click(comedy);

		await expect(comedy).toHaveAttribute('aria-pressed', 'true');
		await expect(comedy.getBoundingClientRect().height).toBeGreaterThanOrEqual(
			24
		);
	},
};

export const AllSizes: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			{(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
				<Chip key={size} size={size} pressed badge={12}>
					{size}
				</Chip>
			))}
		</div>
	),
};

export const Unstyled: Story = {
	args: { unstyled: true, className: 'underline' },
};
