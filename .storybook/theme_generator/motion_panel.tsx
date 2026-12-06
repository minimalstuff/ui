import { PanelHeading } from '#storybook/theme_generator/panel_heading';
import {
	readThemeValue,
	type PanelProps,
} from '#storybook/theme_generator/panel_props.ts';
import { SliderField } from '#storybook/theme_generator/slider_field';
import {
	DURATION_TOKENS,
	EASING_CHOICES,
} from '#storybook/theme_generator/theme_options.ts';
import { TileGroup, type Tile } from '#storybook/theme_generator/tile_group';
import { TokenSlider } from '#storybook/theme_generator/token_slider';

const EASING_TOKENS = ['--ms-ease-out', '--ms-ease-in-out'] as const;
const NO_BLUR = 'none';
const BLUR_PATTERN = /blur\(([\d.]+)px\)/;

function buildEasingTiles({
	theme,
	stock,
	onEdit,
}: Readonly<PanelProps>): Tile[] {
	return Object.entries(EASING_CHOICES).map(([name, curves]) => {
		const isPressed = EASING_TOKENS.every(
			(token, index) =>
				readThemeValue({ theme, stock }, token) ===
				(curves[index] || stock.get(token))
		);
		const onPick = () =>
			onEdit(
				Object.fromEntries(
					EASING_TOKENS.map((token, index) => [token, curves[index]])
				)
			);
		return {
			name,
			visual: <span className="theme-gen-aa">~</span>,
			isPressed,
			onPick,
		};
	});
}

type BlurSliderProps = PanelProps & { name: string; label: string };

function BlurSlider({ name, label, ...panel }: Readonly<BlurSliderProps>) {
	const blur = BLUR_PATTERN.exec(readThemeValue(panel, name));
	const value = blur ? Number.parseFloat(blur[1]) : 0;
	const handleChange = (next: string) => {
		const radius = Number.parseFloat(next);
		panel.onEdit(
			{ [name]: radius === 0 ? NO_BLUR : `blur(${radius}px)` },
			name
		);
	};

	return (
		<SliderField
			label={label}
			min={0}
			max={24}
			step={1}
			unit="px"
			value={value}
			onChange={handleChange}
			onCommit={panel.onEndBurst}
		/>
	);
}

/** Durations, easing and enter animation, then the blur, disabled and press effects. */
export function MotionPanel(props: Readonly<PanelProps>) {
	return (
		<>
			<PanelHeading title="Durations" hint="0 turns the animation off" />
			{DURATION_TOKENS.map(([name, label, min, max]) => (
				<TokenSlider
					key={name}
					{...props}
					name={name}
					label={label}
					min={min}
					max={max}
					step={25}
					unit="ms"
					fallback={200}
				/>
			))}
			<PanelHeading title="Easing" />
			<TileGroup label="Easing" columns={4} tiles={buildEasingTiles(props)} />
			<PanelHeading title="Enter" hint="dialogs, menus, tooltips" />
			<TokenSlider
				{...props}
				name="--ms-enter-scale"
				label="Start scale"
				min={0.8}
				max={1}
				step={0.01}
				unit=""
				fallback={0.95}
			/>
			<TokenSlider
				{...props}
				name="--ms-enter-offset"
				label="Travel distance"
				min={0}
				max={1}
				step={0.0625}
				unit="rem"
				fallback={0.25}
			/>
			<PanelHeading title="Effects" />
			<BlurSlider
				{...props}
				name="--ms-backdrop-filter"
				label="Veil blur (modal, drawer)"
			/>
			<BlurSlider
				{...props}
				name="--ms-floating-backdrop-filter"
				label="Menu and popover blur"
			/>
			<TokenSlider
				{...props}
				name="--ms-disabled-opacity"
				label="Disabled opacity"
				min={0.2}
				max={0.8}
				step={0.05}
				unit=""
				fallback={0.5}
			/>
			<TokenSlider
				{...props}
				name="--ms-press-scale"
				label="Press scale"
				min={0.9}
				max={1}
				step={0.01}
				unit=""
				fallback={0.95}
			/>
		</>
	);
}
