import { useState } from 'react';
import type { ChangeEvent } from 'react';

import { Input } from '#components/input/input';

export function ControlledCharacterCountExample() {
	const [bio, setBio] = useState('Hello world');

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setBio(event.target.value);
	};

	return (
		<div className="w-80 max-w-full">
			<Input
				label="Bio"
				placeholder="Max 140 characters"
				showCharCount
				maxLength={140}
				value={bio}
				onChange={handleChange}
			/>
		</div>
	);
}
