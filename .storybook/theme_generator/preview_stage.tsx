import { useState } from 'react';

import { ComponentsScene } from '#storybook/theme_generator/components_scene';
import { DashboardScene } from '#storybook/theme_generator/dashboard_scene';
import { OverviewScene } from '#storybook/theme_generator/overview_scene';
import { PreviewFrame } from '#storybook/theme_generator/preview_frame';
import { SegmentedButtons } from '#storybook/theme_generator/segmented_buttons';
import { SkippablePreviews } from '#storybook/theme_generator/skippable_previews';

export type PreviewView = 'light' | 'dark' | 'split';

type Scene = 'overview' | 'dashboard' | 'components';

const SCENE_OPTIONS = [
	{ value: 'overview', label: 'Overview' },
	{ value: 'dashboard', label: 'Dashboard' },
	{ value: 'components', label: 'All components' },
] as const;

const VIEW_OPTIONS = [
	{ value: 'light', label: 'Light' },
	{ value: 'dark', label: 'Dark' },
	{ value: 'split', label: 'Split' },
] as const;

const SCENES = {
	overview: OverviewScene,
	dashboard: DashboardScene,
	components: ComponentsScene,
};

type PreviewStageProps = {
	view: PreviewView;
	sheet: string;
	onViewChange: (view: PreviewView) => void;
};

/** The scene in one or two frames, one per colour mode, wearing the theme being edited. */
export function PreviewStage({
	view,
	sheet,
	onViewChange,
}: Readonly<PreviewStageProps>) {
	const [scene, setScene] = useState<Scene>('overview');
	const SceneComponent = SCENES[scene];
	const modes =
		view === 'split' ? (['light', 'dark'] as const) : ([view] as const);

	return (
		<div className="theme-gen-stage">
			<div className="theme-gen-bar">
				<SegmentedButtons
					label="Preview scene"
					options={SCENE_OPTIONS}
					value={scene}
					onChange={setScene}
				/>
				<SegmentedButtons
					label="Preview mode"
					options={VIEW_OPTIONS}
					value={view}
					onChange={onViewChange}
				/>
			</div>
			<SkippablePreviews>
				<div className="theme-gen-previews">
					{modes.map((mode) => (
						<PreviewFrame
							key={mode}
							mode={mode}
							sheet={sheet}
							title={`${scene} preview, ${mode} mode`}
						>
							<SceneComponent />
						</PreviewFrame>
					))}
				</div>
			</SkippablePreviews>
		</div>
	);
}
