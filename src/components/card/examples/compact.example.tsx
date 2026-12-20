import { Card } from '#components/card/card';

export function CompactExample() {
	return (
		<Card
			title="Email address"
			headingLevel={4}
			description="The address you sign in with, and where recovery links go."
			titleSize="sm"
			padding="sm"
		>
			<p className="text-sm">sonny@example.com</p>
		</Card>
	);
}
