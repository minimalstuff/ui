import { Alert } from '#components/alert/alert';

export function LongTextExample() {
	return (
		<div className="w-96 max-w-full">
			<Alert
				tone="danger"
				title="Verylongtitlewithoutanyspacesthatmustwrapinsidethealertbox"
				onDismiss={() => undefined}
			>
				This message is long on purpose so that it wraps over several lines
				while the icon and the close button stay aligned at the top of the
				alert. Averyveryverylongunbrokenwordtoprovethatnothingoverflowstherow.
			</Alert>
		</div>
	);
}
