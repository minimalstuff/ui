import type { ReactNode } from 'react';

/** An avatar comes after the label in the DOM, like the icon: a row draws it first. */
export function toSidebarAvatar(avatar: ReactNode): ReactNode {
	if (!avatar) return undefined;
	return <span className="ms-order-first ms-flex ms-shrink-0">{avatar}</span>;
}
