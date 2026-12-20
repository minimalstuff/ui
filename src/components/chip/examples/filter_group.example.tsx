import { useState } from 'react';

import { Chip } from '#components/chip/chip';

const GENRES = [
	{ name: 'Action', count: 42 },
	{ name: 'Comedy', count: 17 },
	{ name: 'Drama', count: 9 },
];

export function FilterGroupExample() {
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
