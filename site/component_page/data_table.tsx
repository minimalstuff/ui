import clsx from 'clsx';
import type { ReactNode } from 'react';

import { ScrollFrame } from '#site/component_page/scroll_frame.tsx';

type DataTableProps = {
	/** Names the table and its scrollable frame. */
	caption: string;
	columns: readonly string[];
	/** Where the cells of a row line up. `top` when absent. */
	rowAlignment?: 'top' | 'middle';
	children: ReactNode;
};

const ALIGNMENT_CLASSES = {
	top: '[&_td]:align-top [&_th]:align-top',
	middle: '[&_td]:align-middle [&_th]:align-middle',
};

export const DataTable = ({
	caption,
	columns,
	rowAlignment = 'top',
	children,
}: Readonly<DataTableProps>) => (
	<ScrollFrame
		label={caption}
		className="overflow-x-auto rounded-md border border-[var(--ms-color-border)] bg-[var(--ms-color-surface)]"
	>
		<table
			className={clsx(
				'w-full border-collapse text-left text-sm [&_td]:border-t [&_td]:border-[var(--ms-color-border)] [&_td]:p-3 [&_th]:p-3 [&_tbody_th]:border-t [&_tbody_th]:border-[var(--ms-color-border)] [&_tbody_th]:font-medium',
				ALIGNMENT_CLASSES[rowAlignment]
			)}
		>
			<caption className="sr-only">{caption}</caption>
			<thead>
				<tr>
					{columns.map((column) => (
						<th key={column} scope="col">
							{column}
						</th>
					))}
				</tr>
			</thead>
			<tbody>{children}</tbody>
		</table>
	</ScrollFrame>
);
