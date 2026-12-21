import type { ChangeEvent } from 'react';

type TokenFilterProps = {
	query: string;
	onQueryChange: (query: string) => void;
	summary: string;
};

/** A labelled text filter, and a polite status that says how many entries match. */
export function TokenFilter({
	query,
	onQueryChange,
	summary,
}: Readonly<TokenFilterProps>) {
	const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
		onQueryChange(event.target.value);

	return (
		<div className="theme-ref-filter">
			<label htmlFor="theme-ref-filter-input" className="theme-ref-label">
				Filter tokens and hooks
			</label>
			<input
				id="theme-ref-filter-input"
				className="theme-ref-input"
				type="search"
				value={query}
				placeholder="Name, group, value, slot..."
				onChange={handleChange}
				aria-describedby="theme-ref-filter-summary"
			/>
			<output id="theme-ref-filter-summary" className="theme-ref-summary">
				{summary}
			</output>
		</div>
	);
}
