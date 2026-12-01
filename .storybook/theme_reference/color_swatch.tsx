type ColorSwatchProps = {
	/** The CSS colour the swatch paints. */
	color: string;
	/** The default surface of the mode the colour is for: a translucent colour is seen over it. */
	backdrop: string;
};

/** A swatch next to the colour's written value, so that the colour is never the only information. */
export const ColorSwatch = ({
	color,
	backdrop,
}: Readonly<ColorSwatchProps>) => (
	<span className="theme-ref-value">
		<span
			className="theme-ref-swatch-tile"
			style={{ backgroundColor: backdrop }}
			aria-hidden="true"
		>
			<span className="theme-ref-swatch" style={{ backgroundColor: color }} />
		</span>
		<code className="theme-ref-code">{color}</code>
	</span>
);
