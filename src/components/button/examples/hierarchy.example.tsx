import { Button } from '#components/button/button';

export function HierarchyExample() {
	return (
		<div className="flex flex-col items-start gap-4">
			<div role="group" aria-label="Dialog actions" className="flex gap-2">
				<Button variant="subtle" color="neutral">
					Cancel
				</Button>
				<Button>Save</Button>
			</div>
			<div role="group" aria-label="Row actions" className="flex gap-1">
				<Button variant="ghost" color="neutral" size="sm">
					Edit
				</Button>
				<Button variant="ghost" color="neutral" size="sm">
					Duplicate
				</Button>
			</div>
		</div>
	);
}
