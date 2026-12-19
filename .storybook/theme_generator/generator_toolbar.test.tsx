import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, test, vi } from 'vitest';

import { GeneratorToolbar } from '#storybook/theme_generator/generator_toolbar';

const noop = () => undefined;

function OneStepToolbar({
	direction,
	onStep,
}: Readonly<{ direction: 'undo' | 'redo'; onStep: () => void }>) {
	const [hasStep, setHasStep] = useState(true);
	const handleStep = () => {
		onStep();
		setHasStep(false);
	};

	return (
		<GeneratorToolbar
			presetName="Stock"
			presetNames={['Stock']}
			canUndo={direction === 'undo' && hasStep}
			canRedo={direction === 'redo' && hasStep}
			issueCount={0}
			onPresetChange={noop}
			onUndo={handleStep}
			onRedo={handleStep}
			onReset={noop}
			onOpenContrast={noop}
			onOpenImport={noop}
			onOpenExport={noop}
		/>
	);
}

describe('GeneratorToolbar', () => {
	test.each([
		['undo', 'Undo'],
		['redo', 'Redo'],
	] as const)(
		'should keep focus on an exhausted %s button and ignore its clicks',
		(direction, name) => {
			const onStep = vi.fn<() => void>();
			render(<OneStepToolbar direction={direction} onStep={onStep} />);
			const button = screen.getByRole('button', { name });
			button.focus();

			fireEvent.click(button);
			fireEvent.click(button);

			expect(onStep).toHaveBeenCalledOnce();
			expect(button).toHaveAttribute('aria-disabled', 'true');
			expect(button).not.toBeDisabled();
			expect(document.activeElement).toBe(button);
		}
	);
});
