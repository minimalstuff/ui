import { MenuItem } from '#components/menu_item/menu_item';
import { MenuSeparator } from '#components/menu_separator/menu_separator';
import { SplitButton } from '#components/split_button/split_button';

const DO_NOTHING = () => undefined;

export function MenuWithSeparatorExample() {
	return (
		<SplitButton
			variant="subtle"
			startIcon="i-mdi-export"
			menuLabel="Export options"
			menu={
				<>
					<MenuItem onClick={DO_NOTHING}>Export as PDF</MenuItem>
					<MenuItem onClick={DO_NOTHING}>Export as CSV</MenuItem>
					<MenuSeparator />
					<MenuItem icon="i-mdi-cog-outline" onClick={DO_NOTHING}>
						Export settings…
					</MenuItem>
				</>
			}
		>
			Export
		</SplitButton>
	);
}
