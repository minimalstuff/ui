import { useState } from 'react';

import { Button } from '#components/button/button';
import { FilterContent } from '#components/popover/examples/filter_content.example';
import {
	Popover,
	type PopoverOpenChangeDetails,
} from '#components/popover/popover';

export function ControlledExample() {
	const [isOpen, setIsOpen] = useState(false);
	const [log, setLog] = useState<string[]>([]);

	const handleOpenChange = (
		next: boolean,
		details: PopoverOpenChangeDetails
	) => {
		setIsOpen(next);
		setLog((previous) => [
			...previous,
			`onOpenChange(${next}, ${details.reason})`,
		]);
	};

	return (
		<div className="flex flex-col gap-3">
			<Popover
				aria-label="Display options"
				trigger={<Button>Display</Button>}
				isOpen={isOpen}
				onOpenChange={handleOpenChange}
			>
				<FilterContent />
			</Popover>
			<pre role="log" aria-label="Event log">
				{log.join('\n')}
			</pre>
		</div>
	);
}
