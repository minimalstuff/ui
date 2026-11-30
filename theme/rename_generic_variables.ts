import { GENERIC_VARIABLE_NAMES } from '#theme/generic_variable_names.ts';
import { UnmappedGenericVariableError } from '#theme/unmapped_generic_variable_error.ts';

const VARIABLE_NAME_PATTERN = /(?<![\w-])--[A-Za-z][\w-]*/g;
const KEPT_VARIABLE_PREFIXES = ['--ms-', '--un-'];

function renameVariable(variableName: string): string {
	if (
		KEPT_VARIABLE_PREFIXES.some((prefix) => variableName.startsWith(prefix))
	) {
		return variableName;
	}
	const contractName = GENERIC_VARIABLE_NAMES.get(variableName);
	if (contractName === undefined) {
		throw new UnmappedGenericVariableError(variableName);
	}
	return contractName;
}

/**
 * Renames every generic variable presetWind4 emits (declared or read) to its
 * name in the contract. `--ms-*` and `--un-*` stay; any other name that the
 * manifest does not map throws, so the build fails instead of leaking it.
 */
export function renameGenericVariables(css: string): string {
	return css.replace(VARIABLE_NAME_PATTERN, renameVariable);
}
