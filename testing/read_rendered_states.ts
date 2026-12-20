const STATE_ATTRIBUTE = 'data-ms-state';
const LABEL_AND_CONTENT_COUNT = 2;

function listStateWrappers(container: Element): Element[] {
	return Array.from(container.querySelectorAll(`[${STATE_ATTRIBUTE}]`));
}

/** The names of the states `container` rendered, in order. */
export function readRenderedStateNames(container: Element): (string | null)[] {
	return listStateWrappers(container).map((wrapper) =>
		wrapper.getAttribute(STATE_ATTRIBUTE)
	);
}

/** The names of the rendered states that show nothing next to their label. */
export function readEmptyStateNames(container: Element): (string | null)[] {
	return listStateWrappers(container)
		.filter((wrapper) => wrapper.children.length < LABEL_AND_CONTENT_COUNT)
		.map((wrapper) => wrapper.getAttribute(STATE_ATTRIBUTE));
}
