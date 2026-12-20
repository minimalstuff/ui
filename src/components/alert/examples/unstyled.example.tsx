import { Alert } from '#components/alert/alert';

export function UnstyledExample() {
	return (
		<Alert unstyled title="Heads up" onDismiss={() => undefined}>
			Your changes are saved automatically.
		</Alert>
	);
}
