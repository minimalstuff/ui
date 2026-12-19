import { useCallback, useEffect, useRef, useState } from 'react';

import {
	buildAnnouncement,
	type ThemeAction,
} from '#storybook/theme_generator/build_announcement.ts';
import { buildContrastLabel } from '#storybook/theme_generator/build_contrast_label.ts';

const ANNOUNCEMENT_REFRESH_DELAY = 0;
/** Long enough for a slider drag to settle before the contrast state is spoken. */
const CONTRAST_ANNOUNCEMENT_DELAY = 1_000;

type UseThemeAnnouncementsReturn = {
	message: string;
	announceAction: (action: ThemeAction) => void;
};

/**
 * The text of the generator's live region: the actions as they happen, and the
 * contrast state once it has changed and stopped moving.
 */
export function useThemeAnnouncements(
	issueCount: number | null
): UseThemeAnnouncementsReturn {
	const [message, setMessage] = useState('');
	const refreshTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
	const announcedIssueCount = useRef(issueCount);

	const announce = useCallback((next: string) => {
		clearTimeout(refreshTimeout.current);
		setMessage('');
		refreshTimeout.current = setTimeout(
			() => setMessage(next),
			ANNOUNCEMENT_REFRESH_DELAY
		);
	}, []);

	const announceAction = useCallback(
		(action: ThemeAction) => announce(buildAnnouncement(action)),
		[announce]
	);

	useEffect(() => () => clearTimeout(refreshTimeout.current), []);

	useEffect(() => {
		if (issueCount === announcedIssueCount.current) return;
		const contrastTimeout = setTimeout(() => {
			announcedIssueCount.current = issueCount;
			announce(`${buildContrastLabel(issueCount)}.`);
		}, CONTRAST_ANNOUNCEMENT_DELAY);
		return () => clearTimeout(contrastTimeout);
	}, [issueCount, announce]);

	return { message, announceAction };
}
