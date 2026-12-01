import { ScrollRegion } from '#storybook/theme_reference/scroll_region';
import type { ReferenceHook } from '#theme/reference/theme_reference_types.ts';

type HookTableProps = {
	component: string;
	hooks: readonly ReferenceHook[];
};

/** The hooks of a component: settings it reads and the library never declares, with the fallback it renders when they are unset. */
export const HookTable = ({ component, hooks }: Readonly<HookTableProps>) => (
	<ScrollRegion label={`${component}, table of hooks`}>
		<table className="theme-ref-table theme-ref-hook-table">
			<caption className="theme-ref-caption">{component}</caption>
			<thead>
				<tr>
					<th scope="col">Hook</th>
					<th scope="col">Fallback</th>
					<th scope="col">Description</th>
				</tr>
			</thead>
			<tbody>
				{hooks.map((hook) => (
					<tr key={hook.name}>
						<th scope="row">
							<code className="theme-ref-code">{hook.name}</code>
						</th>
						<td>
							<code className="theme-ref-code">{hook.fallback}</code>
						</td>
						<td>{hook.description}</td>
					</tr>
				))}
			</tbody>
		</table>
	</ScrollRegion>
);
