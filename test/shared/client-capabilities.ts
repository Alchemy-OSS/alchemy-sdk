/**
 * Stands in for `@alchemy/shared/client-capabilities` of the main repository,
 * which this copy does not have. Written by hand: what the API expects.
 */

export const CLIENT_CAPABILITIES_HEADER = "X-Alchemy-Client-Capabilities";

export const CURRENT_VISIBLE_CAPABILITIES: readonly string[] = [
	"plans-v5",
	"games-v8",
	"members-admin",
	"regions-azure",
];

export const CURRENT_CLIENT_CAPABILITIES: readonly string[] = [
	...CURRENT_VISIBLE_CAPABILITIES,
	"long-tasks",
];

export function formatClientCapabilities(
	capabilities: readonly string[] = CURRENT_CLIENT_CAPABILITIES
): string {
	return capabilities.join(",");
}
