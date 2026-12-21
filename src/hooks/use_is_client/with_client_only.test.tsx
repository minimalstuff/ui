import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { withClientOnly } from '#hooks/use_is_client/with_client_only';

function Message({ text }: Readonly<{ text: string }>) {
	return <p>{text}</p>;
}

describe('withClientOnly', () => {
	test('should render nothing on the first render', () => {
		const ClientOnlyMessage = withClientOnly(Message);

		render(<ClientOnlyMessage text="Hello" />);

		expect(screen.queryByText('Hello')).toBeNull();
	});

	test('should render the component with its props once the client has mounted', async () => {
		const ClientOnlyMessage = withClientOnly(Message);

		render(<ClientOnlyMessage text="Hello" />);

		await waitFor(() => {
			expect(screen.getByText('Hello')).toBeInTheDocument();
		});
	});
});
