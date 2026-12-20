import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DefaultExample } from '#components/client_only/examples/default.example';
import { WithFallbackExample } from '#components/client_only/examples/with_fallback.example';

describe('ClientOnly', () => {
	it('should render its content once mounted on the client', async () => {
		render(<DefaultExample />);

		expect(await screen.findByText(/rendered only after/)).toBeVisible();
	});

	it('should replace the fallback with the content once mounted', async () => {
		render(<WithFallbackExample />);

		expect(await screen.findByText(/Client-only content/)).toBeVisible();
		await waitFor(() => expect(screen.queryByText('Loading…')).toBeNull());
	});
});
