import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';

import { buttonDocs } from '#components/button/button.docs';
import { Playground } from '#site/component_page/playground/playground.tsx';
import { usePlaygroundValues } from '#site/component_page/playground/use_playground_values.ts';

const PlaygroundHarness = () => {
	const { values, setValue } = usePlaygroundValues(buttonDocs, []);
	return (
		<Playground
			docs={buttonDocs}
			props={[]}
			values={values}
			onValueChange={setValue}
		/>
	);
};

function readSnippet(): string {
	return screen.getByRole('region', { name: 'playground code' }).textContent;
}

describe('Playground', () => {
	it('should update the component and its code when a control changes', () => {
		render(<PlaygroundHarness />);

		fireEvent.click(screen.getByRole('switch', { name: 'loading' }));

		expect(
			screen.getByRole('button', { name: /Save changes/ })
		).toHaveAttribute('aria-busy', 'true');
		expect(readSnippet()).toContain('loading');
	});

	it('should disable the controls that unstyled forbids', () => {
		render(<PlaygroundHarness />);

		fireEvent.click(screen.getByRole('switch', { name: 'unstyled' }));

		expect(screen.getByRole('combobox', { name: 'color' })).toBeDisabled();
	});

	it('should have no accessibility violation axe can find', async () => {
		const { container } = render(<PlaygroundHarness />);

		expect(await axe(container)).toHaveNoViolations();
	});
});
