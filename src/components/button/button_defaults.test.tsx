import '@testing-library/jest-dom/vitest';

import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Button } from '#components/button/button';
import { useButtonClassName } from '#components/button/use_button_class_name';
import { UIProvider } from '#components/ui_provider/ui_provider';

function ClassNameLink({ className }: Readonly<{ className?: string }>) {
	const buttonClasses = useButtonClassName({ className });

	return (
		<a href="/home" className={buttonClasses}>
			Home
		</a>
	);
}

describe('Button defaults', () => {
	test('should let an instance prop win over the provider', () => {
		render(
			<UIProvider components={{ Button: { size: 'lg' } }}>
				<Button size="xs">Go</Button>
			</UIProvider>
		);

		expect(screen.getByRole('button')).toHaveClass('ms-py-1');
	});

	test('should concatenate the provider class and the instance class', () => {
		render(
			<UIProvider components={{ Button: { className: 'from-provider' } }}>
				<Button className="from-instance">Go</Button>
			</UIProvider>
		);

		expect(screen.getByRole('button')).toHaveClass(
			'from-provider',
			'from-instance'
		);
	});

	test('should cancel a provider unstyled with unstyled false on the instance', () => {
		render(
			<UIProvider components={{ Button: { unstyled: true } }}>
				<Button unstyled={false}>Styled</Button>
				<Button>Bare</Button>
			</UIProvider>
		);

		expect(screen.getByRole('button', { name: 'Styled' })).toHaveClass(
			'ms-scheme'
		);
		expect(screen.getByRole('button', { name: 'Bare' })).not.toHaveClass(
			'ms-scheme'
		);
	});

	test('should not let an undefined instance prop erase a default', () => {
		render(
			<UIProvider components={{ Button: { size: 'lg' } }}>
				<Button size={undefined}>Go</Button>
			</UIProvider>
		);

		expect(screen.getByRole('button')).toHaveClass('ms-py-3');
	});

	test('should keep the ref of the instance', () => {
		const ref = { current: null as HTMLButtonElement | null };

		render(
			<UIProvider components={{ Button: { size: 'lg' } }}>
				<Button ref={ref}>Go</Button>
			</UIProvider>
		);

		expect(ref.current).toBe(screen.getByRole('button'));
	});
});

describe('Button slot', () => {
	test('should render the button slot', () => {
		render(<Button>Go</Button>);

		expect(screen.getByRole('button')).toHaveAttribute(
			'data-ms-slot',
			'button'
		);
	});

	test('should keep the slot when the button is unstyled', () => {
		render(<Button unstyled>Go</Button>);

		expect(screen.getByRole('button')).toHaveAttribute(
			'data-ms-slot',
			'button'
		);
	});

	test('should not let a data-ms-slot prop replace the slot', () => {
		const propsWithSlot = { 'data-ms-slot': 'other' };

		render(<Button {...propsWithSlot}>Go</Button>);

		expect(screen.getByRole('button')).toHaveAttribute(
			'data-ms-slot',
			'button'
		);
	});

	test('should name the icons, the spinner and the disabled reason', () => {
		const { container } = render(
			<>
				<Button startIcon="ms-icon-check">Icon</Button>
				<Button loading>Busy</Button>
				<Button disabledReason="Not yet">Blocked</Button>
			</>
		);

		expect(
			container.querySelector('[data-ms-slot="button-icon"]')
		).not.toBeNull();
		expect(
			container.querySelector('[data-ms-slot="button-spinner"]')
		).not.toBeNull();
		expect(
			container.querySelector('[data-ms-slot="button-wrapper"]')
		).not.toBeNull();
		expect(
			container.querySelector('[data-ms-slot="button-reason"]')
		).toHaveTextContent('Not yet');
	});
});

describe('useButtonClassName', () => {
	test('should apply the Button defaults of the provider', () => {
		render(
			<UIProvider
				components={{ Button: { size: 'lg', className: 'from-provider' } }}
			>
				<ClassNameLink className="from-instance" />
			</UIProvider>
		);

		expect(screen.getByRole('link')).toHaveClass(
			'ms-py-3',
			'from-provider',
			'from-instance'
		);
	});

	test('should return the plain button classes outside a provider', () => {
		render(<ClassNameLink />);

		expect(screen.getByRole('link')).toHaveClass('ms-py-2', 'ms-bg-primary');
	});
});
