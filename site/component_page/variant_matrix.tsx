import { DataTable } from '#site/component_page/data_table.tsx';
import type { RegisteredDocs } from '#site/docs_format.ts';

function listOptions(
	docs: RegisteredDocs,
	propName: string
): readonly string[] {
	const control = docs.controls.find(({ prop }) => prop === propName);
	return control?.kind === 'choice' ? control.options : [];
}

export const VariantMatrix = ({ docs }: { readonly docs: RegisteredDocs }) => {
	if (!docs.matrix) return <p>This component has a single look.</p>;
	const { rows, columns } = docs.matrix;
	const columnOptions = listOptions(docs, columns);

	return (
		<div className="flex flex-col gap-3">
			<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
				Rendered with the theme and mode you picked above. Each cell is the real
				component.
			</p>
			<DataTable
				caption={`${docs.name}: ${rows} by ${columns}`}
				columns={[rows, ...columnOptions]}
				rowAlignment="middle"
			>
				{listOptions(docs, rows).map((row) => (
					<tr key={row}>
						<th scope="row">{row}</th>
						{columnOptions.map((column) => (
							<td key={column}>
								{docs.render({ [rows]: row, [columns]: column })}
							</td>
						))}
					</tr>
				))}
			</DataTable>
		</div>
	);
};
