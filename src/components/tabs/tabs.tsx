import '#components/tabs/tabs.css';

import { type ReactNode, useId, useRef } from 'react';

import type { IconValue } from '#components/shared/icon_value';
import { slotAttribute } from '#components/shared/ui_slot';
import { useControlledState } from '#components/shared/use_controlled_state';
import { TabButton } from '#components/tabs/tab_button';
import { TabPanel } from '#components/tabs/tab_panel';
import { type TabsDefaults } from '#components/tabs/tabs_defaults';
import {
	tabsListClasses,
	tabsPanelClasses,
	tabsRootClasses,
} from '#components/tabs/tabs_styles';
import { useTabIndicatorTransition } from '#components/tabs/use_tab_indicator_transition';
import {
	getTabStopIndex,
	useTabsKeyboardNavigation,
} from '#components/tabs/use_tabs_keyboard_navigation';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export interface TabItem {
	title: string;
	content: ReactNode;
	disabled?: boolean;
	/** A decorative icon before the title: an icon class (for example `i-mdi-home`) or an element such as an `<svg>`. */
	icon?: IconValue;
	/**
	 * Rendered after the title inside the tab button and part of the tab's
	 * accessible name. Meant for short text such as an error count ("1 error"),
	 * never a coloured dot alone. Separate from `title`, which is the React key
	 * and must stay stable.
	 */
	badge?: ReactNode;
}

export interface TabsProps extends TabsDefaults {
	/** The tabs, in order: a `title` and the `content` of its panel, optionally with an `icon`, a `badge` or `disabled`. */
	items: readonly TabItem[];
	/** Index of the selected tab, for a controlled set. Pair it with `onChange`. */
	value?: number;
	/** Index of the tab selected first when `value` is not set. Defaults to `0`. */
	defaultIndex?: number;
	/**
	 * Keeps every panel in the DOM and only hides the inactive ones, so React
	 * state (typed input, scroll position) inside a panel survives tab
	 * switches. Every tab then carries `aria-controls` pointing at its own
	 * panel. When `false`, only the active panel is rendered, so only the
	 * active tab carries `aria-controls` (it must reference an existing
	 * element; a dangling id fails `aria-valid-attr-value`). Defaults to
	 * `false`.
	 */
	keepMounted?: boolean;
	/** Accessible name of the tablist. Distinguishes several tab sets on one page. */
	'aria-label'?: string;
	/** Id of the element that names the tablist. Takes precedence over `aria-label`. */
	'aria-labelledby'?: string;
	/** Called with the index of the tab the user selects, by click or keyboard. */
	onChange?: (index: number) => void;
}

export type { TabsDefaults } from '#components/tabs/tabs_defaults';

export function Tabs(tabsProps: Readonly<TabsProps>) {
	const {
		items,
		value,
		defaultIndex = 0,
		variant = 'line',
		orientation = 'horizontal',
		size = 'md',
		radius,
		fullWidth = false,
		unstyled = false,
		animated = true,
		keepMounted = false,
		'aria-label': ariaLabel,
		'aria-labelledby': ariaLabelledby,
		className,
		tabListClassName,
		panelClassName,
		tabClassName,
		onChange,
	} = useComponentDefaults('Tabs', tabsProps);
	const [activeIndex, setActiveIndex] = useControlledState(value, defaultIndex);
	const id = useId();
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
	const indicatorRef = useRef<HTMLSpanElement>(null);

	const activateTab = (index: number) => {
		if (items[index]?.disabled) return;
		setActiveIndex(index);
		onChange?.(index);
	};

	const navigateToTab = (index: number) => {
		tabRefs.current[index]?.focus();
		activateTab(index);
	};

	const tabStopIndex = getTabStopIndex(items, activeIndex);

	const handleKeyDown = useTabsKeyboardNavigation({
		items,
		activeIndex: tabStopIndex,
		orientation,
		onNavigate: navigateToTab,
	});

	const panelClasses = tabsPanelClasses({
		orientation,
		unstyled,
		className: panelClassName,
	});
	const isContentAnimated = animated && !unstyled;

	const renderActivePanel = () => (
		<TabPanel
			panelId={`${id}-panel-${activeIndex}`}
			tabId={`${id}-tab-${activeIndex}`}
			isHidden={false}
			isAnimated={isContentAnimated}
			className={panelClasses}
			contentKey={activeIndex}
		>
			{items[activeIndex]?.content}
		</TabPanel>
	);

	const renderAllPanels = () =>
		items.map((item, index) => (
			<TabPanel
				key={item.title}
				panelId={`${id}-panel-${index}`}
				tabId={`${id}-tab-${index}`}
				isHidden={index !== activeIndex}
				isAnimated={isContentAnimated}
				className={panelClasses}
			>
				{item.content}
			</TabPanel>
		));

	useTabIndicatorTransition({
		activeIndex,
		indicatorRef,
		isAnimated: animated,
		orientation,
	});

	return (
		<div
			className={tabsRootClasses(orientation, className)}
			{...slotAttribute('tabs')}
		>
			<div
				role="tablist"
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledby}
				aria-orientation={orientation}
				className={tabsListClasses({
					variant,
					orientation,
					radius,
					unstyled,
					isFullWidth: fullWidth,
					className: tabListClassName,
				})}
				{...slotAttribute('tabs-list')}
			>
				{items.map((item, index) => (
					<TabButton
						key={item.title}
						ref={(el) => {
							tabRefs.current[index] = el;
						}}
						indicatorRef={indicatorRef}
						item={item}
						isActive={activeIndex === index}
						hasMountedPanel={keepMounted || activeIndex === index}
						isTabStop={tabStopIndex === index}
						isFullWidth={fullWidth}
						variant={variant}
						orientation={orientation}
						size={size}
						radius={radius}
						unstyled={unstyled}
						className={tabClassName}
						tabId={`${id}-tab-${index}`}
						panelId={`${id}-panel-${index}`}
						onSelect={() => activateTab(index)}
						onKeyDown={handleKeyDown}
					/>
				))}
			</div>
			{keepMounted ? renderAllPanels() : renderActivePanel()}
		</div>
	);
}
