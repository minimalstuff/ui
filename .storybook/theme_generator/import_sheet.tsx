import { useState } from 'react';

import { SheetDialog } from '#storybook/theme_generator/sheet_dialog';
import {
	parseThemeDeclarations,
	type ThemeDeclarations,
} from '#storybook/theme_generator/theme_declarations.ts';

type ImportSheetProps = {
	isOpen: boolean;
	onApply: (theme: ThemeDeclarations) => void;
	onClose: () => void;
};

/** Pastes a theme stylesheet: its `--ms-*` declarations replace the current theme. */
export function ImportSheet({
	isOpen,
	onApply,
	onClose,
}: Readonly<ImportSheetProps>) {
	const [text, setText] = useState('');
	const [status, setStatus] = useState('');

	const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) =>
		setText(event.target.value);

	const handleApply = () => {
		const theme = parseThemeDeclarations(text);
		if (theme.size === 0) {
			setStatus('No --ms-* declaration found.');
			return;
		}
		onApply(theme);
		setStatus('');
		onClose();
	};

	return (
		<SheetDialog title="Import CSS" isOpen={isOpen} onClose={onClose}>
			<p>
				Paste a theme stylesheet. Its <code>--ms-*</code> declarations replace
				the current theme.
			</p>
			<textarea
				className="theme-gen-code"
				aria-label="Stylesheet to import"
				placeholder=":root { --ms-light-color-primary: #0f766e; }"
				spellCheck={false}
				value={text}
				onChange={handleChange}
			/>
			<div className="theme-gen-row">
				<output>{status}</output>
				<button
					type="button"
					className="theme-gen-button theme-gen-primary"
					onClick={handleApply}
				>
					Apply theme
				</button>
			</div>
		</SheetDialog>
	);
}
