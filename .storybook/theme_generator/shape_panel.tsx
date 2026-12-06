import { PanelHeading } from '#storybook/theme_generator/panel_heading';
import {
	readThemeValue,
	type PanelProps,
} from '#storybook/theme_generator/panel_props.ts';
import { RadiusFamilySelect } from '#storybook/theme_generator/radius_family_select';
import {
	DENSITY_PRESETS,
	RADIUS_FAMILIES,
	RADIUS_PRESETS,
	RADIUS_STEP_TOKENS,
	SHADOW_PRESETS,
	SHADOW_ROLES,
} from '#storybook/theme_generator/theme_options.ts';
import { TileGroup, type Tile } from '#storybook/theme_generator/tile_group';
import { TokenSlider } from '#storybook/theme_generator/token_slider';

const STOCK_SPACING = 0.25;

function shadowSources(role: string): [string, string] {
	return [`--ms-light-shadow-${role}`, `--ms-dark-shadow-${role}`];
}

function buildRadiusTiles({
	theme,
	stock,
	onEdit,
}: Readonly<PanelProps>): Tile[] {
	return Object.entries(RADIUS_PRESETS).map(([name, steps]) => {
		const corner = (
			<span
				className="theme-gen-corner"
				style={{ borderTopLeftRadius: `${steps[3]}rem` }}
			/>
		);
		const isPressed = RADIUS_STEP_TOKENS.every(
			(token, index) =>
				Number.parseFloat(readThemeValue({ theme, stock }, token)) ===
				steps[index]
		);
		const onPick = () =>
			onEdit(
				Object.fromEntries(
					RADIUS_STEP_TOKENS.map((token, index) => [
						token,
						`${steps[index]}rem`,
					])
				)
			);
		return { name, visual: corner, isPressed, onPick };
	});
}

function buildDensityTiles({
	theme,
	stock,
	onEdit,
}: Readonly<PanelProps>): Tile[] {
	const current = Number.parseFloat(
		readThemeValue({ theme, stock }, '--ms-spacing')
	);
	return Object.entries(DENSITY_PRESETS).map(([name, value]) => {
		const gap = Math.round((value - 0.19) * 110);
		const visual = (
			<span className="theme-gen-density" style={{ rowGap: gap }}>
				<i />
				<i />
				<i />
			</span>
		);
		const onPick = () => onEdit({ '--ms-spacing': `${value}rem` });
		return {
			name,
			visual,
			isPressed: (Number.isNaN(current) ? STOCK_SPACING : current) === value,
			onPick,
		};
	});
}

function buildShadowTiles(
	role: (typeof SHADOW_ROLES)[number],
	{ theme, onEdit }: Readonly<PanelProps>
): Tile[] {
	const [lightName, darkName] = shadowSources(role);
	return Object.entries(SHADOW_PRESETS).map(([name, preset]) => {
		const value = preset[role];
		const isPressed =
			value === ''
				? !theme.has(lightName) && !theme.has(darkName)
				: theme.get(lightName) === value && theme.get(darkName) === value;
		const visual = (
			<span
				className="theme-gen-shadow"
				style={{ boxShadow: value === '' ? undefined : value }}
			/>
		);
		const onPick = () => onEdit({ [lightName]: value, [darkName]: value });
		return { name, visual, isPressed, onPick };
	});
}

/** Radius, density, borders and shadows: everything about the shape of a component. */
export function ShapePanel(props: Readonly<PanelProps>) {
	const slider = { ...props };
	const handleFamily = (family: string) => (value: string) =>
		props.onEdit({ [`--ms-radius-${family}`]: value });

	return (
		<>
			<PanelHeading title="Corners" hint="the scale" />
			<TileGroup
				label="Corner radius"
				columns={5}
				tiles={buildRadiusTiles(props)}
			/>
			<TokenSlider
				{...slider}
				name="--ms-radius-md"
				label="Control radius (md)"
				min={0}
				max={1.5}
				step={0.0625}
				unit="rem"
				fallback={0.375}
			/>
			<TokenSlider
				{...slider}
				name="--ms-radius-xl"
				label="Dialog radius (xl)"
				min={0}
				max={2.5}
				step={0.125}
				unit="rem"
				fallback={0.75}
			/>
			<PanelHeading title="Radius per family" hint="overrides the scale" />
			{RADIUS_FAMILIES.map((family) => (
				<RadiusFamilySelect
					key={family}
					family={family}
					value={readThemeValue(props, `--ms-radius-${family}`)}
					onChange={handleFamily(family)}
				/>
			))}
			<PanelHeading title="Density" />
			<TileGroup label="Density" columns={4} tiles={buildDensityTiles(props)} />
			<PanelHeading title="Lines" />
			<TokenSlider
				{...slider}
				name="--ms-border-width"
				label="Border width"
				min={0}
				max={4}
				step={1}
				unit="px"
				fallback={1}
			/>
			<TokenSlider
				{...slider}
				name="--ms-border-width-thick"
				label="Thick border width"
				min={0}
				max={6}
				step={1}
				unit="px"
				fallback={2}
			/>
			<TokenSlider
				{...slider}
				name="--ms-focus-width"
				label="Focus ring width"
				min={1}
				max={4}
				step={1}
				unit="px"
				fallback={2}
			/>
			<TokenSlider
				{...slider}
				name="--ms-focus-offset-width"
				label="Focus ring offset"
				min={0}
				max={4}
				step={1}
				unit="px"
				fallback={2}
			/>
			<PanelHeading title="Shadows" hint="both modes" />
			{SHADOW_ROLES.map((role) => (
				<div key={role}>
					<p className="theme-gen-caption">{role}</p>
					<TileGroup
						label={`${role} shadow`}
						columns={4}
						tiles={buildShadowTiles(role, props)}
					/>
				</div>
			))}
		</>
	);
}
