import type { MouseEvent } from 'react';

import { CONTENT_ID } from '#site/shell/content_id.ts';
import { focusContent } from '#site/shell/focus_content.ts';

/** Moves focus without writing the address, whose hash holds the open tab. */
function skipToContent(event: MouseEvent): void {
	event.preventDefault();
	focusContent();
}

export const SkipLink = () => (
	<a className="site-skip-link" href={`#${CONTENT_ID}`} onClick={skipToContent}>
		Skip to content
	</a>
);
