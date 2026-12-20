import { DataTable } from '#site/component_page/data_table.tsx';
import type { ContrastMeasure } from '#storybook/theme_generator/measure_contrast.ts';

const COLUMNS = ['Text or mark', 'Background', 'Ratio', 'Minimum', 'Result'];

export const ContrastTable = ({
	caption,
	measures,
}: {
	readonly caption: string;
	readonly measures: readonly ContrastMeasure[];
}) => (
	<DataTable caption={caption} columns={COLUMNS}>
		{measures.map((measure) => (
			<tr key={`${measure.foreground} ${measure.background}`}>
				<th scope="row">
					<code>{measure.foreground}</code>
				</th>
				<td>
					<code>{measure.background}</code>
				</td>
				<td>{measure.ratio.toFixed(2)}:1</td>
				<td>{measure.minimum}:1</td>
				<td>{measure.isTooLow ? 'Too low' : 'Enough'}</td>
			</tr>
		))}
	</DataTable>
);
