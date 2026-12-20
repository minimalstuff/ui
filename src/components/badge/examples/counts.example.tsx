import { Badge } from '#components/badge/badge';

const COUNT_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
const COUNTS = [3, 12, 128];

export function CountsExample() {
	return (
		<div className="flex flex-col gap-2">
			{COUNT_SIZES.map((size) => (
				<div key={size} className="flex items-center gap-2">
					{COUNTS.map((count) => (
						<Badge key={count} shape="count" size={size} color="neutral">
							{count}
						</Badge>
					))}
				</div>
			))}
		</div>
	);
}
