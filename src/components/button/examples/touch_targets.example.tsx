import type { CSSProperties } from 'react';

import { Button } from '#components/button/button';
import { Input } from '#components/input/input';

const TOUCH_TARGET_STYLE = {
	'--ms-control-min-height': '2.75rem',
} as CSSProperties;

export function TouchTargetsExample() {
	return (
		<div style={TOUCH_TARGET_STYLE} className="flex items-end gap-2">
			<Input label="Name" />
			<Button>Save</Button>
		</div>
	);
}
