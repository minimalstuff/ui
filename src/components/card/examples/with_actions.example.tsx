import { Button } from '#components/button/button';
import { Card } from '#components/card/card';

export function WithActionsExample() {
	return (
		<Card
			title="API tokens"
			headingLevel={4}
			actions={
				<Button variant="outline" color="neutral" size="sm">
					Create token
				</Button>
			}
		>
			<p className="text-sm">No token yet.</p>
		</Card>
	);
}
