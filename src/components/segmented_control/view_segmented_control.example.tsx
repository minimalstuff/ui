import { useState } from 'react';

import { SegmentedControl } from '#components/segmented_control/segmented_control';
import type { SegmentedControlDefaults } from '#components/segmented_control/segmented_control';

type ViewSegmentedControlProps = SegmentedControlDefaults & {
	/** A state of the manifest: the options draw an icon. */
	hasIcons?: boolean;
	hideLegend?: boolean;
	disabled?: boolean;
	/** A state of the manifest: the second option is disabled. */
	hasDisabledOption?: boolean;
};

/** The control the docs page renders: it keeps its own selection, as the group is always controlled. */
export function ViewSegmentedControl({
	hasIcons,
	hasDisabledOption,
	...props
}: Readonly<ViewSegmentedControlProps>) {
	const [view, setView] = useState('cover');

	return (
		<SegmentedControl
			legend="View"
			{...props}
			value={view}
			onChange={setView}
			options={[
				{
					value: 'cover',
					label: 'Cover',
					icon: hasIcons ? 'ms-icon-info' : undefined,
				},
				{
					value: 'list',
					label: 'List',
					icon: hasIcons ? 'ms-icon-search' : undefined,
					disabled: hasDisabledOption,
				},
			]}
		/>
	);
}
