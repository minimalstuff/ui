import type { ContrastMeasure } from '#storybook/theme_generator/measure_contrast.ts';
import { SheetDialog } from '#storybook/theme_generator/sheet_dialog';

type ContrastSheetProps = {
	isOpen: boolean;
	measures: readonly ContrastMeasure[];
	onReveal: (measure: ContrastMeasure) => void;
	onClose: () => void;
};

type FailureProps = {
	measure: ContrastMeasure;
	onReveal: (measure: ContrastMeasure) => void;
};

const Failure = ({ measure, onReveal }: Readonly<FailureProps>) => (
	<li>
		<button
			type="button"
			className="theme-gen-button"
			onClick={() => onReveal(measure)}
		>
			<span>
				{measure.mode}: {measure.foreground} on {measure.background}
			</span>
			<b>
				{measure.ratio.toFixed(2)} / {measure.minimum}
			</b>
		</button>
	</li>
);

/** The pairs below their WCAG minimum, each a button that opens the colour to fix. Never blocks an export. */
export function ContrastSheet({
	isOpen,
	measures,
	onReveal,
	onClose,
}: Readonly<ContrastSheetProps>) {
	const failing = measures.filter(({ isTooLow }) => isTooLow);
	const summary =
		failing.length > 0
			? `${failing.length} of ${measures.length} pairs are below the WCAG minimum. Pick one to edit its colour.`
			: `All ${measures.length} pairs reach the WCAG minimum.`;

	return (
		<SheetDialog title="Contrast" isOpen={isOpen} onClose={onClose}>
			<p>{summary}</p>
			<ul className="theme-gen-failures">
				{failing.map((measure) => (
					<Failure
						key={`${measure.mode}-${measure.foreground}-${measure.background}`}
						measure={measure}
						onReveal={onReveal}
					/>
				))}
			</ul>
		</SheetDialog>
	);
}
