import { expect, test } from 'vitest';

import { buildUnRegistrations } from '#theme/build_un_registrations.ts';

test('should register each --un-* variable the utilities read without inheritance', () => {
	const css = buildUnRegistrations();

	expect(css).toContain('@property --un-duration{syntax:"*";inherits:false}');
	expect(css).toContain('@property --un-rotate-x{syntax:"*";inherits:false}');
	expect(css).not.toContain('initial-value');
});
