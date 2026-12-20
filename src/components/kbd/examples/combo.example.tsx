import { Kbd } from '#components/kbd/kbd';

export function ComboExample() {
	return (
		<div className="flex items-center gap-1 text-sm">
			<Kbd>Ctrl</Kbd>
			<span>+</span>
			<Kbd>K</Kbd>
		</div>
	);
}
