import '@testing-library/jest-dom/vitest';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { memo, useEffect, useState, type ReactNode } from 'react';
import { describe, expect, test } from 'vitest';

import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';
import { UIProvider } from '#components/ui_provider/ui_provider';
import { useComponentDefaults } from '#components/ui_provider/use_component_defaults';

type ProbeProps = { size?: 'xs' | 'sm' | 'md' | 'lg'; className?: string };

const NO_PROPS: ProbeProps = {};

function createProbe() {
	const results: ProbeProps[] = [];
	const renderCount = { current: 0 };
	const Probe = memo(function Probe({
		props,
	}: Readonly<{ props: ProbeProps }>) {
		const mergedProps = useComponentDefaults('Button', props);

		useEffect(() => {
			results.push(mergedProps);
			renderCount.current += 1;
		});

		return null;
	});

	return { Probe, results, renderCount };
}

function RerenderingHarness({
	children,
}: Readonly<{ children: (tick: number) => ReactNode }>) {
	const [tick, setTick] = useState(0);

	return (
		<>
			<button onClick={() => setTick(tick + 1)}>rerender</button>
			{children(tick)}
		</>
	);
}

describe('useComponentDefaults', () => {
	describe('without defaults', () => {
		test('should return the very same props object outside any provider', () => {
			const { Probe, results } = createProbe();

			render(<Probe props={NO_PROPS} />);

			expect(results[0]).toBe(NO_PROPS);
		});

		test('should return the very same props object when no entry exists for the component', () => {
			const { Probe, results } = createProbe();

			render(
				<UIProvider components={{}}>
					<Probe props={NO_PROPS} />
				</UIProvider>
			);

			expect(results[0]).toBe(NO_PROPS);
		});
	});

	describe('with defaults', () => {
		test('should apply the nearest provider to the props', () => {
			const { Probe, results } = createProbe();

			render(
				<UIProvider components={{ Button: { size: 'sm' } }}>
					<Probe props={{ className: 'own' }} />
				</UIProvider>
			);

			expect(results[0]).toEqual({ size: 'sm', className: 'own' });
		});

		test('should let a nested provider override a parent prop and keep the others', () => {
			const { Probe, results } = createProbe();

			render(
				<UIProvider components={{ Button: { size: 'sm', className: 'outer' } }}>
					<UIProvider
						components={{ Button: { size: 'lg', className: 'inner' } }}
					>
						<Probe props={{ className: 'own' }} />
					</UIProvider>
				</UIProvider>
			);

			expect(results[0]).toEqual({ size: 'lg', className: 'outer inner own' });
		});

		test('should keep the parent defaults under a provider without components', () => {
			const { Probe, results } = createProbe();

			render(
				<UIProvider components={{ Button: { size: 'sm' } }}>
					<UIProvider labels={{ close: 'Fermer' }}>
						<Probe props={NO_PROPS} />
					</UIProvider>
				</UIProvider>
			);

			expect(results[0]).toEqual({ size: 'sm' });
		});
	});

	describe('stability', () => {
		test('should not re-render a consumer when the provider receives an equal inline object', () => {
			const { Probe, renderCount } = createProbe();

			render(
				<RerenderingHarness>
					{() => (
						<UIProvider components={{ Button: { size: 'sm' } }}>
							<Probe props={NO_PROPS} />
						</UIProvider>
					)}
				</RerenderingHarness>
			);
			fireEvent.click(screen.getByRole('button', { name: 'rerender' }));
			fireEvent.click(screen.getByRole('button', { name: 'rerender' }));

			expect(renderCount.current).toBe(1);
		});

		test('should re-render a consumer when the content of the defaults changes', () => {
			const { Probe, results, renderCount } = createProbe();

			render(
				<RerenderingHarness>
					{(tick) => (
						<UIProvider
							components={{ Button: { size: tick === 0 ? 'sm' : 'lg' } }}
						>
							<Probe props={NO_PROPS} />
						</UIProvider>
					)}
				</RerenderingHarness>
			);
			act(() => {
				fireEvent.click(screen.getByRole('button', { name: 'rerender' }));
			});

			expect(renderCount.current).toBe(2);
			expect(results.at(-1)).toEqual({ size: 'lg' });
		});

		test('should not re-render a consumer under nested providers with equal inline objects', () => {
			const { Probe, renderCount } = createProbe();
			const outerDefaults: UIComponentDefaults = { Button: { size: 'sm' } };

			render(
				<RerenderingHarness>
					{() => (
						<UIProvider components={outerDefaults}>
							<UIProvider components={{ Button: { className: 'inner' } }}>
								<Probe props={NO_PROPS} />
							</UIProvider>
						</UIProvider>
					)}
				</RerenderingHarness>
			);
			fireEvent.click(screen.getByRole('button', { name: 'rerender' }));

			expect(renderCount.current).toBe(1);
		});
	});
});
