import { createElement } from 'react';

import { Button } from '#components/button/button';

/** The Button card of the Overview: it renders the component itself. */
export function OverviewButton() {
	return createElement(Button, null, 'Button');
}
