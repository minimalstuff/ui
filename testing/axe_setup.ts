import { afterEach } from 'vitest';

import { expectNoAxeViolations } from '#testing/expect_no_axe_violations.ts';

afterEach(async () => {
	await expectNoAxeViolations(document.body);
});
