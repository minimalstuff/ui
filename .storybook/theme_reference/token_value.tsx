import { ColorSwatch } from '#storybook/theme_reference/color_swatch';
import type { ReferenceToken } from '#theme/reference/theme_reference_types.ts';

type TokenValueProps = {
	token: Readonly<ReferenceToken>;
	value: string;
	/** The default surface of the mode the value is for. */
	backdrop: string;
};

const ICON_LABEL = 'SVG image';

/** One default value of a token: a colour with its swatch, an icon with its preview, anything else as written. */
export function TokenValue({
	token,
	value,
	backdrop,
}: Readonly<TokenValueProps>) {
	if (token.isColor) return <ColorSwatch color={value} backdrop={backdrop} />;
	if (!token.isIcon) return <code className="theme-ref-code">{value}</code>;
	return (
		<span className="theme-ref-value">
			<span
				className="theme-ref-icon"
				style={{ maskImage: value, WebkitMaskImage: value }}
				aria-hidden="true"
			/>
			<span>{ICON_LABEL}</span>
		</span>
	);
}
