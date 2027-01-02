/** Sub-pixel rounding of line heights, which is not a cut. */
const ROUNDING_TOLERANCE_PX = 1;

/** Whether the label of an entry is cut by its line clamp. Measured on demand, never on render or resize. */
export function isLabelCut(entry: Element): boolean {
	const label = entry.querySelector('[data-ms-slot="sidebar-item-label"]');
	if (!label) return false;
	return label.scrollHeight - label.clientHeight > ROUNDING_TOLERANCE_PX;
}
