import '#storybook/theme_generator/theme_generator.css';

import { useMemo, useState } from 'react';

import { buildStockValues } from '#storybook/theme_generator/build_stock_values.ts';
import { ContrastSheet } from '#storybook/theme_generator/contrast_sheet';
import { ExportSheet } from '#storybook/theme_generator/export_sheet';
import { findEditableRole } from '#storybook/theme_generator/find_editable_role.ts';
import { GeneratorToolbar } from '#storybook/theme_generator/generator_toolbar';
import { ImportSheet } from '#storybook/theme_generator/import_sheet';
import {
	measureContrast,
	type ContrastMeasure,
} from '#storybook/theme_generator/measure_contrast.ts';
import {
	PreviewStage,
	type PreviewView,
} from '#storybook/theme_generator/preview_stage';
import {
	SettingsPanel,
	type SettingsTab,
} from '#storybook/theme_generator/settings_panel';
import {
	buildThemeStylesheet,
	listResolvedColorNames,
	parseThemeDeclarations,
	type ThemeDeclarations,
} from '#storybook/theme_generator/theme_declarations.ts';
import { useThemeAnnouncements } from '#storybook/theme_generator/use_theme_announcements.ts';
import { useThemeHistory } from '#storybook/theme_generator/use_theme_history.ts';
import type { ThemeReference } from '#theme/reference/theme_reference_types.ts';
import type { ColorMode } from '#theme/token_names.ts';

const STOCK_PRESET_NAME = 'Stock';

type Dialog = 'export' | 'import' | 'contrast' | null;

type ThemeGeneratorProps = {
	reference: ThemeReference;
	deriveSheet: string;
	exampleThemes: Readonly<Record<string, string>>;
};

const EXAMPLE_PRESET_NAMES: Readonly<Record<string, string>> = {
	'Warm and round': 'warm',
	'Compact and square': 'compact',
};

/**
 * The theme generator: settings on the left, the library's own components in a
 * frame per colour mode on the right, and the stylesheet to copy at the end.
 */
export function ThemeGenerator({
	reference,
	deriveSheet,
	exampleThemes,
}: Readonly<ThemeGeneratorProps>) {
	const stock = useMemo(() => buildStockValues(reference), [reference]);
	const history = useThemeHistory(stock);
	const [tab, setTab] = useState<SettingsTab>('colors');
	const [view, setView] = useState<PreviewView>('split');
	const [editedMode, setEditedMode] = useState<ColorMode>('light');
	const [editingRole, setEditingRole] = useState<string | null>(null);
	const [dialog, setDialog] = useState<Dialog>(null);

	const measures = useMemo(
		() => measureContrast(history.theme),
		[history.theme]
	);
	const issueCount =
		measures.length === 0
			? null
			: measures.filter(({ isTooLow }) => isTooLow).length;
	const { message, announceAction } = useThemeAnnouncements(issueCount);
	const stylesheet = useMemo(
		() => buildThemeStylesheet(history.theme),
		[history.theme]
	);
	const sheet = `${deriveSheet}\n${stylesheet}`;
	const presetNames = [STOCK_PRESET_NAME, ...Object.keys(EXAMPLE_PRESET_NAMES)];

	const closeDialog = () => setDialog(null);
	const handlePreset = (name: string) => {
		const exampleKey = EXAMPLE_PRESET_NAMES[name];
		const source = exampleKey ? exampleThemes[exampleKey] : '';
		history.replaceTheme(parseThemeDeclarations(source ?? ''), name);
		announceAction({ type: 'preset', presetName: name });
	};
	const handleUndo = () => {
		history.undo();
		announceAction({ type: 'undo' });
	};
	const handleRedo = () => {
		history.redo();
		announceAction({ type: 'redo' });
	};
	const handleReset = () => {
		history.reset();
		announceAction({ type: 'reset' });
	};
	const handleImport = (theme: ThemeDeclarations) => {
		history.replaceTheme(theme);
		announceAction({ type: 'import' });
	};
	const handleReveal = (measure: ContrastMeasure) => {
		setDialog(null);
		setTab('colors');
		setEditedMode(measure.mode);
		setEditingRole(findEditableRole(measure.foreground));
	};
	const handleTabChange = (next: SettingsTab) => {
		setEditingRole(null);
		setTab(next);
	};

	return (
		<div className="theme-gen">
			<GeneratorToolbar
				presetName={history.presetName}
				presetNames={presetNames}
				canUndo={history.canUndo}
				canRedo={history.canRedo}
				issueCount={issueCount}
				onPresetChange={handlePreset}
				onUndo={handleUndo}
				onRedo={handleRedo}
				onReset={handleReset}
				onOpenContrast={() => setDialog('contrast')}
				onOpenImport={() => setDialog('import')}
				onOpenExport={() => setDialog('export')}
			/>
			<div className="theme-gen-shell">
				<SettingsPanel
					theme={history.theme}
					stock={stock}
					tab={tab}
					editedMode={editedMode}
					editingRole={editingRole}
					measures={measures}
					onEdit={history.edit}
					onEndBurst={history.endBurst}
					onTabChange={handleTabChange}
					onEditedModeChange={setEditedMode}
					onEditingRoleChange={setEditingRole}
				/>
				<PreviewStage view={view} sheet={sheet} onViewChange={setView} />
			</div>
			<ExportSheet
				isOpen={dialog === 'export'}
				stylesheet={stylesheet}
				issueCount={issueCount}
				resolvedColorNames={listResolvedColorNames(history.theme)}
				hasChanges={history.theme.size > 0}
				onClose={closeDialog}
			/>
			<ImportSheet
				isOpen={dialog === 'import'}
				onApply={handleImport}
				onClose={closeDialog}
			/>
			<ContrastSheet
				isOpen={dialog === 'contrast'}
				measures={measures}
				onReveal={handleReveal}
				onClose={closeDialog}
			/>
			<output
				className="theme-gen-visually-hidden"
				data-testid="theme-gen-announcement"
			>
				{message}
			</output>
		</div>
	);
}
