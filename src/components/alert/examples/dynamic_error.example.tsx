import { useRef, useState } from 'react';

import { Alert } from '#components/alert/alert';
import { Button } from '#components/button/button';

export function DynamicErrorExample() {
	const [hasError, setHasError] = useState(false);
	const saveButtonReference = useRef<HTMLButtonElement>(null);

	const retry = () => {
		setHasError(false);
		saveButtonReference.current?.focus();
	};

	return (
		<div className="flex flex-col gap-3">
			<Button ref={saveButtonReference} onClick={() => setHasError(true)}>
				Save
			</Button>
			{hasError && (
				<Alert
					tone="danger"
					role="alert"
					title="Could not save"
					actions={
						<Button size="sm" variant="outline" color="danger" onClick={retry}>
							Retry
						</Button>
					}
				>
					The server did not answer. Check your connection.
				</Alert>
			)}
		</div>
	);
}
