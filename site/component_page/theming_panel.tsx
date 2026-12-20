import { themeReference } from 'virtual:ms-theme-reference';

import { MAIN_PARTS } from '#components/shared/main_parts';
import { UI_SLOT_NAMES } from '#components/shared/ui_slot';
import { DataTable } from '#site/component_page/data_table.tsx';
import { Description } from '#site/component_page/description.tsx';
import {
	findComponentSlots,
	findComponentTokens,
} from '#site/component_page/find_component_slots.ts';
import { toSlug } from '#site/registry/build_navigation.ts';

function findClassProps(
	componentName: string
): Readonly<Record<string, string>> {
	const parts = Object.entries(MAIN_PARTS).find(
		([name]) => name === componentName
	);
	return parts?.[1] ?? {};
}

export const ThemingPanel = ({
	componentName,
}: {
	readonly componentName: string;
}) => {
	const slots = findComponentSlots(UI_SLOT_NAMES, toSlug(componentName));
	const { tokens, hooks } = findComponentTokens(
		themeReference,
		slots,
		componentName
	);
	const classProps = findClassProps(componentName);

	return (
		<div className="flex flex-col gap-3">
			<h2 className="m-0 text-xl font-semibold">Slots</h2>
			<DataTable
				caption={`Slots of ${componentName}`}
				columns={['Slot (data-ms-slot)', 'Class prop']}
			>
				{slots.map((slot) => (
					<tr key={slot}>
						<th scope="row">
							<code>{slot}</code>
						</th>
						<td>
							{classProps[slot] ? (
								<code>{classProps[slot]}</code>
							) : (
								'CSS selector only'
							)}
						</td>
					</tr>
				))}
			</DataTable>
			{hooks.length > 0 && (
				<h2 className="mt-3 mb-0 text-xl font-semibold">CSS variables</h2>
			)}
			{hooks.length > 0 && (
				<DataTable
					caption={`CSS variables of ${componentName}`}
					columns={['Variable', 'Default', 'Description']}
				>
					{hooks.map((hook) => (
						<tr key={hook.name}>
							<th scope="row">
								<code>{hook.name}</code>
							</th>
							<td>
								<code>{hook.fallback}</code>
							</td>
							<td>
								<Description text={hook.description} />
							</td>
						</tr>
					))}
				</DataTable>
			)}
			<h2 className="mt-3 mb-0 text-xl font-semibold">Theme tokens</h2>
			<DataTable
				caption={`Theme tokens read by ${componentName}`}
				columns={['Token', 'Description']}
			>
				{tokens.map((token) => (
					<tr key={token.name}>
						<th scope="row">
							<span className="flex items-center gap-2">
								{token.isColor && (
									<span
										aria-hidden="true"
										className="size-4 shrink-0 rounded border border-[var(--ms-color-border)]"
										style={{ backgroundColor: `var(${token.name})` }}
									/>
								)}
								<code>{token.name}</code>
							</span>
						</th>
						<td>
							<Description text={token.description} />
						</td>
					</tr>
				))}
			</DataTable>
		</div>
	);
};
