import { docsData } from 'virtual:ms-docs-data';

import { Tabs } from '#components/tabs/tabs';
import { Examples } from '#site/component_page/examples.tsx';
import { HistoryList } from '#site/component_page/history_list.tsx';
import { PageHeader } from '#site/component_page/page_header.tsx';
import { Playground } from '#site/component_page/playground/playground.tsx';
import { usePlaygroundValues } from '#site/component_page/playground/use_playground_values.ts';
import { PropsTable } from '#site/component_page/props_table.tsx';
import { StatesPanel } from '#site/component_page/states_panel.tsx';
import { ThemingPanel } from '#site/component_page/theming_panel.tsx';
import { useHashTab } from '#site/component_page/use_hash_tab.ts';
import { VariantMatrix } from '#site/component_page/variant_matrix.tsx';
import type { RegisteredDocs } from '#site/docs_format.ts';
import type { ComponentDocsData } from '#site/plugins/docs_data_types.ts';

const TAB_IDS = [
	'playground',
	'variants',
	'states',
	'props',
	'theming',
	'history',
];

const NO_DATA: ComponentDocsData = { props: [], history: [], testGroups: [] };

export function ComponentPage({ docs }: { readonly docs: RegisteredDocs }) {
	const { props, history, testGroups } = docsData[docs.name] ?? NO_DATA;
	const { values, setValue } = usePlaygroundValues(docs, props);
	const { activeIndex, selectIndex } = useHashTab(TAB_IDS);

	const tabs = [
		{
			title: 'Playground',
			content: (
				<div className="flex flex-col gap-10">
					<Playground
						docs={docs}
						props={props}
						values={values}
						onValueChange={setValue}
					/>
					<Examples examples={docs.examples} />
				</div>
			),
		},
		{ title: 'Variants', content: <VariantMatrix docs={docs} /> },
		{
			title: 'States',
			content: <StatesPanel docs={docs} testGroups={testGroups} />,
		},
		{
			title: 'Props',
			content: (
				<PropsTable
					componentName={docs.name}
					props={props}
					nativeElement={docs.nativeElement}
				/>
			),
		},
		{ title: 'Theming', content: <ThemingPanel componentName={docs.name} /> },
		{ title: 'History', content: <HistoryList history={history} /> },
	];

	return (
		<div className="flex flex-col gap-8">
			<PageHeader docs={docs} lastChange={history[0]} />
			<Tabs
				aria-label={`Sections of ${docs.name}`}
				items={tabs}
				value={activeIndex}
				tabListClassName="flex-wrap"
				onChange={selectIndex}
			/>
		</div>
	);
}
