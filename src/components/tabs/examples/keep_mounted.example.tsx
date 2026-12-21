import { Input } from '#components/input/input';
import { Tabs } from '#components/tabs/tabs';

const ITEMS = [
	{ title: 'Profile', content: <Input label="Name" defaultValue="" /> },
	{ title: 'Network', content: <Input label="Host" defaultValue="" /> },
];

export function KeepMountedExample() {
	return (
		<div className="w-96">
			<Tabs aria-label="Kept mounted tabs" keepMounted items={ITEMS} />
		</div>
	);
}
