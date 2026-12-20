import { createElement } from 'react';

import { Button } from '#components/button/button';

function OverviewButton() {
	return createElement(Button, null, 'Button');
}

/** The Button card of the Overview: its stories moved to the docs site, so the card renders the component itself. */
export const OVERVIEW_BUTTON = Object.assign(OverviewButton, {
	id: 'components-button--default',
});
