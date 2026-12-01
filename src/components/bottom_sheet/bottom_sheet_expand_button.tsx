import clsx from 'clsx';

import { IconButtonBase } from '#components/icon_button/icon_button_base';
import {
	DEFAULT_ENTER_FULL_SCREEN_LABEL,
	DEFAULT_EXIT_FULL_SCREEN_LABEL,
} from '#components/ui_provider/ui_labels';
import { useLabels } from '#components/ui_provider/use_labels';

interface BottomSheetExpandButtonProps {
	isExpanded: boolean;
	onToggle: () => void;
	unstyled: boolean;
	className?: string;
}

/** @internal the header button of an `expandable` `BottomSheet`. Its name follows the state; it carries no `aria-pressed`. */
export function BottomSheetExpandButton({
	isExpanded,
	onToggle,
	unstyled,
	className,
}: Readonly<BottomSheetExpandButtonProps>) {
	const labels = useLabels();
	const icon = isExpanded ? 'ms-icon-collapse' : 'ms-icon-expand';
	const ariaLabel = isExpanded
		? (labels.exitFullScreen ?? DEFAULT_EXIT_FULL_SCREEN_LABEL)
		: (labels.enterFullScreen ?? DEFAULT_ENTER_FULL_SCREEN_LABEL);

	if (unstyled) {
		return (
			<IconButtonBase
				icon={icon}
				onClick={onToggle}
				aria-label={ariaLabel}
				className={clsx('ms-min-h-6 ms-min-w-6', className)}
				slotName="bottom-sheet-expand"
				unstyled
			/>
		);
	}

	return (
		<IconButtonBase
			icon={icon}
			onClick={onToggle}
			aria-label={ariaLabel}
			variant="subtle"
			size="sm"
			radius="full"
			className={className}
			slotName="bottom-sheet-expand"
		/>
	);
}
