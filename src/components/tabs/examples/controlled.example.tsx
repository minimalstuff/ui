import { useState } from 'react';

import { PanelText } from '#components/tabs/examples/panel_text.example';
import { Tabs } from '#components/tabs/tabs';

const ITEMS = [
	{
		slug: 'overview',
		title: 'Overview',
		content: <PanelText text="Overview content." />,
	},
	{
		slug: 'settings',
		title: 'Settings',
		content: <PanelText text="Settings content." />,
	},
	{
		slug: 'billing',
		title: 'Billing',
		content: <PanelText text="Billing content." />,
	},
];

export function ControlledExample() {
	const [currentSlug, setCurrentSlug] = useState('overview');
	const value = Math.max(
		0,
		ITEMS.findIndex((item) => item.slug === currentSlug)
	);

	return (
		<div className="w-96">
			<Tabs
				aria-label="Controlled tabs"
				items={ITEMS}
				value={value}
				onChange={(index) => setCurrentSlug(ITEMS[index].slug)}
			/>
			<p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
				?tab={currentSlug}
			</p>
		</div>
	);
}
