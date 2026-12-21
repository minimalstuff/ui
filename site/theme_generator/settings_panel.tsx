import { ColorsPanel } from '#site/theme_generator/colors_panel.tsx';
import { IconsPanel } from '#site/theme_generator/icons_panel.tsx';
import type { ContrastMeasure } from '#site/theme_generator/measure_contrast.ts';
import { MotionPanel } from '#site/theme_generator/motion_panel.tsx';
import type { PanelProps } from '#site/theme_generator/panel_props.ts';
import { SegmentedButtons } from '#site/theme_generator/segmented_buttons.tsx';
import { ShapePanel } from '#site/theme_generator/shape_panel.tsx';
import { TypePanel } from '#site/theme_generator/type_panel.tsx';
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
