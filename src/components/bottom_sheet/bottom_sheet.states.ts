import type { BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

type BottomSheetState = BottomSheetDefaults & {
	label: string;
	expandable?: boolean;
	hasFooter?: boolean;
	isDismissible?: boolean;
};

function createState(
	name: string,
	props: Readonly<Omit<BottomSheetState, 'label'>>
): ComponentState<BottomSheetState> {
	return { name, props: { label: name, ...props } };
}

/** Each state combines several variants: every one stays on screen, and the style check walks every element of every dialog. */
export const BOTTOM_SHEET_STATES: StateManifest<BottomSheetState> = {
	component: 'BottomSheet',
	pseudoStates: ['hover', 'active', 'focus-visible'],
	states: [
		createState('height auto', { height: 'auto' }),
		createState('height fixed radius xl', { height: 'fixed', radius: 'xl' }),
		createState('expandable with footer', {
			expandable: true,
			hasFooter: true,
		}),
		createState('expanded', { expandable: true }),
		createState('not dismissible radius none', {
			isDismissible: false,
			radius: 'none',
		}),
		createState('unstyled expandable with footer', {
			unstyled: true,
			expandable: true,
			hasFooter: true,
		}),
	],
};
