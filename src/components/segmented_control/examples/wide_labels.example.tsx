import { useState } from 'react';

import { SegmentedControl } from '#components/segmented_control/segmented_control';

const VIEW_OPTIONS = [
	{ value: 'cover', label: 'Cover', icon: 'ms-icon-info' },
	{ value: 'list', label: 'List', icon: 'ms-icon-search' },
	{ value: 'ticket', label: 'Ticket', icon: 'ms-icon-check' },
];

export function WideLabelsExample() {
	const [view, setView] = useState('cover');

	return (
		<SegmentedControl
			legend="View"
			labelVisibility="wide"
			options={VIEW_OPTIONS}
			value={view}
			onChange={setView}
		/>
	);
}
