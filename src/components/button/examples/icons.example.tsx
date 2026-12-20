import { Button } from '#components/button/button';

export function IconsExample() {
	return (
		<div className="flex flex-wrap items-center gap-3">
			<Button startIcon="i-mdi-plus">New item</Button>
			<Button endIcon="i-mdi-arrow-right" variant="outline" color="neutral">
				Continue
			</Button>
			<Button startIcon="i-mdi-trash-can" color="danger">
				Delete
			</Button>
		</div>
	);
}
