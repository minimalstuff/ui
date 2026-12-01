import type { BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type BottomSheetRadiusState = BottomSheetDefaults & { label: string };

const RADII = ['sm', 'md', 'lg', 'xl'] as const;

const RADIUS_STATES: readonly ComponentState<BottomSheetRadiusState>[] =
	RADII.map((radius) => {
		const name = `radius ${radius}`;
		return { name, props: { label: name, radius } };
	});

/** The top corner classes the main state story does not reach. */
export const BOTTOM_SHEET_RADIUS_STATES: StateManifest<BottomSheetRadiusState> =
	{
		component: 'BottomSheet',
		pseudoStates: [],
		states: RADIUS_STATES,
	};
