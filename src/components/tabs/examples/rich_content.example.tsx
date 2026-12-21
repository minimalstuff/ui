import { Tabs } from '#components/tabs/tabs';

const ITEMS = [
	{
		title: 'Summary',
		content: (
			<div>
				<h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
					Summary
				</h3>
				<p className="text-gray-600 dark:text-gray-400">
					This panel can contain any React content: lists, forms, or components.
				</p>
			</div>
		),
	},
	{
		title: 'Details',
		content: (
			<ul className="list-inside list-disc space-y-1 text-sm text-gray-700 dark:text-gray-300">
				<li>Detail one</li>
				<li>Detail two</li>
				<li>Detail three</li>
			</ul>
		),
	},
];

export function RichContentExample() {
	return (
		<div className="w-96">
			<Tabs aria-label="Rich content tabs" items={ITEMS} />
		</div>
	);
}
