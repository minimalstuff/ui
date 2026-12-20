import { DataTable } from '#site/component_page/data_table.tsx';
import { Description } from '#site/component_page/description.tsx';
import type { ComponentProp } from '#site/plugins/docs_data_types.ts';

const COLUMNS = ['Prop', 'Type', 'Default', 'Description'];

const PropRow = ({ prop }: { readonly prop: ComponentProp }) => (
	<tr>
		<th scope="row">
			<code>{prop.name}</code>
			{prop.isRequired && <span className="block text-xs">required</span>}
		</th>
		<td className="min-w-44 max-w-64">
			<code>{prop.type}</code>
		</td>
		<td>
			{prop.defaultValue ? (
				<code>{prop.defaultValue}</code>
			) : (
				<span className="text-[var(--ms-color-ink-muted)]">none</span>
			)}
		</td>
		<td className="min-w-64">
			<Description text={prop.description} />
		</td>
	</tr>
);

type PropsTableProps = {
	componentName: string;
	props: readonly ComponentProp[];
	nativeElement: string | undefined;
};

export const PropsTable = ({
	componentName,
	props,
	nativeElement,
}: Readonly<PropsTableProps>) => (
	<div className="flex flex-col gap-3">
		<DataTable caption={`Props of ${componentName}`} columns={COLUMNS}>
			{props.map((prop) => (
				<PropRow key={prop.name} prop={prop} />
			))}
		</DataTable>
		{nativeElement && (
			<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">
				Also takes every other attribute of a native{' '}
				<code>{`<${nativeElement}>`}</code>, <code>ref</code> included.
			</p>
		)}
	</div>
);
