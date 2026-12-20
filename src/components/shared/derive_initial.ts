// Segment by grapheme rather than slicing code units: `charAt(0)` cuts a
// surrogate pair in half, and even iterating code points splits clusters
// that read as one character (a flag, an emoji carrying a skin tone).
const GRAPHEME_SEGMENTER = new Intl.Segmenter(undefined, {
	granularity: 'grapheme',
});

/** The first character of `text`, upper-cased, or an empty string for a blank text. */
export function deriveInitial(text: string): string {
	const trimmedText = text.trim();
	if (trimmedText.length === 0) return '';

	const [firstGrapheme] = GRAPHEME_SEGMENTER.segment(trimmedText);
	return firstGrapheme.segment.toUpperCase();
}
