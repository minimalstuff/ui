import type { BottomSheetDefaults } from '#components/bottom_sheet/bottom_sheet';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type BottomSheetState = BottomSheetDefaults & {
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
		createState('open height auto', { height: 'auto' }),
		createState('open height fixed radius xl', {
			height: 'fixed',
			radius: 'xl',
		}),
		createState('open expandable with footer', {
			expandable: true,
			hasFooter: true,
		}),
		createState('open expanded', { expandable: true }),
		createState('open not dismissible radius none', {
			isDismissible: false,
			radius: 'none',
		}),
		createState('open unstyled expandable with footer', {
			unstyled: true,
			expandable: true,
			hasFooter: true,
		}),
	],
};
