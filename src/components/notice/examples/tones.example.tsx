import { Button } from '#components/button/button';
import { Notice } from '#components/notice/notice';

export function TonesExample() {
	const reviewButton = (
		<Button size="sm" variant="outline" color="neutral">
			Review
		</Button>
	);

	return (
		<div className="flex flex-col gap-3">
			<Notice tone="info" actions={reviewButton}>
				3 suggestions are waiting for your review.
			</Notice>
			<Notice tone="success">Back online, your changes are being sent.</Notice>
			<Notice tone="warning" actions={reviewButton}>
				2 changes need your attention before they are published.
			</Notice>
			<Notice tone="danger">2 changes failed.</Notice>
		</div>
	);
}
