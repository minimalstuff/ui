type ColorSwatchButtonProps = {
	role: string;
	modeLabel: string;
	background: string;
	textColor?: string;
	isChanged: boolean;
	isEditing: boolean;
	onOpen: (role: string) => void;
};

/** A colour of the theme as a button: it shows the colour, an `Aa` in the colour that sits on it, and a dot when the theme changed it. */
export function ColorSwatchButton({
	role,
	modeLabel,
	background,
	textColor,
	isChanged,
	isEditing,
	onOpen,
}: Readonly<ColorSwatchButtonProps>) {
	const handleClick = () => onOpen(role);

	return (
		<button
			type="button"
			className="theme-gen-swatch"
			aria-label={`${role}, ${modeLabel} mode${isChanged ? ', changed' : ''}`}
			aria-expanded={isEditing}
			data-role={role}
			data-changed={isChanged}
			style={{ background, color: textColor }}
			onClick={handleClick}
		>
			{textColor ? 'Aa' : ''}
		</button>
	);
}
