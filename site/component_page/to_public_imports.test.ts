import { describe, expect, it } from 'vitest';

import { toPublicImports } from '#site/component_page/to_public_imports.ts';

describe('toPublicImports', () => {
	it('should import the library by its package name and leave other imports alone', () => {
		const source =
			"import { useState } from 'react';\nimport { Button } from '#components/button/button';\n";

		expect(toPublicImports(source)).toBe(
			"import { useState } from 'react';\nimport { Button } from '@minimalstuff/ui';"
		);
	});

	it('should import once what an example takes from several modules', () => {
		const source =
			"import { Button } from '#components/button/button';\nimport type { Radius } from '#components/shared/radius';\n\nexport const radius = 'md';\n";

		expect(toPublicImports(source)).toBe(
			"import { Button, type Radius } from '@minimalstuff/ui';\n\nexport const radius = 'md';"
		);
	});
});
