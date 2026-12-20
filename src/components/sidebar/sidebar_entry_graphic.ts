import type { ReactNode } from 'react';

import type { IconValue } from '#components/shared/icon_value';

/**
 * What an entry is recognised by once its label is gone: an icon or an avatar,
 * both optional. An entry with neither has no room reserved for one in the
 * expanded column, and shows the initial of its label in the narrowed columns.
 */
export type SidebarEntryGraphic =
	| {
			/** An icon class (for example `i-mdi-magnify`) or an element such as an `<svg>`. Decorative: the label names the entry. */
			icon?: IconValue;
			avatar?: never;
	  }
	| {
			/** Replaces the icon, typically the user's `<Avatar decorative size="xs" />`. */
			avatar: ReactNode;
			icon?: never;
	  };
