/**
 * Minimal type declarations for the LW theme system.
 * These are declared globally (matching how ForumMagnum does it via `declare global`).
 *
 * We use permissive types so the copied LW style code compiles without
 * pulling in the full ForumMagnum type graph.
 */

type ColorString = string;

type ThemeGreyscale = Record<number | string, ColorString>;

// The palette is a deep object — we type it loosely.
// eslint-disable-next-line @typescript-eslint/no-empty-interface
type ThemeComponentPalette = Record<string, any>;
type ThemePalette = ThemeComponentPalette;

type ThemeType = {
  dark: boolean;
  breakpoints: {
    down: (breakpoint: string | number) => string;
    up: (breakpoint: string | number) => string;
    values: Record<string, number>;
  };
  spacing: { mainLayoutPaddingTop: number };
  borderRadius: Record<string, any>;
  palette: ThemePalette;
  typography: Record<string, any>;
  zIndexes: Record<string, number>;
  shadows: string[];
  transitions: any;

  // Forum-type flags
  isBookUI: boolean;
  isFriendlyUI: boolean;
  isLW: boolean;
  isAF: boolean;
  isLWorAF: boolean;
  isEAForum: boolean;
};

type NativeThemeType = Omit<
  ThemeType,
  "palette" | "forumType" | "themeOptions" | "breakpoints"
> & {
  breakpoints: Omit<ThemeType["breakpoints"], "up" | "down">;
};

type BaseThemeSpecification = {
  componentPalette: (dark: boolean) => ThemeComponentPalette;
  make: (palette: ThemePalette) => NativeThemeType;
};
