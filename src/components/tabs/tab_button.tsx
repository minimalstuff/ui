import clsx from 'clsx';
import type { KeyboardEvent, Ref } from 'react';

import { DecorativeIcon } from '#components/shared/decorative_icon';
import type { Radius } from '#components/shared/radius';
import type { ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import type { TabItem } from '#components/tabs/tabs';
import {
	TAB_ICON_SIZE_CLASSES,
	tabClasses,
	tabIndicatorClasses,
	type TabsOrientation,
	type TabsVariant,
} from '#components/tabs/tabs_styles';

type TabButtonProps = {
	item: TabItem;
	isActive: boolean;
	hasMountedPanel: boolean;
	isTabStop: boolean;
	isFullWidth: boolean;
	variant: TabsVariant;
	orientation: TabsOrientation;
	size: ControlSize;
	radius: Radius | undefined;
	unstyled: boolean;
	className?: string;
	tabId: string;
	panelId: string;
	onSelect: () => void;
	onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
	ref?: Ref<HTMLButtonElement>;
	indicatorRef?: Ref<HTMLSpanElement>;
};

/** A single tab trigger in a `Tabs` tablist. */
export function TabButton({
	item,
	isActive,
	hasMountedPanel,
	isTabStop,
	isFullWidth,
	variant,
	orientation,
	size,
	radius,
	unstyled,
	className,
	tabId,
	panelId,
	onSelect,
	onKeyDown,
	ref,
	indicatorRef,
}: Readonly<TabButtonProps>) {
	const isDisabled = Boolean(item.disabled);

	return (
		<button
			ref={ref}
			id={tabId}
			role="tab"
			type="button"
			aria-selected={isActive}
			aria-disabled={item.disabled}
			aria-controls={hasMountedPanel ? panelId : undefined}
			tabIndex={isTabStop ? 0 : -1}
			disabled={item.disabled}
			onClick={onSelect}
			onKeyDown={onKeyDown}
			className={tabClasses({
				variant,
				orientation,
				size,
				radius,
				unstyled,
				isActive,
				isDisabled,
				isFullWidth,
				className,
			})}
			{...slotAttribute('tabs-tab')}
		>
			{isActive && !unstyled && (
				<span
					ref={indicatorRef}
					aria-hidden="true"
					className={tabIndicatorClasses({ variant, orientation, radius })}
					{...slotAttribute('tabs-indicator')}
				/>
			)}
			{item.icon && (
				<DecorativeIcon
					icon={item.icon}
					className={clsx(
						'ms-relative ms-shrink-0',
						TAB_ICON_SIZE_CLASSES[size]
					)}
					slot="tabs-icon"
				/>
			)}
			<span className="ms-relative">{item.title}</span>
			{item.badge ? <> {item.badge}</> : null}
		</button>
	);
}
