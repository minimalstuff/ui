import type { CSSProperties, ReactNode } from 'react';

export type Tile = {
	name: string;
	visual: ReactNode;
	isPressed: boolean;
	onPick: () => void;
};

type TileGroupProps = {
	label: string;
	columns: number;
	tiles: readonly Tile[];
};

type TileButtonProps = { tile: Tile };

const TileButton = ({ tile }: Readonly<TileButtonProps>) => (
	<button type="button" aria-pressed={tile.isPressed} onClick={tile.onPick}>
		<span aria-hidden="true">{tile.visual}</span>
		{tile.name}
	</button>
);

/** A row of toggle buttons where exactly one can be pressed, each with a small visual. */
export const TileGroup = ({
	label,
	columns,
	tiles,
}: Readonly<TileGroupProps>) => (
	<fieldset
		className="theme-gen-tiles"
		aria-label={label}
		style={{ '--theme-gen-columns': columns } as CSSProperties}
	>
		{tiles.map((tile) => (
			<TileButton key={tile.name} tile={tile} />
		))}
	</fieldset>
);
