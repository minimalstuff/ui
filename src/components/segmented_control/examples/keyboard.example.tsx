import { useState } from 'react';

import { SegmentedControl } from '#components/segmented_control/segmented_control';

const VIEW_OPTIONS = [
	{ value: 'cover', label: 'Cover', icon: 'ms-icon-info' },
	{ value: 'list', label: 'List', icon: 'ms-icon-search' },
	{ value: 'ticket', label: 'Ticket', icon: 'ms-icon-check' },
];

export function KeyboardExample() {
	const [view, setView] = useState('cover');

	return (
		<div className="flex items-center gap-4">
			<button type="button">Before</button>
			<SegmentedControl
				legend="View"
				options={VIEW_OPTIONS}
				value={view}
				onChange={setView}
			/>
			<button type="button">After</button>
		</div>
	);
}
