import { type SubmitEvent, useEffect, useState } from 'react';

import { Button } from '#components/button/button';

const FAKE_REQUEST_MS = 2000;

export function FormSubmitExample() {
	const [isSaving, setIsSaving] = useState(false);

	useEffect(() => {
		if (!isSaving) return;
		const timer = setTimeout(() => setIsSaving(false), FAKE_REQUEST_MS);
		return () => clearTimeout(timer);
	}, [isSaving]);

	const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		setIsSaving(true);
	};

	return (
		<form onSubmit={handleSubmit}>
			<Button type="submit" loading={isSaving}>
				Save changes
			</Button>
		</form>
	);
}
