import clsx from 'clsx';
import { useState } from 'react';

import { type CharacterCountDefaults } from '#components/character_count/character_count_defaults';
import { slotAttribute, type UISlotName } from '#components/shared/ui_slot';
import { useLabels } from '#components/ui_provider/use_labels';

const CHARACTER_COUNT_STYLES =
	'ms-scheme ms-font-base ms-text-xs ms-text-ink-subtle ms-mt-1 ms-text-right';

const LOW_REMAINING_RATIO = 0.1;

type RemainingZone = 'ok' | 'low' | 'empty';

function getRemainingZone(
	current: number,
	max: number | undefined
): RemainingZone {
	if (max === undefined) return 'ok';
	const remainingCount = max - current;
	if (remainingCount <= 0) return 'empty';
	const lowThreshold = Math.max(1, Math.ceil(max * LOW_REMAINING_RATIO));
	return remainingCount <= lowThreshold ? 'low' : 'ok';
}

type BoundStatus = 'ok' | 'atLimit' | 'overLimit';

function getBoundStatusClass(status: BoundStatus, unstyled: boolean): string {
	if (unstyled) return '';
	if (status === 'overLimit') return 'ms-text-danger-ink';
	if (status === 'atLimit') return 'ms-text-warning-ink';
	return '';
}

export type CharacterCountSlotName = Extract<
	UISlotName,
	'character-count' | 'input-character-count' | 'textarea-character-count'
>;

export interface CharacterCountProps extends CharacterCountDefaults {
	/** The current length of the text. */
	current: number;
	/** Minimum length. */
	min?: number;
	/** Maximum length. */
	max?: number;
	/** Shows the minimum as a labelled count (`x/y min`). */
	showMin?: boolean;
	/** Shows the maximum as a labelled count (`x/y max`). */
	showMax?: boolean;
	/** Id of the counter, so a field can point to it with `aria-describedby`. */
	id?: string;
}

/** The props of `CharacterCountBase`: those of `CharacterCount`, plus the slot it renders when it is a part of a field. */
export type CharacterCountBaseProps = CharacterCountProps & {
	slotName?: CharacterCountSlotName;
};

/** @internal `CharacterCount` without the `UIProvider` defaults of its type, for the counter of `Input` and `Textarea`. */
export function CharacterCountBase({
	current,
	min,
	max,
	showMin,
	showMax,
	unstyled = false,
	id,
	className,
	slotName = 'character-count',
}: Readonly<CharacterCountBaseProps>) {
	const labels = useLabels();
	const zone = getRemainingZone(current, max);
	const [announcement, setAnnouncement] = useState({ zone, message: '' });

	if (announcement.zone !== zone) {
		const remainingCount = Math.max(0, (max ?? 0) - current);
		setAnnouncement({
			zone,
			message: zone === 'ok' ? '' : labels.charactersRemaining(remainingCount),
		});
	}

	const showLabels = showMin === true || showMax === true;

	const minStatus: BoundStatus =
		min !== undefined && current <= min ? 'atLimit' : 'ok';
	const maxStatus: BoundStatus =
		max !== undefined && current > max
			? 'overLimit'
			: max !== undefined && current >= max
				? 'atLimit'
				: 'ok';

	const minText = showLabels
		? `${current}/${min} min`
		: `${current} (min ${min})`;
	const maxText = showLabels ? `${current}/${max} max` : `${current}/${max}`;

	return (
		<>
			<div
				id={id}
				className={clsx(!unstyled && CHARACTER_COUNT_STYLES, className)}
				{...slotAttribute(slotName)}
			>
				{showMin && min !== undefined && (
					<span
						className={getBoundStatusClass(minStatus, unstyled)}
						{...slotAttribute('character-count-value')}
					>
						{minText}
					</span>
				)}
				{showMin && showMax && ' · '}
				{showMax && max !== undefined && (
					<span
						className={getBoundStatusClass(maxStatus, unstyled)}
						{...slotAttribute('character-count-value')}
					>
						{maxText}
					</span>
				)}
				{!showMin && !showMax && max !== undefined && (
					<span
						className={getBoundStatusClass(maxStatus, unstyled)}
						{...slotAttribute('character-count-value')}
					>
						{maxText}
					</span>
				)}
				{!showMin && !showMax && min !== undefined && max === undefined && (
					<span
						className={getBoundStatusClass(minStatus, unstyled)}
						{...slotAttribute('character-count-value')}
					>
						{minText}
					</span>
				)}
			</div>
			<span aria-live="polite" className="ms-sr-only">
				{announcement.message}
			</span>
		</>
	);
}
