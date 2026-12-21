import { Input } from '#components/input/input';

const SEARCH_ICON = (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
		<circle cx="11" cy="11" r="7" />
		<path d="m20 20-4-4" />
	</svg>
);

export function WithStartIconAsSvgExample() {
	return (
		<div className="w-64 max-w-full">
			<Input label="Search" startIcon={SEARCH_ICON} />
		</div>
	);
}
