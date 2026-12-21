import { useState } from 'react';

import type { SidebarDemoArgs } from '#components/sidebar/examples/demo_args.example';

type DemoState = {
	isOpen: boolean;
	setIsOpen: (isOpen: boolean) => void;
	width: number | undefined;
	setWidth: (width: number | undefined) => void;
};

/**
 * The state an app keeps for its sidebar. Changing the `collapsed` control also
 * folds the column, so that the mode picked shows at once.
 */
export function useDemoState({
	initiallyOpen,
	collapsed,
}: Readonly<Pick<SidebarDemoArgs, 'initiallyOpen' | 'collapsed'>>): DemoState {
	const [isOpen, setIsOpen] = useState(initiallyOpen);
	const [width, setWidth] = useState<number>();
	const [shownOpening, setShownOpening] = useState(initiallyOpen);
	const [shownMode, setShownMode] = useState(collapsed);

	if (shownOpening !== initiallyOpen) {
		setShownOpening(initiallyOpen);
		setIsOpen(initiallyOpen);
	}
	if (shownMode !== collapsed) {
		setShownMode(collapsed);
		setIsOpen(false);
	}

	return { isOpen, setIsOpen, width, setWidth };
}
