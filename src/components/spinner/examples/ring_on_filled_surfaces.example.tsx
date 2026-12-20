import { Badge } from '#components/badge/badge';
import { Button } from '#components/button/button';
import { Spinner } from '#components/spinner/spinner';

export function RingOnFilledSurfacesExample() {
	const spinner = <Spinner decorative shape="ring" size="xs" />;

	return (
		<div className="flex items-center gap-4">
			<Button>
				{spinner}
				Saving
			</Button>
			<a className="flex items-center gap-2" href="#status">
				{spinner}
				Status
			</a>
			<Badge variant="solid">
				{spinner}
				Syncing
			</Badge>
		</div>
	);
}
