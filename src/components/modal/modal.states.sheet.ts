import type { ModalDefaults } from '#components/modal/modal';
import type {
	ComponentState,
	StateManifest,
} from '#storybook/states/state_manifest.ts';

export type ModalSheetState = ModalDefaults & { label: string };

function createState(
	name: string,
	props: Readonly<Omit<ModalSheetState, 'label' | 'phoneLayout'>>
): ComponentState<ModalSheetState> {
	return { name, props: { label: name, phoneLayout: 'sheet', ...props } };
}

/** Reaches every radius step and width of the sheet layout with as few dialogs as possible. */
export const MODAL_SHEET_STATES: StateManifest<ModalSheetState> = {
	component: 'Modal',
	pseudoStates: [],
	states: [
		createState('sheet sm radius none fixed height', {
			size: 'sm',
			radius: 'none',
			height: 'fixed',
		}),
		createState('sheet lg radius sm', { size: 'lg', radius: 'sm' }),
		createState('sheet xl radius md', { size: 'xl', radius: 'md' }),
		createState('sheet md radius lg', { size: 'md', radius: 'lg' }),
		createState('sheet md radius xl', { size: 'md', radius: 'xl' }),
		createState('sheet md radius full', { size: 'md', radius: 'full' }),
	],
};
