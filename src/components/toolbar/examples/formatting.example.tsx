import { IconButton } from '#components/icon_button/icon_button';
import { Toolbar } from '#components/toolbar/toolbar';
import type { ToolbarProps } from '#components/toolbar/toolbar';

type FormattingExampleProps = Pick<ToolbarProps, 'orientation'> & {
	isItalicDisabled?: boolean;
};

export function FormattingExample({
	orientation,
	isItalicDisabled = false,
}: Readonly<FormattingExampleProps>) {
	return (
		<Toolbar aria-label="Formatting" orientation={orientation}>
			<IconButton icon="i-mdi-format-bold" aria-label="Bold" />
			<IconButton
				icon="i-mdi-format-italic"
				aria-label="Italic"
				disabled={isItalicDisabled}
			/>
			<IconButton icon="i-mdi-format-underline" aria-label="Underline" />
		</Toolbar>
	);
}
