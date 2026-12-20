import clsx from 'clsx';
import { useState } from 'react';

import { type AvatarDefaults } from '#components/avatar/avatar_defaults';
import { BUTTON_COLOR_TOKENS } from '#components/shared/button_styles';
import { getRadiusClass } from '#components/shared/radius';
import { type ControlSize } from '#components/shared/sizes';
import { slotAttribute } from '#components/shared/ui_slot';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

export type { ButtonColor as AvatarColor } from '#components/shared/button_styles';

export type AvatarSize = ControlSize;

// Each step keeps the initial at roughly 40-45% of the circle: a fixed text
// size makes the letter shrink into an empty disc as the avatar grows.
const SIZE_CLASSES: Record<AvatarSize, string> = {
	xs: 'ms-h-6 ms-w-6 ms-text-xs',
	sm: 'ms-h-8 ms-w-8 ms-text-sm',
	md: 'ms-h-10 ms-w-10 ms-text-base',
	lg: 'ms-h-12 ms-w-12 ms-text-xl',
};

export interface AvatarProps extends AvatarDefaults {
	/** Full name: the initial is derived from it, and it is the accessible name unless the avatar is `decorative`. */
	name: string;
	/** Picture URL. The initial shows instead when it fails to load. */
	src?: string;
	/** Hides the avatar from assistive tech and gives it no accessible name. Use it when the name is written next to the avatar, so a screen reader does not read it twice. The initial still derives from `name`. */
	decorative?: boolean;
}

export type { AvatarDefaults } from '#components/avatar/avatar_defaults';

// Segment by grapheme rather than slicing code units: `charAt(0)` cuts a
// surrogate pair in half, and even iterating code points splits clusters
// that read as one character (a flag, an emoji carrying a skin tone).
const GRAPHEME_SEGMENTER = new Intl.Segmenter(undefined, {
	granularity: 'grapheme',
});

function deriveInitial(name: string): string {
	const trimmedName = name.trim();
	if (trimmedName.length === 0) return '';

	const [firstGrapheme] = GRAPHEME_SEGMENTER.segment(trimmedName);
	return firstGrapheme.segment.toUpperCase();
}

/**
 * The picture of a person, or the initial of `name` when there is none.
 * Labelled with the full `name` so screen readers announce the person rather
 * than a stray letter; the `<img>` itself stays out of the accessibility
 * tree to avoid announcing it twice.
 *
 * A `src` that fails to load falls back to the initial — remote avatars go
 * missing (deleted accounts, rate limits), and a broken-image glyph in a
 * circle looks like a bug. Pointing `src` at a different URL retries.
 *
 * Next to the visible name of the person, set `decorative`: the avatar then
 * leaves the accessibility tree and the name is read once.
 *
 * A missing name is the caller's call to make: this renders whatever `name`
 * starts with, and an empty circle for a blank string, rather than inventing
 * a placeholder identity.
 */
export function Avatar(avatarProps: Readonly<AvatarProps>) {
	const {
		name,
		src,
		decorative = false,
		size = 'sm',
		color = 'primary',
		radius,
		unstyled = false,
		className,
	} = useComponentDefaults('Avatar', avatarProps);
	const [failedSource, setFailedSource] = useState<string | null>(null);
	const isShowingImage = src !== undefined && src !== failedSource;
	// An `img` role with no accessible name is an error, not a nameless
	// picture: a blank name means there is nobody to announce, so the whole
	// circle becomes decoration instead, as does an avatar marked `decorative`.
	const isAnnounced = !decorative && name.trim().length > 0;

	const handleImageError = () => setFailedSource(src ?? null);

	const content = isShowingImage ? (
		<img
			src={src}
			alt=""
			onError={handleImageError}
			className="ms-h-full ms-w-full ms-object-cover"
			{...slotAttribute('avatar-image')}
		/>
	) : (
		<span aria-hidden="true">{deriveInitial(name)}</span>
	);

	return (
		<span
			role={isAnnounced ? 'img' : undefined}
			aria-label={isAnnounced ? name : undefined}
			aria-hidden={isAnnounced ? undefined : true}
			className={clsx(
				'ms-inline-flex ms-flex-shrink-0 ms-items-center ms-justify-center ms-overflow-hidden',
				SIZE_CLASSES[size],
				!unstyled && ['ms-scheme ms-font-base', getRadiusClass(radius, 'pill')],
				// The filled circle is the backdrop for the initial. A picture
				// covers it, and its `border-transparent` would only let the fill
				// bleed out as a ring around the image.
				!unstyled &&
					!isShowingImage && [
						'ms-border ms-font-semibold',
						BUTTON_COLOR_TOKENS[color].solid,
					],
				className
			)}
			{...slotAttribute('avatar')}
		>
			{content}
		</span>
	);
}
