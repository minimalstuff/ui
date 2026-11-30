/** Checkmark drawn inside a selected checkbox-style box (`Checkbox`, `CheckboxOptionRow`). */
export function CheckmarkIcon() {
	return (
		<svg
			className="ms-h-3 ms-w-3 ms-text-on-selected"
			viewBox="0 0 12 12"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<polyline points="2 6 5 9 10 3" />
		</svg>
	);
}
