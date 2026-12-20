import clsx from 'clsx';

import { type HighlightDefaults } from '#components/highlight/highlight_defaults';
import { getRadiusClass } from '#components/shared/radius';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';
import {
	type HighlightSegment,
	splitIntoHighlightSegments,
} from '#lib/split_into_highlight_segments';

export interface HighlightProps extends HighlightDefaults {
	/** The full text to render. */
	text: string;
	/** Flat `[start0, end0, start1, end1, ...]` offsets, ascending and not overlapping, marking the matched parts of `text`. */
	ranges: readonly number[];
}

export type { HighlightDefaults } from '#components/highlight/highlight_defaults';

const MARK_CLASSES =
	'ms-scheme ms-font-base ms-bg-highlight ms-text-on-highlight';

type PositionedHighlightSegment = HighlightSegment & { start: number };

/**
 * Pairs each segment with its start offset within the original text.
 * Segments are non-overlapping and cover `text` end to end, so the running
 * start offset is a stable, unique key without relying on array position.
 */
function positionHighlightSegments(
	segments: readonly HighlightSegment[]
): PositionedHighlightSegment[] {
	let cursor = 0;

	return segments.map((segment) => {
		const start = cursor;
		cursor += segment.text.length;

		return { ...segment, start };
	});
}

export function Highlight(highlightProps: Readonly<HighlightProps>) {
	const {
		text,
		ranges,
		radius,
		unstyled = false,
		markClassName,
	} = useComponentDefaults('Highlight', highlightProps);
	const segments = splitIntoHighlightSegments(text, ranges);
	const positionedSegments = positionHighlightSegments(segments);

	return (
		<>
			{positionedSegments.map((segment) =>
				segment.isMatch ? (
					<mark
						key={segment.start}
						className={clsx(
							!unstyled && [getRadiusClass(radius, 'mark'), MARK_CLASSES],
							markClassName
						)}
						{...slotAttribute('highlight-mark')}
					>
						{segment.text}
					</mark>
				) : (
					<span key={segment.start}>{segment.text}</span>
				)
			)}
		</>
	);
}
