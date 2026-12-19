import type { ReactNode } from 'react';

/** What an entry is recognised by once its label is gone: an icon, or an avatar. */
export type SidebarEntryGraphic =
	| {
			/** UnoCSS icon class, for example `i-mdi-magnify`. Decorative: the label names the entry. */
			icon: string;
			avatar?: never;
	  }
	| {
			/** Replaces the icon, typically the user's `<Avatar decorative size="xs" />`. */
			avatar: ReactNode;
			icon?: never;
	  };
