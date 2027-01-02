import { expect, test } from 'vitest';

import { isStyleValueAllowed } from '#scripts/is_style_value_allowed';

test('should allow a colour that reads a token, or a mix of tokens, or a keyword', () => {
	expect(isStyleValueAllowed('color', 'var(--ms-color-primary)')).toBe(true);
	expect(
		isStyleValueAllowed(
			'color',
			'color-mix(in oklab, var(--ms-color-on-primary) 40%, transparent)'
		)
	).toBe(true);
	expect(isStyleValueAllowed('color', 'currentColor')).toBe(true);
	expect(isStyleValueAllowed('color', '#0000')).toBe(true);
});

test('should allow a hook that falls back to a mix of tokens and other hooks', () => {
	expect(
		isStyleValueAllowed(
			'color',
			'var(--ms-notice-border-color,color-mix(in oklab, var(--ms-notice-color,var(--ms-color-info-ink)) 45%, transparent))'
		)
	).toBe(true);
});

test('should refuse a literal colour inside the mix a hook falls back to', () => {
	expect(
		isStyleValueAllowed(
			'color',
			'var(--ms-notice-border-color,color-mix(in oklab, #123456 45%, transparent))'
		)
	).toBe(false);
	expect(
		isStyleValueAllowed(
			'color',
			'var(--ms-notice-border-color,color-mix(in oklab, var(--ms-color-ink) 45%, red))'
		)
	).toBe(false);
});

test('should refuse a literal colour', () => {
	expect(isStyleValueAllowed('color', '#123456')).toBe(false);
	expect(isStyleValueAllowed('color', 'oklch(54.6% .245 262.881)')).toBe(false);
	expect(isStyleValueAllowed('color', 'red')).toBe(false);
});

test('should allow a radius token, zero and the full radius constant', () => {
	expect(isStyleValueAllowed('radius', 'var(--ms-radius-md)')).toBe(true);
	expect(isStyleValueAllowed('radius', '0')).toBe(true);
	expect(isStyleValueAllowed('radius', 'calc(infinity * 1px)')).toBe(true);
	expect(isStyleValueAllowed('radius', '.375rem')).toBe(false);
});

test('should allow spacing in steps, hooks and keywords, and refuse a free length', () => {
	expect(isStyleValueAllowed('spacing', 'calc(var(--ms-spacing) * 2)')).toBe(
		true
	);
	expect(isStyleValueAllowed('spacing', 'calc(var(--ms-spacing) * -.5)')).toBe(
		true
	);
	expect(isStyleValueAllowed('spacing', 'var(--ms-dialog-padding-x)')).toBe(
		true
	);
	expect(isStyleValueAllowed('spacing', 'auto')).toBe(true);
	expect(isStyleValueAllowed('spacing', '1rem')).toBe(false);
	expect(
		isStyleValueAllowed('spacing', 'calc(.5rem + env(safe-area-inset-top))')
	).toBe(false);
});

test('should allow a safe-area inset added to spacing steps, and refuse it added to a free length', () => {
	expect(
		isStyleValueAllowed(
			'spacing',
			'calc(calc(var(--ms-spacing) * 2) + env(safe-area-inset-top))'
		)
	).toBe(true);
	expect(
		isStyleValueAllowed(
			'spacing',
			'max(calc(var(--ms-spacing) * 3), env(safe-area-inset-left))'
		)
	).toBe(true);
	expect(isStyleValueAllowed('spacing', 'env(safe-area-inset-bottom)')).toBe(
		true
	);
	expect(
		isStyleValueAllowed('spacing', 'max(.75rem, env(safe-area-inset-left))')
	).toBe(false);
	expect(
		isStyleValueAllowed('spacing', 'calc(var(--ms-spacing) * 2 + 4px)')
	).toBe(false);
});

test('should allow a dimension made of viewport measures and spacing steps, and refuse a free length', () => {
	expect(
		isStyleValueAllowed(
			'dimension',
			'calc(100vh - calc(var(--ms-spacing) * 16) - env(safe-area-inset-top))'
		)
	).toBe(true);
	expect(isStyleValueAllowed('dimension', '85svh')).toBe(true);
	expect(
		isStyleValueAllowed(
			'dimension',
			'min(var(--ms-modal-max-width-sm, var(--ms-container-md)), 100%)'
		)
	).toBe(true);
	expect(isStyleValueAllowed('spacing', 'min(100%, 1px)')).toBe(false);
	expect(
		isStyleValueAllowed(
			'dimension',
			'max(calc(var(--ms-spacing) * 10), var(--ms-control-min-height,0px))'
		)
	).toBe(true);
	expect(isStyleValueAllowed('dimension', '22.5rem')).toBe(false);
	expect(isStyleValueAllowed('dimension', '80px')).toBe(false);
	expect(isStyleValueAllowed('spacing', '85svh')).toBe(false);
});

test('should allow border widths from tokens and zero only', () => {
	expect(isStyleValueAllowed('border-width', 'var(--ms-border-width)')).toBe(
		true
	);
	expect(isStyleValueAllowed('border-width', '0')).toBe(true);
	expect(isStyleValueAllowed('border-width', '1px')).toBe(false);
	expect(isStyleValueAllowed('border-width', '2px')).toBe(false);
});

