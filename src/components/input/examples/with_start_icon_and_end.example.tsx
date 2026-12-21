import { Input } from '#components/input/input';
import { Kbd } from '#components/kbd/kbd';

export function WithStartIconAndEndExample() {
	return (
		<div className="w-64 max-w-full">
			<Input
				label="Search"
				startIcon="ms-icon-search"
				end={<Kbd>Ctrl K</Kbd>}
			/>
		</div>
	);
}
