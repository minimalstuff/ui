import type { ReactNode } from 'react';

type PageHeadingProps = {
	readonly title: string;
	readonly eyebrow?: string;
	readonly children?: ReactNode;
};

/** The top of a page of the site: an optional breadcrumb, the title and a lead paragraph. */
export const PageHeading = ({
	title,
	eyebrow,
	children,
}: Readonly<PageHeadingProps>) => (
	<header className="flex flex-col items-start gap-2">
		{eyebrow && (
			<p className="m-0 text-sm text-[var(--ms-color-ink-muted)]">{eyebrow}</p>
		)}
		<h1 className="m-0 text-3xl font-semibold">{title}</h1>
		{children && (
			<div className="max-w-2xl text-[var(--ms-color-ink-muted)]">
				{children}
			</div>
		)}
	</header>
);
