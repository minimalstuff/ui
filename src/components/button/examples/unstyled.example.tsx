import { Button } from '#components/button/button';

export function UnstyledExample() {
	return (
		<Button
			unstyled
			className="rounded-full bg-fuchsia-700 px-4 py-2 text-white hover:bg-fuchsia-800"
		>
			Bring your own styles
		</Button>
	);
}
