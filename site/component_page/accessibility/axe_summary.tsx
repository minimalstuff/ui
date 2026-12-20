import type {
	AxeFinding,
	AxeReport,
} from '#site/component_page/accessibility/summarize_axe_results.ts';

const Findings = ({
	title,
	findings,
}: {
	readonly title: string;
	readonly findings: readonly AxeFinding[];
}) => {
	if (findings.length === 0) return null;
	return (
		<div>
			<h4 className="m-0 text-sm font-semibold">{title}</h4>
			<ul className="m-0 pl-4">
				{findings.map((finding) => (
					<li key={finding.ruleId}>
						<code>{finding.ruleId}</code>: {finding.help} (
						{finding.states.join(', ')})
					</li>
				))}
			</ul>
		</div>
	);
};

function describeReport(
	report: AxeReport | undefined,
	hasFailed: boolean
): string {
	if (hasFailed) return 'axe-core could not run. See the console.';
	if (!report) return 'Measuring...';
	return `${report.violations.length} rules violated, ${report.toReview.length} to review by hand, ${report.passedRules} passed.`;
}

export const AxeSummary = ({
	report,
	hasFailed,
}: {
	readonly report: AxeReport | undefined;
	readonly hasFailed: boolean;
}) => (
	<div className="flex flex-col gap-2">
		<h3 className="m-0 text-base font-semibold">
			axe-core, on every state above
		</h3>
		<output className="block">{describeReport(report, hasFailed)}</output>
		<Findings title="Violations" findings={report?.violations ?? []} />
		<Findings title="To review by hand" findings={report?.toReview ?? []} />
	</div>
);
