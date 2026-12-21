/**
 * An element that carries `data-ms-theme` and redefines the given resolved
 * tokens (`--ms-color-primary`), appended to `parent`. `groups` is the
 * attribute value, one group name or a space separated list.
 */
export function createScope(
	parent: Element,
	groups: string,
	redefinedTokens: Readonly<Record<string, string>>
): HTMLElement {
	const scope = document.createElement('div');
	scope.setAttribute('data-ms-theme', groups);
	for (const [name, value] of Object.entries(redefinedTokens)) {
		scope.style.setProperty(name, value);
	}
	parent.append(scope);
	return scope;
}
