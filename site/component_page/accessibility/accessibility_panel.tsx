import { exampleThemes } from 'virtual:ms-theme-sheets';

import { AxeSummary } from '#site/component_page/accessibility/axe_summary.tsx';
import { ContrastSummary } from '#site/component_page/accessibility/contrast_summary.tsx';
import {
	NotMeasured,
	TestedBehaviours,
} from '#site/component_page/accessibility/coverage_notes.tsx';
import { selectContrastMeasures } from '#site/component_page/accessibility/select_contrast_measures.ts';
import { useAxeReport } from '#site/component_page/accessibility/use_axe_report.ts';
import type { RegisteredDocs } from '#site/docs_format.ts';
import type { TestGroup } from '#site/plugins/docs_data_types.ts';
import { useColorMode } from '#site/theme/use_color_mode.ts';
import { useSiteTheme } from '#site/theme/use_site_theme.ts';

type AccessibilityPanelProps = {
	docs: RegisteredDocs;
	/** The element that holds the rendered states. */
	container: Element | null;
	testGroups: readonly TestGroup[];
};

export function AccessibilityPanel({
	docs,
	container,
	testGroups,
}: Readonly<AccessibilityPanelProps>) {
	const { theme } = useSiteTheme();
	const mode = useColorMode();
	const { report, hasFailed } = useAxeReport(container, `${theme} ${mode}`);
	const measures = selectContrastMeasures(
		exampleThemes[theme] ?? '',
		mode,
		docs.contrastPairs
	);

	return (
		<section
			aria-labelledby="accessibility-title"
			className="flex flex-col gap-4 rounded-md border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] p-4 text-sm"
		>
			<div>
				<h2 id="accessibility-title" className="m-0 text-xl font-semibold">
					Accessibility
				</h2>
				<p className="m-0 text-[var(--ms-color-ink-muted)]">
					Measured in your browser for the {theme} theme, {mode} mode. These
					figures are not a conformance statement.
				</p>
			</div>
			<AxeSummary report={report} hasFailed={hasFailed} />
			<ContrastSummary measures={measures} />
			<NotMeasured />
			<TestedBehaviours testGroups={testGroups} />
		</section>
	);
}
