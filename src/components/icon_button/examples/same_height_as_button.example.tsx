import { Button } from '#components/button/button';
import { IconButton } from '#components/icon_button/icon_button';

const SIZES = ['xs', 'sm', 'md', 'lg'] as const;

export function SameHeightAsButtonExample() {
	return (
		<div className="flex flex-col gap-3">
			{SIZES.map((size) => (
				<div key={size} className="flex items-center gap-3">
					<Button size={size} variant="outline" color="neutral">
						{size}
					</Button>
					<IconButton
						icon="i-mdi-cog"
						size={size}
						aria-label={`Settings ${size}`}
					/>
				</div>
			))}
		</div>
	);
}
