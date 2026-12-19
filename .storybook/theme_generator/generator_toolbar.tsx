import { buildContrastLabel } from '#storybook/theme_generator/build_contrast_label.ts';

type GeneratorToolbarProps = {
	presetName: string;
	presetNames: readonly string[];
	canUndo: boolean;
	canRedo: boolean;
	issueCount: number | null;
	onPresetChange: (name: string) => void;
	onUndo: () => void;
	onRedo: () => void;
	onReset: () => void;
	onOpenContrast: () => void;
	onOpenImport: () => void;
	onOpenExport: () => void;
};

const CUSTOM_PRESET_NAME = 'Custom';

/** Preset, history, contrast status, import and export. */
export function GeneratorToolbar({
	presetName,
	presetNames,
	canUndo,
	canRedo,
	issueCount,
	onPresetChange,
	onUndo,
	onRedo,
	onReset,
	onOpenContrast,
	onOpenImport,
	onOpenExport,
}: Readonly<GeneratorToolbarProps>) {
	const handlePreset = (event: React.ChangeEvent<HTMLSelectElement>) =>
		onPresetChange(event.target.value);

	return (
		<header className="theme-gen-top">
			<label className="theme-gen-preset">
				Preset
				<select value={presetName} onChange={handlePreset}>
					{presetName === CUSTOM_PRESET_NAME ? (
						<option value={CUSTOM_PRESET_NAME} disabled>
							Custom
						</option>
					) : null}
					{presetNames.map((name) => (
						<option key={name} value={name}>
							{name}
						</option>
					))}
				</select>
			</label>
			<button
				type="button"
				className="theme-gen-button"
				aria-disabled={!canUndo}
				onClick={canUndo ? onUndo : undefined}
			>
				Undo
			</button>
			<button
				type="button"
				className="theme-gen-button"
				aria-disabled={!canRedo}
				onClick={canRedo ? onRedo : undefined}
			>
				Redo
			</button>
			<button type="button" className="theme-gen-button" onClick={onReset}>
				Reset
			</button>
			<span className="theme-gen-spacer" />
			<button
				type="button"
				className="theme-gen-button theme-gen-issues"
				data-count={issueCount ?? 'unknown'}
				onClick={onOpenContrast}
			>
				{buildContrastLabel(issueCount)}
			</button>
			<button type="button" className="theme-gen-button" onClick={onOpenImport}>
				Import CSS
			</button>
			<button
				type="button"
				className="theme-gen-button theme-gen-primary"
				onClick={onOpenExport}
			>
				Export CSS
			</button>
		</header>
	);
}
