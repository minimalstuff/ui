import { ColorEditor } from '#storybook/theme_generator/color_editor';
import { ColorSwatchButton } from '#storybook/theme_generator/color_swatch_button';
import type { ContrastMeasure } from '#storybook/theme_generator/measure_contrast.ts';
import { PanelHeading } from '#storybook/theme_generator/panel_heading';
import {
	readThemeValue,
	type PanelProps,
} from '#storybook/theme_generator/panel_props.ts';
import {
	SELECTION_PAIRS,
	SINGLE_ROLES,
	TONES,
} from '#storybook/theme_generator/theme_options.ts';
import type { ColorMode } from '#theme/token_names.ts';
import { getModeSourceName } from '#theme/token_names.ts';

type ColorsPanelProps = PanelProps & {
	editedMode: ColorMode;
	editingRole: string | null;
	measures: readonly ContrastMeasure[];
	onEditedModeChange: (mode: ColorMode) => void;
	onEditingRoleChange: (role: string | null) => void;
};

type SourceProps = Pick<ColorsPanelProps, 'theme' | 'stock' | 'editedMode'>;

function sourceName(role: string, mode: ColorMode): string {
	return getModeSourceName(`--ms-color-${role}`, mode);
}

function describeRatio(measure: ContrastMeasure | undefined): string {
	if (!measure) return '';
	return `${measure.ratio.toFixed(2)}:1${measure.isTooLow ? ' too low' : ''}`;
}

type SwatchProps = SourceProps & {
	role: string;
	textRole?: string;
	editingRole: string | null;
	onOpen: (role: string) => void;
};

const Swatch = ({
	role,
	textRole,
	theme,
	stock,
	editedMode,
	editingRole,
	onOpen,
}: Readonly<SwatchProps>) => (
	<ColorSwatchButton
		role={role}
		modeLabel={editedMode}
		background={readThemeValue({ theme, stock }, sourceName(role, editedMode))}
		textColor={
			textRole
				? readThemeValue({ theme, stock }, sourceName(textRole, editedMode))
				: undefined
		}
		isChanged={theme.has(sourceName(role, editedMode))}
		isEditing={editingRole === role}
		onOpen={onOpen}
	/>
);

type PairRowProps = SourceProps & {
	role: string;
	onRole: string;
	label: string;
	editingRole: string | null;
	measure: ContrastMeasure | undefined;
	onOpen: (role: string) => void;
};

function PairRow({
	label,
	measure,
	role,
	onRole,
	...rest
}: Readonly<PairRowProps>) {
	return (
		<div className="theme-gen-pair">
			<span>
				{label}
				<span className="theme-gen-ratio" data-bad={measure?.isTooLow ?? false}>
					{describeRatio(measure)}
				</span>
			</span>
			<div className="theme-gen-couple">
				<Swatch role={role} textRole={onRole} {...rest} />
				<Swatch role={onRole} textRole={role} {...rest} />
			</div>
		</div>
	);
}

/** The 24 base colours of one mode: the tones with their text colours, the selection pairs and the surfaces and lines. */
export function ColorsPanel(props: Readonly<ColorsPanelProps>) {
	const { editedMode, editingRole, measures, onEdit, onEndBurst } = props;
	const source: SourceProps = {
		theme: props.theme,
		stock: props.stock,
		editedMode,
	};
	const findMeasure = (onRole: string, role: string) =>
		measures.find(
			(measure) =>
				measure.mode === editedMode &&
				measure.foreground === onRole &&
				measure.background === role
		);
	const handleOpen = (role: string) =>
		props.onEditingRoleChange(editingRole === role ? null : role);
	const handleClose = () => {
		props.onEditingRoleChange(null);
		document
			.querySelector<HTMLElement>(
				`.theme-gen-swatch[data-role="${editingRole}"]`
			)
			?.focus();
	};
	const editedName = editingRole ? sourceName(editingRole, editedMode) : '';
	const handleColor = (value: string) =>
		onEdit({ [editedName]: value }, editedName);
	const handleUseStock = () => onEdit({ [editedName]: '' });
	const pairs = TONES.map((tone) => ({
		role: tone,
		onRole: `on-${tone}`,
		label: tone[0].toUpperCase() + tone.slice(1),
	}));

	const editor = editingRole ? (
		<ColorEditor
			title={`${editingRole}, ${editedMode} mode`}
			tokenName={editedName}
			value={readThemeValue(source, editedName)}
			onChange={handleColor}
			onUseStock={handleUseStock}
			onEndBurst={onEndBurst}
			onClose={handleClose}
		/>
	) : null;

	return (
		<>
			<fieldset className="theme-gen-segments" aria-label="Mode being edited">
				{(['light', 'dark'] as const).map((mode) => (
					<button
						key={mode}
						type="button"
						aria-pressed={editedMode === mode}
						onClick={() => props.onEditedModeChange(mode)}
					>
						Edit {mode}
					</button>
				))}
			</fieldset>
			{editor}
			<PanelHeading title="Tones" hint="fill and text" />
			{pairs.map((pair) => (
				<PairRow
					key={pair.role}
					{...pair}
					{...source}
					editingRole={editingRole}
					measure={findMeasure(pair.onRole, pair.role)}
					onOpen={handleOpen}
				/>
			))}
			<PanelHeading
				title="Selection and inverse"
				hint="checks, switches, radios"
			/>
			{SELECTION_PAIRS.map((pair) => (
				<PairRow
					key={pair.role}
					{...pair}
					{...source}
					editingRole={editingRole}
					measure={findMeasure(pair.onRole, pair.role)}
					onOpen={handleOpen}
				/>
			))}
			<PanelHeading title="Surfaces and lines" />
			<div className="theme-gen-grid">
				{SINGLE_ROLES.map((role) => (
					<figure key={role}>
						<Swatch
							role={role}
							{...source}
							editingRole={editingRole}
							onOpen={handleOpen}
						/>
						<figcaption>{role}</figcaption>
					</figure>
				))}
			</div>
		</>
	);
}
