import '@testing-library/jest-dom/vitest';

import { fireEvent, render, screen } from '@testing-library/react';
import type { SyntheticEvent } from 'react';
import { describe, expect, test, vi } from 'vitest';
import { axe } from 'vitest-axe';

import { Button } from '#components/button/button';
import { buttonClassName } from '#components/button/button_class_name';

describe('Button', () => {
	test('renders children', () => {
		render(<Button>Click me</Button>);
		expect(
			screen.getByRole('button', { name: 'Click me' })
		).toBeInTheDocument();
	});

	test('applies default variant and size', () => {
		render(<Button>Submit</Button>);
		const btn = screen.getByRole('button');
		expect(btn).toHaveClass('ms-bg-primary');
		expect(btn).toHaveClass('ms-px-4', 'ms-py-2');
	});

	test('applies color class', () => {
		render(<Button color="danger">Delete</Button>);
		expect(screen.getByRole('button')).toHaveClass('ms-bg-danger');
	});

	test('applies variant class', () => {
		render(
			<Button variant="outline" color="neutral">
				Cancel
			</Button>
		);
		expect(screen.getByRole('button')).toHaveClass('ms-border-neutral-border');
	});

	test('forwards disabled', () => {
		render(<Button disabled>Disabled</Button>);
		expect(screen.getByRole('button')).toBeDisabled();
	});

	test('keeps a loading button natively enabled and marks it aria-disabled', () => {
		render(<Button loading>Submit</Button>);
		const button = screen.getByRole('button');
		expect(button).not.toBeDisabled();
		expect(button).toHaveAttribute('aria-disabled', 'true');
	});

	test('lets a loading button receive focus', () => {
		render(<Button loading>Submit</Button>);
		const button = screen.getByRole('button');
		button.focus();
		expect(button).toHaveFocus();
	});

	test('does not mark an idle button aria-disabled', () => {
		render(<Button>Submit</Button>);
		expect(screen.getByRole('button')).not.toHaveAttribute('aria-disabled');
	});

	test('calls onClick when idle', () => {
		const onClick = vi.fn<() => void>();
		render(<Button onClick={onClick}>Submit</Button>);
		fireEvent.click(screen.getByRole('button'));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	test('does not call onClick when a loading button is clicked', () => {
		const onClick = vi.fn<() => void>();
		render(
			<Button loading onClick={onClick}>
				Submit
			</Button>
		);
		fireEvent.click(screen.getByRole('button'));
		expect(onClick).not.toHaveBeenCalled();
	});

	test('does not submit the form when a loading submit button is clicked', () => {
		const onSubmit = vi.fn<
			(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) => void
		>((event) => {
			event.preventDefault();
		});
		render(
			<form onSubmit={onSubmit}>
				<Button type="submit" loading>
					Submit
				</Button>
			</form>
		);
		fireEvent.click(screen.getByRole('button'));
		expect(onSubmit).not.toHaveBeenCalled();
	});

	test('keeps an explicitly disabled button natively disabled while loading', () => {
		render(
			<Button disabled loading>
				Submit
			</Button>
		);
		expect(screen.getByRole('button')).toBeDisabled();
	});

	test('marks the button busy while loading', () => {
		render(<Button loading>Submit</Button>);
		expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
	});

	test('shows an animated spinner and a static one for reduced motion while loading', () => {
		const { container } = render(<Button loading>Submit</Button>);
		expect(container.querySelector('.ms-icon-loading-dots')).toHaveClass(
			'ms-spinner-animated'
		);
		expect(container.querySelector('.ms-icon-loading')).toHaveClass(
			'ms-spinner-static'
		);
	});

	test('renders no spinner when not loading', () => {
		const { container } = render(<Button>Submit</Button>);
		expect(container.querySelector('.ms-icon-loading')).toBeNull();
	});

	test('is not marked busy when not loading', () => {
		render(<Button>Submit</Button>);
		expect(screen.getByRole('button')).not.toHaveAttribute('aria-busy');
	});

	test('unstyled drops the padding and typography classes', () => {
		render(<Button unstyled>Submit</Button>);
		expect(screen.getByRole('button')).not.toHaveClass('ms-px-4');
	});

	test('unstyled keeps the icon layout classes', () => {
		render(<Button unstyled>Submit</Button>);
		expect(screen.getByRole('button')).toHaveClass('ms-inline-flex');
	});

	test('should include the loading label in the accessible name when loading', () => {
		render(<Button loading>Save</Button>);
		expect(
			screen.getByRole('button', { name: 'Save Loading' })
		).toBeInTheDocument();
	});

	test('should append the loading label to aria-label when loading', () => {
		render(
			<Button loading aria-label="Save">
				Save
			</Button>
		);
		expect(
			screen.getByRole('button', { name: 'Save Loading' })
		).toBeInTheDocument();
	});

	describe('pressed', () => {
		test('should not set aria-pressed when pressed is undefined', () => {
			render(<Button>Bold</Button>);
			expect(screen.getByRole('button')).not.toHaveAttribute('aria-pressed');
		});

		test.each([true, false])('should set aria-pressed to %s', (isPressed) => {
			render(<Button pressed={isPressed}>Bold</Button>);
			expect(screen.getByRole('button')).toHaveAttribute(
				'aria-pressed',
				String(isPressed)
			);
		});

		test('should darken a pressed solid button', () => {
			render(<Button pressed>Bold</Button>);
			const button = screen.getByRole('button');
			expect(button).toHaveClass('ms-bg-primary-active');
			expect(button).not.toHaveClass('ms-bg-primary');
		});

		test('should add an inset ring cue, not only a darker shade', () => {
			render(<Button pressed>Bold</Button>);
			expect(screen.getByRole('button')).toHaveClass(
				'ms-ring-focus-width',
				'ms-ring-inset'
			);
		});

		test('should fill a pressed outline button with the pressed fill', () => {
			render(
				<Button variant="outline" pressed>
					Bold
				</Button>
			);
			const button = screen.getByRole('button');
			expect(button).toHaveClass('ms-bg-primary-active', 'ms-text-on-primary');
			expect(button).not.toHaveClass('ms-bg-transparent');
		});

		test('should keep the unpressed look when pressed is false', () => {
			render(
				<Button variant="outline" pressed={false}>
					Bold
				</Button>
			);
			expect(screen.getByRole('button')).toHaveClass('ms-bg-transparent');
		});
	});

	describe('info color', () => {
		test.each([
			['solid', 'ms-bg-info'],
			['outline', 'ms-border-info-border'],
		] as const)(
			'should carry the info classes when %s',
			(variant, infoClass) => {
				render(
					<Button variant={variant} color="info">
						Details
					</Button>
				);
				expect(screen.getByRole('button')).toHaveClass(infoClass);
			}
		);
	});

	describe('buttonClassName', () => {
		const VARIANTS = ['solid', 'outline', 'ghost', 'subtle'] as const;
		const COLORS = [
			'primary',
			'neutral',
			'danger',
			'success',
			'warning',
			'info',
		] as const;

		test.each(VARIANTS)(
			'should equal the classes of a %s Button for every colour',
			(variant) => {
				for (const color of COLORS) {
					const { unmount } = render(
						<Button
							variant={variant}
							color={color}
							size="lg"
							radius="full"
							fullWidth
						>
							Go
						</Button>
					);
					expect(screen.getByRole('button').className).toBe(
						buttonClassName({
							variant,
							color,
							size: 'lg',
							radius: 'full',
							fullWidth: true,
						})
					);
					unmount();
				}
			}
		);

		test('should equal the classes of a pressed and a custom-class Button', () => {
			render(
				<Button variant="subtle" pressed className="extra">
					Go
				</Button>
			);
			expect(screen.getByRole('button').className).toBe(
				buttonClassName({
					variant: 'subtle',
					pressed: true,
					className: 'extra',
				})
			);
		});

		test('should equal the classes of an unstyled Button', () => {
			render(<Button unstyled>Go</Button>);
			expect(screen.getByRole('button').className).toBe(
				buttonClassName({ unstyled: true })
			);
		});

		test('should include the focus ring so a link can be styled as a button', () => {
			render(
				<a href="/home" className={buttonClassName({ color: 'danger' })}>
					Home
				</a>
			);
			expect(screen.getByRole('link')).toHaveClass(
				'focus-visible:ms-outline-focus',
				'ms-inline-flex'
			);
		});
	});

	describe('disabledReason', () => {
		const REASON = 'Fill in the host first';

		test('should expose aria-disabled and stay focusable when a reason is given', () => {
			render(<Button disabledReason={REASON}>Save</Button>);
			const button = screen.getByRole('button');
			button.focus();
			expect(button).toHaveFocus();
			expect(button).not.toBeDisabled();
			expect(button).toHaveAttribute('aria-disabled', 'true');
		});

		test('should not call onClick when a blocked button is clicked', () => {
			const onClick = vi.fn<() => void>();
			render(
				<Button disabledReason={REASON} onClick={onClick}>
					Save
				</Button>
			);
			fireEvent.click(screen.getByRole('button'));
			expect(onClick).not.toHaveBeenCalled();
		});

		test('should not submit the form when a blocked submit button is clicked', () => {
			const onSubmit = vi.fn<
				(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) => void
			>((event) => {
				event.preventDefault();
			});
			render(
				<form onSubmit={onSubmit}>
					<Button type="submit" disabledReason={REASON}>
						Save
					</Button>
				</form>
			);
			fireEvent.click(screen.getByRole('button'));
			expect(onSubmit).not.toHaveBeenCalled();
		});

		test('should describe the button with the visible reason', () => {
			render(<Button disabledReason={REASON}>Save</Button>);
			expect(screen.getByRole('button')).toHaveAccessibleDescription(REASON);
			expect(screen.getByText(REASON)).toBeVisible();
		});

		test('should keep the consumer aria-describedby alongside the reason', () => {
			render(
				<>
					<p id="extra">Extra help</p>
					<Button disabledReason={REASON} aria-describedby="extra">
						Save
					</Button>
				</>
			);
			expect(screen.getByRole('button')).toHaveAccessibleDescription(
				`Extra help ${REASON}`
			);
		});

		test('should stay natively disabled without hint when disabled is set', () => {
			render(
				<Button disabled disabledReason={REASON}>
					Save
				</Button>
			);
			const button = screen.getByRole('button');
			expect(button).toBeDisabled();
			expect(button).not.toHaveAttribute('aria-disabled');
			expect(screen.queryByText(REASON)).not.toBeInTheDocument();
		});

		test('should render no wrapper when the prop is never passed', () => {
			const { container } = render(<Button>Save</Button>);
			expect(container.firstChild).toBe(screen.getByRole('button'));
		});

		test.each([undefined, ''])(
			'should render a contents wrapper and no aria-disabled when the reason is %j',
			(reason) => {
				const { container } = render(
					<Button disabledReason={reason}>Save</Button>
				);
				const button = screen.getByRole('button');
				const wrapper = container.firstElementChild;
				expect(wrapper?.tagName).toBe('SPAN');
				expect(wrapper).toHaveClass('ms-contents');
				expect(wrapper?.firstElementChild).toBe(button);
				expect(wrapper?.children).toHaveLength(1);
				expect(button).not.toHaveAttribute('aria-disabled');
				expect(button).not.toHaveAttribute('aria-describedby');
			}
		);

		test('should render the hint as a span after the button when a reason is active', () => {
			const { container } = render(
				<Button disabledReason={REASON}>Save</Button>
			);
			const hint = screen.getByText(REASON);
			expect(hint.tagName).toBe('SPAN');
			expect(container.firstElementChild).not.toHaveClass('ms-contents');
			expect(container.firstElementChild?.lastElementChild).toBe(hint);
		});

		test.each([undefined, ''])(
			'should keep focus on the button when the reason goes from %j to a string and back',
			(idleReason) => {
				const { rerender } = render(
					<Button disabledReason={idleReason}>Save</Button>
				);
				const button = screen.getByRole('button');
				button.focus();
				rerender(<Button disabledReason={REASON}>Save</Button>);
				expect(screen.getByRole('button')).toBe(button);
				expect(document.activeElement).toBe(button);
				rerender(<Button disabledReason={idleReason}>Save</Button>);
				expect(screen.getByRole('button')).toBe(button);
				expect(document.activeElement).toBe(button);
			}
		);

		test('should keep focus when disabled toggles while the prop is passed', () => {
			const { rerender } = render(
				<Button disabledReason={REASON}>Save</Button>
			);
			const button = screen.getByRole('button');
			button.focus();
			rerender(
				<Button disabledReason={REASON} disabled={false}>
					Save
				</Button>
			);
			expect(document.activeElement).toBe(button);
			rerender(
				<Button disabledReason={REASON} disabled>
					Save
				</Button>
			);
			expect(screen.getByRole('button')).toBe(button);
		});

		test('should follow the reason in aria-describedby and aria-disabled across rerenders', () => {
			const { rerender } = render(
				<Button disabledReason={undefined}>Save</Button>
			);
			const button = screen.getByRole('button');
			expect(button).not.toHaveAttribute('aria-disabled');
			rerender(<Button disabledReason={REASON}>Save</Button>);
			expect(button).toHaveAttribute('aria-disabled', 'true');
			expect(button).toHaveAccessibleDescription(REASON);
			rerender(<Button disabledReason={undefined}>Save</Button>);
			expect(button).not.toHaveAttribute('aria-disabled');
			expect(button).not.toHaveAttribute('aria-describedby');
		});

		test('should show the spinner, the hint and aria-busy when loading with a reason', () => {
			const { container } = render(
				<Button loading disabledReason={REASON}>
					Save
				</Button>
			);
			const button = screen.getByRole('button');
			expect(button).toHaveAttribute('aria-busy', 'true');
			expect(button).toHaveAttribute('aria-disabled', 'true');
			expect(container.querySelector('.ms-icon-loading')).not.toBeNull();
			expect(screen.getByText(REASON)).toBeInTheDocument();
		});

		test('should stretch the wrapper when fullWidth', () => {
			const { container } = render(
				<Button fullWidth disabledReason={REASON}>
					Save
				</Button>
			);
			expect(container.firstElementChild).toHaveClass('ms-flex', 'ms-w-full');
		});

		test('should have no axe violations when blocked', async () => {
			const { container } = render(
				<Button disabledReason={REASON}>Save</Button>
			);
			expect(await axe(container)).toHaveNoViolations();
		});
	});
});

test('accepts explicit undefined for every optional prop', () => {
	render(
		<Button
			pressed={undefined}
			loading={undefined}
			disabledReason={undefined}
			size={undefined}
			fullWidth={undefined}
			className={undefined}
			startIcon={undefined}
			endIcon={undefined}
			variant={undefined}
			color={undefined}
			radius={undefined}
		>
			Submit
		</Button>
	);
	expect(screen.getByRole('button')).not.toHaveAttribute('aria-pressed');
});
