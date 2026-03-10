/**
 * Constructs a full LW ThemeType object from the copied LW theme sources.
 * This mirrors the theme construction in ForumMagnum's forumTheme.ts.
 */

import { baseTheme } from "./createThemeDefaults";

// Breakpoint values (from createThemeDefaults)
const breakpointValues: Record<string, number> = {
  xs: 0,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1400,
};

const sortedBreakpoints = Object.entries(breakpointValues).sort(
  ([, a], [, b]) => a - b
);

function breakpointUp(breakpoint: string | number): string {
  const value =
    typeof breakpoint === "number"
      ? breakpoint
      : breakpointValues[breakpoint] ?? 0;
  return `@media (min-width:${value}px)`;
}

function breakpointDown(breakpoint: string | number): string {
  const value =
    typeof breakpoint === "number"
      ? breakpoint
      : (() => {
          const idx = sortedBreakpoints.findIndex(([name]) => name === breakpoint);
          // "down" is inclusive: down("sm") means up to the *next* breakpoint
          const nextIdx = idx + 1;
          if (nextIdx < sortedBreakpoints.length) {
            return sortedBreakpoints[nextIdx][1];
          }
          return Infinity;
        })();
  if (value === Infinity) return "@media (min-width:0px)";
  return `@media (max-width:${value - 0.05}px)`;
}

// Build palette (light mode)
const palette = baseTheme.componentPalette(false) as ThemePalette;

// Add contentHeader if not present — LW adds this in site themes
if (!palette.text.contentHeader) {
  palette.text.contentHeader = palette.grey[800];
}

// Build native theme
const nativeTheme = baseTheme.make(palette);

export const lwTheme: ThemeType = {
  ...nativeTheme,
  dark: false,
  palette,
  breakpoints: {
    ...nativeTheme.breakpoints,
    up: breakpointUp,
    down: breakpointDown,
  },
} as ThemeType;
