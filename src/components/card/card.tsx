import clsx from 'clsx';
import { useId, type ReactNode } from 'react';

import {
	type CardDefaults,
	type CardPadding,
} from '#components/card/card_defaults';
import {
	CardHeader,
	type CardHeadingLevel,
} from '#components/card/card_header';
import { getRadiusClass } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { CardHeadingLevel } from '#components/card/card_header';

export type {
	CardDefaults,
	CardPadding,
	CardTitleSize,
} from '#components/card/card_defaults';

const PADDING_CLASSES: Record<CardPadding, string> = {
	none: '',
	sm: 'ms-p-4',
	md: 'ms-p-6',
	lg: 'ms-p-8',
};

export interface CardProps extends CardDefaults {
	/** The content of the card. */
	children: ReactNode;
	/** Title of the card. It adds the header and makes the card a labelled region. */
	title?: ReactNode;
	/** Text under the title. Needs a `title`. */
	description?: ReactNode;
	/** Buttons opposite the title. Needs a `title`. */
	actions?: ReactNode;
	/** Level of the title heading, `2` by default: match the page hierarchy. */
	headingLevel?: CardHeadingLevel;
}

/**
 * A section container: surface, border, radius, padding. Pass `title` (plus
 * optionally `description` and `actions`, which sit opposite the title) to
 * get the standard header, or omit all three and lay the section out inside
 * `children` yourself.
 *
 * A titled card is also a labelled `region`, so screen reader users can jump
 * between sections by name — worth it on a settings page stacking seven of
 * them. Untitled cards stay plain `div`s rather than adding nameless
 * landmarks. Set `headingLevel` when the card sits under an existing heading:
 * the default `h2` is right at the top level of a page and wrong nested.
 *
 * Set `titleSize` to `'sm'` in narrow containers such as drawers: the title
 * gets smaller and the header takes less space.
 *
 * `unstyled` strips the surface, border, radius and padding; the header
 * markup stays, since that is structure rather than skin.
 */
export function Card(cardProps: Readonly<CardProps>) {
	const {
		children,
		title,
		description,
		actions,
		headingLevel = 2,
		titleSize = 'md',
		padding = 'md',
		radius,
		unstyled = false,
		className,
		headerClassName,
	} = useComponentDefaults('Card', cardProps);
	const titleId = useId();
	const hasTitle = Boolean(title);

	return (
		<div
			role={hasTitle ? 'region' : undefined}
			aria-labelledby={hasTitle ? titleId : undefined}
			className={clsx(
				!unstyled && [
					'ms-scheme ms-font-base ms-border',
					'ms-card-bg ms-card-border ms-card-backdrop',
					getRadiusClass(radius, 'panel'),
					PADDING_CLASSES[padding],
				],
				className
			)}
			{...slotAttribute('card')}
		>
			{hasTitle && (
				<CardHeader
					title={title}
					titleId={titleId}
					level={headingLevel}
					size={titleSize}
					description={description}
					actions={actions}
					className={headerClassName}
				/>
			)}
			{children}
		</div>
	);
}
