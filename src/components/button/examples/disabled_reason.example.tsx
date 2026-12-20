import { useState } from 'react';

import { Button } from '#components/button/button';
import { Input } from '#components/input/input';

export function DisabledReasonExample() {
	const [host, setHost] = useState('');

	return (
		<div className="flex flex-col items-start gap-3">
			<Input
				label="Host"
				value={host}
				onChange={(event) => setHost(event.target.value)}
			/>
			<Button disabledReason={host ? '' : 'Fill in the host before saving'}>
				Save
			</Button>
		</div>
	);
}
