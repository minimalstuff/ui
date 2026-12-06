import clsx from 'clsx';
import type { ReactNode } from 'react';

import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';

type NavRailListProps = {
	slot: UISlotName;
	unstyled: boolean;
	className?: string;
	children: ReactNode;
};

export const NavRailList = ({
	slot,
	unstyled,
	className,
	children,
}: Readonly<NavRailListProps>) => (
	<ul
		// oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari with VoiceOver drops list semantics from a list styled with `list-style: none` unless the role is explicit
		role="list"
		className={clsx(
			'ms-flex ms-shrink-0 ms-flex-col',
			!unstyled && 'ms-gap-1',
			className
		)}
		{...slotAttribute(slot)}
	>
		{children}
	</ul>
);
