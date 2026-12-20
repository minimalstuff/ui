import type { ComponentType } from 'react';

import {
	OverviewAlert,
	OverviewAppBar,
	OverviewAvatar,
	OverviewBadge,
	OverviewCard,
	OverviewChip,
	OverviewCopyButton,
	OverviewHighlight,
	OverviewIconButton,
	OverviewKbd,
	OverviewNotice,
	OverviewSpinner,
	OverviewSplitButton,
	OverviewThemeToggle,
	OverviewToolbar,
} from '#overview/overview_cards';

function withId<TProps extends object>(
	Component: ComponentType<TProps>,
	id: string
) {
	return Object.assign(Component, { id });
}

/** The Overview cards of the components whose stories moved to the docs site: each renders the component itself, under the id its story had. */
export const OVERVIEW_ICON_BUTTON = withId(
	OverviewIconButton,
	'components-iconbutton--default'
);
export const OVERVIEW_SPLIT_BUTTON = withId(
	OverviewSplitButton,
	'components-splitbutton--default'
);
export const OVERVIEW_COPY_BUTTON = withId(
	OverviewCopyButton,
	'components-copybutton--custom-control'
);
export const OVERVIEW_THEME_TOGGLE = withId(
	OverviewThemeToggle,
	'components-themetoggle--default'
);
export const OVERVIEW_CHIP = withId(OverviewChip, 'components-chip--default');
export const OVERVIEW_SPINNER = withId(
	OverviewSpinner,
	'components-spinner--default'
);
export const OVERVIEW_APP_BAR = withId(
	OverviewAppBar,
	'components-appbar--default'
);
export const OVERVIEW_AVATAR = withId(
	OverviewAvatar,
	'components-avatar--default'
);
export const OVERVIEW_BADGE = withId(
	OverviewBadge,
	'components-badge--default'
);
export const OVERVIEW_CARD = withId(OverviewCard, 'components-card--default');
export const OVERVIEW_KBD = withId(OverviewKbd, 'components-kbd--default');
export const OVERVIEW_HIGHLIGHT = withId(
	OverviewHighlight,
	'components-highlight--default'
);
export const OVERVIEW_TOOLBAR = withId(
	OverviewToolbar,
	'components-toolbar--default'
);
export const OVERVIEW_ALERT = withId(
	OverviewAlert,
	'components-alert--default'
);
export const OVERVIEW_NOTICE = withId(
	OverviewNotice,
	'components-notice--default'
);
