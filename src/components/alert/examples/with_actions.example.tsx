import { Alert } from '#components/alert/alert';
import { Button } from '#components/button/button';

export function WithActionsExample() {
	return (
		<Alert
			title="Install the app"
			actions={
				<>
					<Button size="sm" variant="solid" color="info">
						Install
					</Button>
					<Button size="sm" variant="outline" color="info">
						Later
					</Button>
				</>
			}
		>
			Add it to your home screen to use it offline.
		</Alert>
	);
}
