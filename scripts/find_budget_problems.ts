export type StylesheetSize = {
	readonly rawBytes: number;
	readonly gzipBytes: number;
};

export type StylesheetBudget = {
	readonly maximumRawBytes: number;
	readonly maximumGzipBytes: number;
};

/** One message per measure that goes over its budget. */
export function findBudgetProblems(
	size: Readonly<StylesheetSize>,
	budget: Readonly<StylesheetBudget>
): string[] {
	const problems: string[] = [];
	if (size.rawBytes > budget.maximumRawBytes) {
		problems.push(
			`The stylesheet weighs ${size.rawBytes} bytes, over its budget of ${budget.maximumRawBytes}.`
		);
	}
	if (size.gzipBytes > budget.maximumGzipBytes) {
		problems.push(
			`The stylesheet weighs ${size.gzipBytes} bytes gzipped, over its budget of ${budget.maximumGzipBytes}.`
		);
	}
	return problems;
}
