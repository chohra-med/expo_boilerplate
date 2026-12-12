export type ColorSchemeMode = "light" | "dark" | "system";
export type ResolvedColorScheme = "light" | "dark";

/**
 * Turns the stored app mode and the phone's own scheme into the scheme to draw.
 * "system" follows the phone; an unreported phone scheme falls back to light.
 */
export const resolveColorScheme = (
  mode: ColorSchemeMode,
  systemScheme: string | null | undefined
): ResolvedColorScheme => {
  if (mode === "system") {
    return systemScheme === "dark" ? "dark" : "light";
  }
  return mode;
};
