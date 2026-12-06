import { ColorsPanel } from '#storybook/theme_generator/colors_panel';
import { IconsPanel } from '#storybook/theme_generator/icons_panel';
import type { ContrastMeasure } from '#storybook/theme_generator/measure_contrast.ts';
import { MotionPanel } from '#storybook/theme_generator/motion_panel';
import type { PanelProps } from '#storybook/theme_generator/panel_props.ts';
import { SegmentedButtons } from '#storybook/theme_generator/segmented_buttons';
import { ShapePanel } from '#storybook/theme_generator/shape_panel';
import { TypePanel } from '#storybook/theme_generator/type_panel';
import type { ColorMode } from '#theme/token_names.ts';

export type SettingsTab = 'colors' | 'shape' | 'type' | 'motion' | 'icons';

const TAB_OPTIONS = [
	{ value: 'colors', label: 'Colors' },
	{ value: 'shape', label: 'Shape' },
	{ value: 'type', label: 'Type' },
	{ value: 'motion', label: 'Motion' },
	{ value: 'icons', label: 'Icons' },
] as const;

type SettingsPanelProps = PanelProps & {
	tab: SettingsTab;
	editedMode: ColorMode;
	editingRole: string | null;
	measures: readonly ContrastMeasure[];
	onTabChange: (tab: SettingsTab) => void;
	onEditedModeChange: (mode: ColorMode) => void;
	onEditingRoleChange: (role: string | null) => void;
};

/** The settings column: a tab bar and the panel of the tab. */
export function SettingsPanel(props: Readonly<SettingsPanelProps>) {
	const { tab, onTabChange, ...rest } = props;
	const panel: PanelProps = {
		theme: props.theme,
		stock: props.stock,
		onEdit: props.onEdit,
		onEndBurst: props.onEndBurst,
	};

	return (
		<aside className="theme-gen-side" aria-label="Theme settings">
			<SegmentedButtons
				label="Setting group"
				options={TAB_OPTIONS}
				value={tab}
				onChange={onTabChange}
			/>
			<div className="theme-gen-controls">
				{tab === 'colors' ? <ColorsPanel {...panel} {...rest} /> : null}
				{tab === 'shape' ? <ShapePanel {...panel} /> : null}
				{tab === 'type' ? <TypePanel {...panel} /> : null}
				{tab === 'motion' ? <MotionPanel {...panel} /> : null}
				{tab === 'icons' ? <IconsPanel {...panel} /> : null}
			</div>
		</aside>
	);
}
