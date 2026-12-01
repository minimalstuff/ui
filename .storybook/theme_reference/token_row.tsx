import { SlotsCell } from '#storybook/theme_reference/slots_cell';
import { TokenDarkCell } from '#storybook/theme_reference/token_dark_cell';
import { TokenValue } from '#storybook/theme_reference/token_value';
import type { ReferenceToken } from '#theme/reference/theme_reference_types.ts';

export type Backdrops = { readonly light: string; readonly dark: string };

type TokenRowProps = {
	token: Readonly<ReferenceToken>;
	backdrops: Backdrops;
};

const NATURE_LABELS = {
	base: 'Base',
	derived: 'Derived',
	plain: 'No mode',
} as const;

function describeNature(token: Readonly<ReferenceToken>): string {
	const label = NATURE_LABELS[token.nature];
	return token.group === undefined ? label : `${label} (${token.group})`;
}

/** One contract token: its name and kind, the default in each mode, what it is for and the slots that read it. */
export function TokenRow({ token, backdrops }: Readonly<TokenRowProps>) {
	return (
		<tr>
			<th scope="row">
				<code className="theme-ref-code">{token.name}</code>
			</th>
			<td>{describeNature(token)}</td>
			<td>
				<TokenValue
					token={token}
					value={token.light}
					backdrop={backdrops.light}
				/>
			</td>
			<td>
				<TokenDarkCell token={token} backdrop={backdrops.dark} />
			</td>
			<td>{token.description}</td>
			<td>
				<SlotsCell slots={token.slots} />
			</td>
		</tr>
	);
}
