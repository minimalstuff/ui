import { type SyntheticEvent, useState } from 'react';

import { Combobox } from '#components/combobox/combobox';
import { FRUIT_OPTIONS } from '#components/combobox/examples/combobox_fixtures';

export function InFormExample() {
	const [isSubmitted, setIsSubmitted] = useState(false);

	const handleSubmit = (
		event: SyntheticEvent<HTMLFormElement, SubmitEvent>
	) => {
		event.preventDefault();
		setIsSubmitted(true);
	};

	return (
		<form className="w-80 max-w-full" onSubmit={handleSubmit}>
			<Combobox label="Fruit" options={FRUIT_OPTIONS} />
			<button type="submit" className="mt-4">
				Submit
			</button>
			{isSubmitted && <p role="status">Submitted</p>}
		</form>
	);
}
