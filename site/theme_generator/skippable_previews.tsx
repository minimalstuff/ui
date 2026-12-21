import { useId, useRef, type MouseEvent, type ReactNode } from 'react';

type SkippablePreviewsProps = {
	children: ReactNode;
};

/**
 * A skip link before the preview frames, so the keyboard can get past every
 * control they hold. It moves focus itself: a hash jump would change the
 * address of the page, which the tabs of a component read.
 */
export function SkippablePreviews({
	children,
}: Readonly<SkippablePreviewsProps>) {
	const endId = useId();
	const endReference = useRef<HTMLSpanElement>(null);

	const handleSkip = (event: MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();
		endReference.current?.focus();
	};

	return (
		<>
			<a className="theme-gen-skip" href={`#${endId}`} onClick={handleSkip}>
				Skip the previews
			</a>
			{children}
			<span
				ref={endReference}
				id={endId}
				className="theme-gen-skip theme-gen-skip-end"
				tabIndex={-1}
			>
				End of previews
			</span>
		</>
	);
}
