import { IconButton } from '#components/icon_button/icon_button';
import { Toolbar } from '#components/toolbar/toolbar';

export function UnstyledExample() {
	return (
		<Toolbar
			aria-label="Formatting"
			unstyled
			className="flex gap-4 rounded border border-dashed border-gray-400 p-2"
		>
			<IconButton icon="i-mdi-format-bold" aria-label="Bold" />
			<IconButton icon="i-mdi-format-italic" aria-label="Italic" />
			<IconButton icon="i-mdi-format-underline" aria-label="Underline" />
		</Toolbar>
	);
}
