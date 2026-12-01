import { TokenValue } from '#storybook/theme_reference/token_value';
import type { ReferenceToken } from '#theme/reference/theme_reference_types.ts';

type TokenDarkCellProps = {
	token: Readonly<ReferenceToken>;
	backdrop: string;
};

/** The dark default of a token, or a note that it has no dark one. */
export function TokenDarkCell({
	token,
	backdrop,
}: Readonly<TokenDarkCellProps>) {
	if (token.dark === undefined) return <span>Same in both modes</span>;
	return <TokenValue token={token} value={token.dark} backdrop={backdrop} />;
}
