import { useState } from 'react';

import { buildContrastLabel } from '#storybook/theme_generator/build_contrast_label.ts';
import { SheetDialog } from '#storybook/theme_generator/sheet_dialog';

type ExportSheetProps = {
	isOpen: boolean;
	stylesheet: string;
	issueCount: number | null;
	resolvedColorNames: readonly string[];
	hasChanges: boolean;
	onClose: () => void;
};

/** The stylesheet of the theme: only what differs from the stock one, with the warnings that matter before it is copied. */
export function ExportSheet({
	isOpen,
	stylesheet,
	issueCount,
	resolvedColorNames,
	hasChanges,
	onClose,
}: Readonly<ExportSheetProps>) {
	const [status, setStatus] = useState('');

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(stylesheet);
			setStatus('Copied.');
		} catch {
			setStatus('Copy refused: select the text and copy it by hand.');
		}
	};

	const handleCopyClick = () => {
		void handleCopy();
	};

	return (
		<SheetDialog title="Export CSS" isOpen={isOpen} onClose={onClose}>
			<p>
				Only what differs from the stock theme. Load it after{' '}
				<code>style.css</code> and <code>derive.css</code>.
			</p>
			{issueCount !== 0 ? (
				<p className="theme-gen-ratio" data-bad="true">
					{buildContrastLabel(issueCount)} in this theme.
				</p>
			) : null}
			{resolvedColorNames.length > 0 ? (
				<p className="theme-gen-ratio" data-bad="true">
					{resolvedColorNames.join(', ')} sets a resolved colour: it applies to
					both modes. Write the sources instead.
				</p>
			) : null}
			<textarea
				className="theme-gen-code"
				readOnly
				value={stylesheet}
				aria-label="Theme stylesheet"
			/>
			<div className="theme-gen-row">
				<output>{status}</output>
				<button
					type="button"
					className="theme-gen-button theme-gen-primary"
					disabled={!hasChanges}
					onClick={handleCopyClick}
				>
					Copy CSS
				</button>
			</div>
		</SheetDialog>
	);
}
