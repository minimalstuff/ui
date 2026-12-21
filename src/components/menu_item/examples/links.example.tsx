import { MenuItem } from '#components/menu_item/menu_item';

export function LinksExample() {
	return (
		<div role="menu" aria-label="Links" className="w-56">
			<MenuItem icon="i-mdi-cog" href="/settings">
				Settings
			</MenuItem>
			<MenuItem
				icon="i-mdi-open-in-new"
				href="https://example.com"
				target="_blank"
			>
				Documentation
			</MenuItem>
			<MenuItem icon="i-mdi-cog" href="/settings" disabled>
				Disabled settings
			</MenuItem>
		</div>
	);
}
