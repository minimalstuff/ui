import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ComponentDefaultsExample } from '#components/ui_provider/examples/component_defaults.example';
import { FrenchExample } from '#components/ui_provider/examples/french.example';

describe('UIProvider', () => {
	it('should apply the defaults of the provider and let the props of an instance win', () => {
		render(<ComponentDefaultsExample />);

		const providerLook = screen.getByRole('button', { name: 'Provider look' });
		const instanceLook = screen.getByRole('button', { name: 'Instance look' });

		expect(providerLook).toHaveAttribute('data-ms-slot', 'button');
		expect(providerLook).not.toHaveClass('ms-bg-primary');
		expect(instanceLook).toHaveClass('ms-bg-primary');
		expect(screen.getByRole('tablist')).toHaveAttribute(
			'data-ms-slot',
			'tabs-list'
		);
	});

	it('should translate the labels of the library when given French labels', async () => {
		render(<FrenchExample />);

		await userEvent.click(
			screen.getByRole('button', { name: 'Ouvrir la confirmation' })
		);

		const confirmButton = await screen.findByRole('button', {
			name: 'Confirmer',
		});
		await waitFor(() => expect(confirmButton).toBeVisible());
		await waitFor(() =>
			expect(screen.getByRole('button', { name: 'Annuler' })).toBeVisible()
		);
	});
});
