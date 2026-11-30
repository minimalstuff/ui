import clsx from 'clsx';
import type { ReactNode } from 'react';

export type CardHeadingLevel = 2 | 3 | 4;

export type CardTitleSize = 'sm' | 'md';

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
}: Readonly<CardHeaderProps>) {
	const Heading = HEADING_TAGS[level];

	return (
		<div className={HEADER_MARGIN_CLASSES[size]}>
			<div className="ms-flex ms-items-center ms-justify-between ms-gap-4">
				<Heading
					id={titleId}
					className={clsx(
						TITLE_SIZE_CLASSES[size],
						'ms-font-heading ms-text-ink'
					)}
				>
					{title}
				</Heading>
				{actions}
			</div>
			{description && (
				<p className="ms-mt-1 ms-text-sm ms-text-ink-subtle">{description}</p>
			)}
		</div>
	);
}
