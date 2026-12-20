import { Alert } from '#components/alert/alert';

export function TonesExample() {
	return (
		<div className="flex flex-col gap-3">
			<Alert tone="info" title="Information">
				A new version is available.
			</Alert>
			<Alert tone="success" title="Success">
				Your profile has been updated.
			</Alert>
			<Alert tone="warning" title="Warning">
				Your trial ends in 3 days.
			</Alert>
			<Alert tone="danger" title="Error">
				The payment could not be processed.
			</Alert>
		</div>
	);
}
