import { Input } from '#components/input/input';
import { Kbd } from '#components/kbd/kbd';

export function WithEndExample() {
	return (
		<div className="w-64 max-w-full">
			<Input label="Search" end={<Kbd>Ctrl K</Kbd>} />
		</div>
	);
}
