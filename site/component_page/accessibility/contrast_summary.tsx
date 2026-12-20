import { ContrastTable } from '#site/component_page/accessibility/contrast_table.tsx';
import type { ContrastMeasure } from '#storybook/theme_generator/measure_contrast.ts';

export const ContrastSummary = ({
	measures,
}: {
	readonly measures: readonly ContrastMeasure[];
}) => {
	const tooLow = measures.filter((measure) => measure.isTooLow);

	return (
		<div className="flex flex-col gap-2">
			<h3 className="m-0 text-base font-semibold">
				Contrast of the theme colours
			</h3>
			<output className="block">
				{measures.length === 0
					? 'The colours of this theme could not be computed.'
					: `${measures.length} pairs computed, ${tooLow.length} below the minimum.`}
			</output>
			{tooLow.length > 0 && (
				<ContrastTable caption="Pairs below the minimum" measures={tooLow} />
			)}
			<details>
				<summary className="cursor-pointer">Every computed pair</summary>
				<ContrastTable caption="Computed pairs" measures={measures} />
			</details>
		</div>
	);
};
