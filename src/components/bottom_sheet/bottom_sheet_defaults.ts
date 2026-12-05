import { type BottomSheetHeight } from '#components/bottom_sheet/bottom_sheet_styles';
import { type BottomSheetWideLayout } from '#components/bottom_sheet/bottom_sheet_wide_layout';
import { type Radius } from '#components/shared/radius';

/** The props of `BottomSheet` that `UIProvider` can set for every bottom sheet. */
export type BottomSheetDefaults = {
	/**
	 * `auto` fits the content, up to `var(--ms-sheet-height, 85svh)`; `fixed` is exactly that height. Set `--ms-sheet-height` per sheet, e.g. `panelClassName="[--ms-sheet-height:76svh]"`. The body scrolls inside.
	 */
	height?: BottomSheetHeight;
	/** `center` turns the sheet into a window in the middle of the viewport from the `sm` breakpoint up: as wide as a `md` `Modal` (`--ms-modal-width`, `--ms-modal-max-width-md`), fading and scaling in, with no handle and no drag, the toasts staying at the bottom. Below `sm` it stays a sheet, and crossing the breakpoint while it is open switches between the two. `expandable` has no effect with it. `height` applies to both layouts. */
	wideLayout?: BottomSheetWideLayout;
	/** Applied to the top corners only, and to all four in the centered layout of `wideLayout`. `full` caps at the panel scale. Absent, it reads the `dialog` family (`--ms-radius-dialog`). */
	radius?: Radius;
	/** Applied to the scrollable body. */
	className?: string;
	/** Applied to the `role=dialog` element. A `transform`, `filter` or `backdrop-filter` on the open panel makes it the containing block of `position: fixed` descendants, so Menus opened inside it get clipped. Keep these off the open state. Carries `data-bottom-sheet` and `data-state="open"` or `"closed"`, so `data-[state=closed]:` variants can animate it. Put your own transitions behind `motion-reduce:` variants, since `unstyled` drops the library's reduced-motion handling along with its animations. */
	panelClassName?: string;
	/** Applied to the backdrop element, which carries the click-to-dismiss. */
	backdropClassName?: string;
	/** Class on the title row, which holds the title, the full-screen button and the close button. */
	headerClassName?: string;
	/** Class on the pinned footer element. */
	footerClassName?: string;
	/** Class on the close button. */
	closeButtonClassName?: string;
	/** Class on the full-screen button of an `expandable` sheet. */
	expandButtonClassName?: string;
	/** Strips the library's visual styling (background, shadow, radius, slide transition, backdrop tint, handle colour, header and body typography and padding), keeping layout, `height`, drag, scrolling and behaviour. `radius` is ignored. The header buttons keep a 24px minimum target size. */
	unstyled?: boolean;
};
