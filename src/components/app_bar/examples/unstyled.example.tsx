import { AppBar } from '#components/app_bar/app_bar';

export function UnstyledExample() {
	return (
		<AppBar
			unstyled
			className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-dashed border-gray-400 p-2"
			start="Back"
			title="Dashboard"
			end="Menu"
		/>
	);
}
