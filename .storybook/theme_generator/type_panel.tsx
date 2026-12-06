import { PanelHeading } from '#storybook/theme_generator/panel_heading';
import {
	readThemeValue,
	type PanelProps,
} from '#storybook/theme_generator/panel_props.ts';
import {
	FONT_CHOICES,
	FONT_SIZE_STEPS,
} from '#storybook/theme_generator/theme_options.ts';
import { TileGroup, type Tile } from '#storybook/theme_generator/tile_group';
import { TokenSlider } from '#storybook/theme_generator/token_slider';

const HEADING_FONT_CHOICES = {
	'Same as body': 'var(--ms-font-family)',
	...FONT_CHOICES,
};

const TEXT_SCALES: Readonly<Record<string, number>> = {
	Small: 0.9,
	Default: 1,
	Large: 1.15,
};

function buildFontTiles(
	token: string,
	choices: Readonly<Record<string, string>>,
	{ theme, stock, onEdit }: Readonly<PanelProps>
): Tile[] {
	const current = readThemeValue({ theme, stock }, token);
	return Object.entries(choices).map(([name, value]) => ({
		name,
		visual: (
			<span className="theme-gen-aa" style={{ fontFamily: value }}>
				Aa
			</span>
		),
		isPressed: current === value,
		onPick: () => onEdit({ [token]: value }),
	}));
}

function scaleRem(stockValue: string, factor: number): string {
	return `${Number((Number.parseFloat(stockValue) * factor).toFixed(4))}rem`;
}

function buildScaleTiles({
	theme,
	stock,
	onEdit,
}: Readonly<PanelProps>): Tile[] {
	return Object.entries(TEXT_SCALES).map(([name, factor]) => {
		const changes = Object.fromEntries(
			FONT_SIZE_STEPS.flatMap((step) =>
				['font-size', 'line-height'].map((family): [string, string] => {
					const token = `--ms-${family}-${step}`;
					return [token, scaleRem(stock.get(token) ?? '1', factor)];
				})
			)
		);
		const isPressed = Object.entries(changes).every(
			([token, value]) => readThemeValue({ theme, stock }, token) === value
		);
		return {
			name,
			visual: (
				<span className="theme-gen-aa">
					{factor === 1 ? 'Aa' : factor < 1 ? 'a' : 'A'}
				</span>
			),
			isPressed,
			onPick: () => onEdit(changes),
		};
	});
}

/** The four base font choices, the text scale and the weight of headings. */
export function TypePanel(props: Readonly<PanelProps>) {
	return (
		<>
			<PanelHeading title="Body font" hint="--ms-font-family" />
			<TileGroup
				label="Body font"
				columns={4}
				tiles={buildFontTiles('--ms-font-family', FONT_CHOICES, props)}
			/>
			<PanelHeading title="Heading font" hint="--ms-heading-font-family" />
			<TileGroup
				label="Heading font"
				columns={5}
				tiles={buildFontTiles(
					'--ms-heading-font-family',
					HEADING_FONT_CHOICES,
					props
				)}
			/>
			<TokenSlider
				{...props}
				name="--ms-heading-font-weight"
				label="Heading weight"
				min={300}
				max={900}
				step={100}
				unit=""
				fallback={500}
			/>
			<PanelHeading title="Text size" hint="every step" />
			<TileGroup label="Text size" columns={3} tiles={buildScaleTiles(props)} />
		</>
	);
}
