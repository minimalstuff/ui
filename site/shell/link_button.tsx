import type { AnchorHTMLAttributes } from 'react';

import { handleInternalLinkClick } from '#site/routing/navigate_to.ts';

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
	readonly isPrimary?: boolean;
};

const BASE_CLASSES =
	'inline-flex min-h-10 items-center rounded-lg border px-4 text-sm font-medium no-underline';
const PRIMARY_CLASSES =
	'border-[var(--ms-color-primary-border)] bg-[var(--ms-color-primary-soft)] text-[var(--ms-color-primary-ink)]';
const SECONDARY_CLASSES =
	'border-[var(--ms-color-border)] bg-[var(--ms-color-surface)] text-[var(--ms-color-ink)]';

/** A link drawn as a button, for a path of the site or an anchor of the page. */
export function LinkButton({
	isPrimary = false,
	href,
	onClick,
	children,
	...rest
}: Readonly<LinkButtonProps>) {
	const isAnchor = href?.startsWith('#') ?? false;
	return (
		<a
			{...rest}
			href={href}
			onClick={onClick ?? (isAnchor ? undefined : handleInternalLinkClick)}
			className={`${BASE_CLASSES} ${isPrimary ? PRIMARY_CLASSES : SECONDARY_CLASSES}`}
		>
			{children}
		</a>
	);
}
