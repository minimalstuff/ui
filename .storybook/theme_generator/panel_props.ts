import type { StockValues } from '#storybook/theme_generator/build_stock_values.ts';
import type { ThemeDeclarations } from '#storybook/theme_generator/theme_declarations.ts';

/** What every settings panel receives: the theme, its stock values and how to edit it. */
export type PanelProps = {
	theme: ThemeDeclarations;
	stock: StockValues;
	onEdit: (
		changes: Readonly<Record<string, string>>,
		burstKey?: string
	) => void;
	onEndBurst: () => void;
};

/** The value a token has in the theme, else its stock value. */
export function readThemeValue(
	{ theme, stock }: Readonly<Pick<PanelProps, 'theme' | 'stock'>>,
	name: string
): string {
	return theme.get(name) ?? stock.get(name) ?? '';
}
