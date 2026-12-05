import type { BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type BottomSheetCenteredState = BottomSheetDefaults & { label: string };

function createState(
	name: string,
	props: Readonly<Omit<BottomSheetCenteredState, 'label' | 'wideLayout'>>
): ComponentState<BottomSheetCenteredState> {
	return { name, props: { label: name, wideLayout: 'center', ...props } };
}

/** Reaches both heights, every kind of radius and `unstyled` in the centered layout. The unstyled one comes first so the styled ones stack above it. */
export const BOTTOM_SHEET_CENTERED_STATES: StateManifest<BottomSheetCenteredState> =
	{
		component: 'BottomSheet',
		pseudoStates: [],
		states: [
			createState('unstyled centered', { unstyled: true }),
			createState('centered radius none', { radius: 'none' }),
			createState('centered radius full', { radius: 'full' }),
			createState('centered fixed height', { height: 'fixed' }),
			createState('centered', {}),
		],
	};
