import { ScrollRegion } from '#storybook/theme_reference/scroll_region';
import { TokenRow, type Backdrops } from '#storybook/theme_reference/token_row';
import type { ReferenceToken } from '#theme/reference/theme_reference_types.ts';

type TokenTableProps = {
	label: string;
	/** The id of the heading of the section, which names the table. */
	headingId: string;
	tokens: readonly ReferenceToken[];
	backdrops: Backdrops;
};

/** The tokens of a section. The table scrolls inside its own region, which takes the keyboard focus so that it can be scrolled without a mouse. */
export const TokenTable = ({
	label,
	headingId,
	tokens,
	backdrops,
}: Readonly<TokenTableProps>) => (
	<ScrollRegion label={`${label}, table of tokens`}>
		<table className="theme-ref-table" aria-labelledby={headingId}>
			<thead>
				<tr>
					<th scope="col">Token</th>
					<th scope="col">Kind</th>
					<th scope="col">Default, light</th>
					<th scope="col">Default, dark</th>
					<th scope="col">Description</th>
					<th scope="col">Read by</th>
				</tr>
			</thead>
			<tbody>
				{tokens.map((token) => (
					<TokenRow key={token.name} token={token} backdrops={backdrops} />
				))}
			</tbody>
		</table>
	</ScrollRegion>
);
