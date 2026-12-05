import type { BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type BottomSheetHeaderlessState = BottomSheetDefaults & {
	label: string;
	isDismissible?: boolean;
};

function createState(
	name: string,
	props: Readonly<Omit<BottomSheetHeaderlessState, 'label'>>
): ComponentState<BottomSheetHeaderlessState> {
	return { name, props: { label: name, ...props } };
}

/** Sheets named by `aria-label` only: no header row. The unstyled one comes first so the styled sheets and their backdrops stack above it. */
export const BOTTOM_SHEET_HEADERLESS_STATES: StateManifest<BottomSheetHeaderlessState> =
	{
		component: 'BottomSheet',
		pseudoStates: ['hover', 'active', 'focus-visible'],
		states: [
			createState('unstyled without header', { unstyled: true }),
			createState('without header not dismissible', { isDismissible: false }),
			createState('without header', {}),
		],
	};
