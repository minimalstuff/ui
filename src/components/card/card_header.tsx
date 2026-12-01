import clsx from 'clsx';
import type { ReactNode } from 'react';

import { type CardTitleSize } from '#components/card/card_defaults';
import { slotAttribute } from '#components/shared/ui_slot';

export type { CardTitleSize } from '#components/card/card_defaults';

export type CardHeadingLevel = 2 | 3 | 4;

const TITLE_SIZE_CLASSES: Record<CardTitleSize, string> = {
	sm: 'ms-text-base',
	md: 'ms-text-lg',
};

const HEADER_MARGIN_CLASSES: Record<CardTitleSize, string> = {
	sm: 'ms-mb-3',
	md: 'ms-mb-4',
};

const HEADING_TAGS = {
	2: 'h2',
	3: 'h3',
	4: 'h4',
} as const;

export interface CardHeaderProps {
	title: ReactNode;
	titleId: string;
	level: CardHeadingLevel;
	size: CardTitleSize;
	description?: ReactNode;
	actions?: ReactNode;
	className?: string;
}

/**
 * Title block of a `Card`. Split out because its three slots each have their
 * own layout rule: `actions` sits opposite the title on the same row, while
 * `description` stacks under both.
 */
export function CardHeader({
	title,
	titleId,
	level,
	size,
	description,
	actions,
	className,
}: Readonly<CardHeaderProps>) {
	const Heading = HEADING_TAGS[level];

	return (
		<div
			className={clsx(HEADER_MARGIN_CLASSES[size], className)}
			{...slotAttribute('card-header')}
		>
			<div
				className="ms-flex ms-items-center ms-justify-between ms-gap-4"
				{...slotAttribute('card-header-row')}
			>
				<Heading
					id={titleId}
					className={clsx(
						TITLE_SIZE_CLASSES[size],
						'ms-font-heading ms-text-ink'
					)}
					{...slotAttribute('card-title')}
				>
					{title}
				</Heading>
				{actions}
			</div>
			{description && (
				<p
					className="ms-mt-1 ms-text-sm ms-text-ink-subtle"
					{...slotAttribute('card-description')}
				>
					{description}
				</p>
			)}
		</div>
	);
}
