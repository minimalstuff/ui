import { Button } from '#components/button/button';
import { Notice } from '#components/notice/notice';

export function NarrowExample() {
	return (
		<div className="w-72">
			<Notice
				tone="warning"
				onDismiss={() => undefined}
				actions={
					<Button size="sm" variant="outline" color="neutral">
						Review
					</Button>
				}
			>
				2 changes need your attention before they are published.
			</Notice>
		</div>
	);
}
