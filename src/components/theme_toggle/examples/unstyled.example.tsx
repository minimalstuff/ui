import { ThemeToggle } from '#components/theme_toggle/theme_toggle';

export function UnstyledExample() {
	return (
		<div className="inline-flex rounded-full bg-gray-900 p-2 text-white">
			<ThemeToggle unstyled />
		</div>
	);
}
