import { useEffect, useId, useRef, useState } from 'react';

import { toHex } from '#storybook/theme_generator/to_hex.ts';
import { parseColor } from '#theme/derive/parse_color.ts';
import { UnparsableColorError } from '#theme/derive/unparsable_color_error.ts';

function isReadableColor(value: string): boolean {
	try {
		parseColor(value);
		return true;
	} catch (error) {
		if (error instanceof UnparsableColorError) return false;
		throw error;
	}
}

type ColorEditorProps = {
	title: string;
	tokenName: string;
	value: string;
	onChange: (value: string) => void;
	onUseStock: () => void;
	onEndBurst: () => void;
	onClose: () => void;
};

/** Edits one colour source: a picker for a quick pick, a text field for any CSS colour (`oklch()` included). */
export function ColorEditor({
	title,
	tokenName,
	value,
	onChange,
	onUseStock,
	onEndBurst,
	onClose,
}: Readonly<ColorEditorProps>) {
	const [isInvalid, setIsInvalid] = useState(false);
	const [text, setText] = useState(value);
	const textReference = useRef<HTMLInputElement>(null);
	const popoverReference = useRef<HTMLFieldSetElement>(null);
	const problemId = useId();

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose();
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [onClose]);

	useEffect(() => {
		popoverReference.current?.showPopover();
		textReference.current?.focus();
	}, []);

	useEffect(() => {
		if (document.activeElement !== textReference.current) setText(value);
	}, [value]);

	const handleText = (event: React.ChangeEvent<HTMLInputElement>) => {
		setText(event.target.value);
		const next = event.target.value.trim();
		const isValid = isReadableColor(next);
		setIsInvalid(!isValid);
		if (isValid) onChange(next);
	};

	const handlePicker = (event: React.ChangeEvent<HTMLInputElement>) => {
		setIsInvalid(false);
		setText(event.target.value);
		onChange(event.target.value);
	};

	return (
		<fieldset
			ref={popoverReference}
			popover="manual"
			className="theme-gen-editor theme-gen-popover"
			aria-label={title}
		>
			<strong>{title}</strong>
			<div className="theme-gen-editor-row">
				<input
					type="color"
					aria-label="Color picker"
					value={toHex(value)}
					onChange={handlePicker}
					onBlur={onEndBurst}
				/>
				<input
					ref={textReference}
					className="theme-gen-input"
					aria-label="CSS color value"
					aria-invalid={isInvalid}
					aria-describedby={isInvalid ? problemId : undefined}
					spellCheck={false}
					value={text}
					onChange={handleText}
					onBlur={onEndBurst}
				/>
			</div>
			{isInvalid ? (
				<p id={problemId} className="theme-gen-ratio" data-bad="true">
					Not a colour the library reads. Use #0f766e or oklch(54.6% 0.245
					262.881).
				</p>
			) : null}
			<code>{tokenName}</code>
			<div className="theme-gen-row">
				<button type="button" className="theme-gen-button" onClick={onUseStock}>
					Use stock value
				</button>
				<button type="button" className="theme-gen-button" onClick={onClose}>
					Done
				</button>
			</div>
		</fieldset>
	);
}
