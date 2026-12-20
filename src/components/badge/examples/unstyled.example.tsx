import { Badge } from '#components/badge/badge';

export function UnstyledExample() {
	return (
		<Badge
			unstyled
			className="gap-1 rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-800"
		>
			Custom badge
		</Badge>
	);
}
