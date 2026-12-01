type SlotsCellProps = {
	slots: readonly string[];
};

/** The slots that read a token: a count, and the names on demand. */
export function SlotsCell({ slots }: Readonly<SlotsCellProps>) {
	if (slots.length === 0) return <span>No slot</span>;
	const noun = slots.length === 1 ? 'slot' : 'slots';
	return (
		<details>
			<summary>
				{slots.length} {noun}
			</summary>
			<p className="theme-ref-code">{slots.join(', ')}</p>
		</details>
	);
}
