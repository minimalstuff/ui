import type { StylePropertyClass } from '#node-scripts/style_property_classes.ts';

type ComponentDimension = {
	readonly propertyClass: StylePropertyClass;
	readonly value: string;
	readonly reason: string;
};

const PANEL_WIDTH_REASON =
	'width of a Drawer or SidePanel size, or of the Sidebar column: panel widths are outside the theme (spec 4.12), set per instance with a class on the panel';
const TOASTER_WIDTH_REASON =
	'width of the Toaster column: widths are outside the theme (spec 4.12), set per instance with a class on the toaster';
const VISUALLY_HIDDEN_REASON =
	'ms-sr-only: a box of 1px, clipped, that stays readable by assistive technology, whatever the density';

/**
 * The free lengths the stylesheet may keep (spec 4.7): the widths of
 * components, which a project sets with a class, and the hairline box of
 * `ms-sr-only`. Every other length is a spacing step, a token or a viewport
 * measure. One entry per property class and value.
 */
const COMPONENT_DIMENSIONS: readonly ComponentDimension[] = [
	{ propertyClass: 'dimension', value: '16rem', reason: PANEL_WIDTH_REASON },
	{ propertyClass: 'dimension', value: '22.5rem', reason: PANEL_WIDTH_REASON },
	{ propertyClass: 'dimension', value: '26.25rem', reason: PANEL_WIDTH_REASON },
	{ propertyClass: 'dimension', value: '32.5rem', reason: PANEL_WIDTH_REASON },
	{ propertyClass: 'dimension', value: '22rem', reason: TOASTER_WIDTH_REASON },
	{ propertyClass: 'dimension', value: '1px', reason: VISUALLY_HIDDEN_REASON },
	{ propertyClass: 'spacing', value: '-1px', reason: VISUALLY_HIDDEN_REASON },
];

export function isComponentDimension(
	propertyClass: StylePropertyClass,
	value: string
): boolean {
	return COMPONENT_DIMENSIONS.some(
		(dimension) =>
			dimension.propertyClass === propertyClass && dimension.value === value
	);
}