test('should allow a negated border width token for an inward outline offset', () => {
	expect(
		isStyleValueAllowed(
			'border-width',
			'calc(var(--ms-focus-offset-width) * -1)'
		)
	).toBe(true);
	expect(isStyleValueAllowed('border-width', '-2px')).toBe(false);
});

test('should allow a focus ring built from the focus width tokens', () => {
	expect(
		isStyleValueAllowed(
			'shadow',
			'var(--un-ring-inset,) 0 0 0 calc(var(--ms-focus-width) + var(--un-ring-offset-width)) var(--un-ring-color,currentColor)'
		)
	).toBe(true);
	expect(
		isStyleValueAllowed(
			'shadow',
			'var(--un-ring-inset,) 0 0 0 calc(2px + var(--un-ring-offset-width)) var(--un-ring-color,currentColor)'
		)
	).toBe(false);
});

test('should allow a shadow from a token or the --un-* composition, and refuse a literal one', () => {
	expect(isStyleValueAllowed('shadow', 'var(--ms-shadow-floating)')).toBe(true);
	expect(
		isStyleValueAllowed(
			'shadow',
			'var(--un-inset-shadow), var(--un-inset-ring-shadow), var(--un-ring-offset-shadow), var(--un-ring-shadow), var(--un-shadow)'
		)
	).toBe(true);
	expect(isStyleValueAllowed('shadow', '0 25px 50px -12px #00000040')).toBe(
		false
	);
});

test('should allow motion tokens and structural constants, and refuse a literal duration', () => {
	expect(isStyleValueAllowed('motion', 'var(--ms-duration-fast)')).toBe(true);
	expect(isStyleValueAllowed('motion', '-100%')).toBe(true);
	expect(isStyleValueAllowed('motion', '.2s')).toBe(false);
	expect(isStyleValueAllowed('motion', '.95')).toBe(false);
	expect(isStyleValueAllowed('motion', '0 4px')).toBe(false);
	expect(isStyleValueAllowed('motion', '0 var(--ms-enter-offset)')).toBe(true);
	expect(
		isStyleValueAllowed('motion', 'calc(var(--ms-enter-offset) * -1) 0')
	).toBe(true);
	expect(isStyleValueAllowed('motion', 'calc(var(--ms-spacing) * 5.25)')).toBe(
		true
	);
	expect(
		isStyleValueAllowed(
			'motion',
			'ms-tabs-panel-in var(--ms-duration-slow) var(--ms-ease-out)'
		)
	).toBe(true);
	expect(
		isStyleValueAllowed(
			'motion',
			'ms-tabs-panel-in var(--ms-duration-slow) ease-out'
		)
	).toBe(false);
	expect(isStyleValueAllowed('motion', '45deg')).toBe(true);
	expect(isStyleValueAllowed('motion', 'cubic-bezier(.4,0,.2,1)')).toBe(false);
});

test('should allow effects from tokens, zero and one, and refuse a literal blur or opacity', () => {
	expect(isStyleValueAllowed('effect', 'var(--ms-backdrop-filter)')).toBe(true);
	expect(isStyleValueAllowed('effect', '0')).toBe(true);
	expect(isStyleValueAllowed('effect', 'blur(12px)')).toBe(false);
	expect(isStyleValueAllowed('effect', '.5')).toBe(false);
});

test('should allow dimensions from steps and structural constants, and refuse a free length', () => {
	expect(isStyleValueAllowed('dimension', 'calc(var(--ms-spacing) * 4)')).toBe(
		true
	);
	expect(isStyleValueAllowed('dimension', '100%')).toBe(true);
	expect(isStyleValueAllowed('dimension', '1em')).toBe(true);
	expect(isStyleValueAllowed('dimension', 'fit-content')).toBe(true);
	expect(isStyleValueAllowed('dimension', '22.5rem')).toBe(false);
});

test('should allow a font size on the spacing scale, and refuse a free one', () => {
	expect(isStyleValueAllowed('typography', 'calc(var(--ms-spacing) * 4)')).toBe(
		true
	);
	expect(isStyleValueAllowed('typography', '14px')).toBe(false);
	expect(
		isStyleValueAllowed('typography', 'calc(var(--ms-spacing) * 4 + 2px)')
	).toBe(false);
});

test('should take any value for a structural property', () => {
	expect(isStyleValueAllowed('structure', 'flex')).toBe(true);
});

test('should allow the two loops of the spinner ring and no other period', () => {
	expect(isStyleValueAllowed('motion', '1s linear infinite ms-spin')).toBe(
		true
	);
	expect(
		isStyleValueAllowed('motion', '2s ease-in-out infinite ms-pulse')
	).toBe(true);
	expect(
		isStyleValueAllowed(
			'motion',
			'2s ease-in-out 0s infinite normal none running ms-pulse'
		)
	).toBe(true);
	expect(isStyleValueAllowed('motion', '3s linear infinite ms-spin')).toBe(
		false
	);
});

test('should allow a gradient between token colours and refuse one with a free colour', () => {
	expect(
		isStyleValueAllowed(
			'effect',
			'linear-gradient(transparent,var(--ms-color-backdrop))'
		)
	).toBe(true);
	expect(
		isStyleValueAllowed('effect', 'linear-gradient(transparent,red)')
	).toBe(false);
});
