import { AppBar } from '#components/app_bar/app_bar';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';

export function StackedBelowMdExample() {
	return (
		<AppBar
			stackBelow="md"
			size="md"
			start={
				<a href="/" className="font-medium hover:underline">
					Home
				</a>
			}
			title="Dashboard"
			end={<ThemeToggle size="md" />}
		/>
	);
}
