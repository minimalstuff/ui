type FileAreaProps = {
	className?: string;
	label?: string;
};

export function FileArea({
	className,
	label = 'File',
}: Readonly<FileAreaProps>) {
	return (
		<section
			// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- the area needs to be keyboard focusable so the context menu key reaches it
			tabIndex={0}
			aria-label={label}
			className={
				className ??
				'flex h-32 w-64 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 text-center text-sm text-gray-700 dark:border-gray-600 dark:text-gray-300'
			}
		>
			<span>Right-click me</span>
			<span className="text-xs">Right-click, or focus and press Shift+F10</span>
		</section>
	);
}
