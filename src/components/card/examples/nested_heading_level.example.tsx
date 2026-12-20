import { Card } from '#components/card/card';

export function NestedHeadingLevelExample() {
	return (
		<Card
			title="Import"
			description="Sits under an existing section heading."
			headingLevel={4}
		>
			<p className="text-sm">sonny@example.com</p>
		</Card>
	);
}
