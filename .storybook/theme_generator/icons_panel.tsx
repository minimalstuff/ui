import { useState } from 'react';

import {
	buildIconFromSvg,
	InvalidIconSvgError,
} from '#storybook/theme_generator/build_icon_from_svg.ts';
import { PanelHeading } from '#storybook/theme_generator/panel_heading';
import {
	readThemeValue,
	type PanelProps,
} from '#storybook/theme_generator/panel_props.ts';
import { ICON_KEYS } from '#storybook/theme_generator/theme_options.ts';

type IconPreviewProps = { image: string };

const IconPreview = ({ image }: Readonly<IconPreviewProps>) => (
	<span
		className="theme-gen-icon"
		style={{ maskImage: image, WebkitMaskImage: image }}
	/>
);

type IconEditorProps = {
	iconKey: string;
	onApply: (image: string) => void;
	onUseStock: () => void;
};

function IconEditor({
	iconKey,
	onApply,
	onUseStock,
}: Readonly<IconEditorProps>) {
	const [markup, setMarkup] = useState('');
	const [problem, setProblem] = useState('');

	const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) =>
		setMarkup(event.target.value);

	const handleApply = () => {
		try {
			onApply(buildIconFromSvg(markup));
			setProblem('');
		} catch (error) {
			if (!(error instanceof InvalidIconSvgError)) throw error;
			setProblem(error.message);
		}
	};

	return (
		<fieldset className="theme-gen-editor" aria-label={`Icon ${iconKey}`}>
			<label htmlFor="theme-gen-icon-markup">
				SVG for <code>--ms-icon-{iconKey}</code>
			</label>
			<textarea
				id="theme-gen-icon-markup"
				className="theme-gen-code"
				rows={5}
				spellCheck={false}
				value={markup}
				placeholder={
					'<svg viewBox="0 0 24 24"><path d="..." fill="currentColor"/></svg>'
				}
				onChange={handleChange}
			/>
			<output className="theme-gen-ratio" data-bad="true">
				{problem}
			</output>
			<div className="theme-gen-row">
				<button type="button" className="theme-gen-button" onClick={onUseStock}>
					Use stock icon
				</button>
				<button
					type="button"
					className="theme-gen-button theme-gen-primary"
					onClick={handleApply}
				>
					Apply icon
				</button>
			</div>
		</fieldset>
	);
}

/** The icon table: every `--ms-icon-*` token, replaced by pasting an SVG. */
export function IconsPanel(props: Readonly<PanelProps>) {
	const [selectedKey, setSelectedKey] = useState<string | null>(null);

	const handlePick = (key: string) => () =>
		setSelectedKey(selectedKey === key ? null : key);
	const editor = selectedKey ? (
		<IconEditor
			key={selectedKey}
			iconKey={selectedKey}
			onApply={(image) => props.onEdit({ [`--ms-icon-${selectedKey}`]: image })}
			onUseStock={() => props.onEdit({ [`--ms-icon-${selectedKey}`]: '' })}
		/>
	) : null;

	return (
		<>
			<PanelHeading title="Icons" hint="paste an SVG to replace one" />
			<div className="theme-gen-icons">
				{ICON_KEYS.map((key) => (
					<button
						key={key}
						type="button"
						aria-pressed={selectedKey === key}
						data-changed={props.theme.has(`--ms-icon-${key}`)}
						onClick={handlePick(key)}
					>
						<IconPreview image={readThemeValue(props, `--ms-icon-${key}`)} />
						{key}
					</button>
				))}
			</div>
			{editor}
		</>
	);
}
