import { AppBar } from '#components/app_bar/app_bar';
import { ThemeToggle } from '#components/theme_toggle/theme_toggle';

export function WithHomeLinkExample() {
	return (
		<AppBar
			start={
				<a href="/" className="font-medium hover:underline">
					Home
				</a>
			}
			title="Dashboard"
			end={<ThemeToggle size="sm" />}
		/>
	);
}
