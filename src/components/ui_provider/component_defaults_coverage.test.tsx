import '@testing-library/jest-dom/vitest';

import { render } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

import { Button } from '#components/button/button';
import { type UISlotName } from '#components/shared/ui_slot';
import { type UIComponentDefaults } from '#components/ui_provider/ui_component_defaults';
import { UIProvider } from '#components/ui_provider/ui_provider';

type AllKeys<TUnion> = TUnion extends unknown ? keyof TUnion : never;

type DefaultCheck = {
	/** Defaults holding exactly the prop under test. */
	defaults: UIComponentDefaults;
	/** The slot of the element the prop must reach. */
	slot: UISlotName;
	hasClasses?: readonly string[];
	lacksClasses?: readonly string[];
	hasAttributes?: Readonly<Record<string, string>>;
};

type CoverageRow<TName extends keyof UIComponentDefaults> = {
	name: TName;
	mount: (defaults: UIComponentDefaults) => Promise<void> | void;
	/** One check per prop of the defaults type: a prop added without a row fails the type check. */
	checks: Record<
		AllKeys<NonNullable<UIComponentDefaults[TName]>>,
		DefaultCheck
	>;
};

type ErasedRow = {
	name: keyof UIComponentDefaults;
	mount: (defaults: UIComponentDefaults) => Promise<void> | void;
	checks: Record<string, DefaultCheck>;
};

function defineRow<TName extends keyof UIComponentDefaults>(
	row: CoverageRow<TName>
): ErasedRow {
	return row;
}

function findSlot(root: HTMLElement, slotName: string): HTMLElement {
	const element = root.querySelector<HTMLElement>(
		`[data-ms-slot="${slotName}"]`
	);
	if (!element) throw new Error(`No element has the slot ${slotName}.`);
	return element;
}

const ROWS: readonly ErasedRow[] = [
	defineRow({
		name: 'Button',
		mount: (defaults) => {
			render(
				<UIProvider components={defaults}>
					<Button>Go</Button>
				</UIProvider>
			);
		},
		checks: {
			size: {
				defaults: { Button: { size: 'lg' } },
				slot: 'button',
				hasClasses: ['ms-py-3'],
			},
			className: {
				defaults: { Button: { className: 'from-provider' } },
				slot: 'button',
				hasClasses: ['from-provider'],
			},
			fullWidth: {
				defaults: { Button: { fullWidth: true } },
				slot: 'button',
				hasClasses: ['ms-w-full'],
			},
			unstyled: {
				defaults: { Button: { unstyled: true } },
				slot: 'button',
				lacksClasses: ['ms-scheme'],
			},
			variant: {
				defaults: { Button: { variant: 'outline' } },
				slot: 'button',
				lacksClasses: ['ms-bg-primary'],
			},
			color: {
				defaults: { Button: { color: 'danger' } },
				slot: 'button',
				hasClasses: ['ms-bg-danger'],
			},
			radius: {
				defaults: { Button: { radius: 'full' } },
				slot: 'button',
				hasClasses: ['ms-rounded-full'],
			},
		},
	}),
];

describe('component defaults reach the component', () => {
	describe.each(ROWS)('$name', (row) => {
		test.each(Object.entries(row.checks))(
			'should apply the %s default',
			async (propName, check) => {
				expect(Object.keys(check.defaults[row.name] ?? {})).toEqual([propName]);

				await row.mount(check.defaults);

				const element = findSlot(document.body, check.slot);
				for (const className of check.hasClasses ?? []) {
					expect(element).toHaveClass(className);
				}
				for (const className of check.lacksClasses ?? []) {
					expect(element).not.toHaveClass(className);
				}
				for (const [name, value] of Object.entries(check.hasAttributes ?? {})) {
					expect(element).toHaveAttribute(name, value);
				}
			}
		);
	});
});
