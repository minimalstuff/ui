import { Avatar } from '#components/avatar/avatar';

export function NextToNameExample() {
	return (
		<div className="flex items-center gap-3 text-sm">
			<Avatar name="Sonny Dev" decorative />
			<span>Sonny Dev</span>
		</div>
	);
}
