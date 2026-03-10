"use client";

/**
 * Injects LW's JSS styles as global CSS via MUI GlobalStyles.
 *
 * All style objects come directly from the copied LW source files.
 * The only "glue" is mapping LW's JSS class names → our CSS selectors.
 */

import GlobalStyles from "@mui/material/GlobalStyles";
import { lwTheme } from "@/lib/theme";
import { postBodyStyles, pBodyStyle } from "@/lib/stylePiping";

const theme = lwTheme;

// ── Style objects extracted from copied LW files ──

// stylePiping.ts — the main article body styles
const bodyStyleObj = postBodyStyles(theme);
const pStyleObj = pBodyStyle(theme);

// PostsPageTitle.tsx lines 13-45 — postPageTitleStyles
const LW_POST_TITLE_FONT_SIZE = "3.75rem";
const postPageTitleStyles = {
  ...theme.typography.display3,
  ...theme.typography.postStyle,
  ...theme.typography.headerStyle,
  // isFriendlyUI = false for LW
  marginTop: 0,
  marginLeft: 0,
  marginBottom: 0,
  color: theme.palette.text.primary,
  fontSize: LW_POST_TITLE_FONT_SIZE,
  lineHeight: "1.1",
  [theme.breakpoints.down("sm")]: {
    fontSize: "3.5rem",
  },
  [theme.breakpoints.down("xs")]: {
    fontSize: "2.5rem",
  },
};

// PostsPagePostHeader.tsx lines 32-156 — header + authorAndSecondaryInfo
const SECONDARY_SPACING = 20;
const headerStyles = {
  position: "relative" as const,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 16,
};
const authorAndSecondaryInfoStyles = {
  display: "flex",
  alignItems: "baseline",
  columnGap: SECONDARY_SPACING,
  flexWrap: "wrap" as const,
  fontSize: "1.4rem",
  fontFamily: theme.typography.uiSecondary.fontFamily,
  color: theme.palette.text.dim3,
};
const authorStyles = {
  fontSize: theme.typography.body1.fontSize,
};

// PostsPageDate.tsx lines 11-22 — date styles
const dateStyles = {
  color: theme.palette.text.dim3,
  fontSize: theme.typography.body2.fontSize,
  cursor: "default",
};

// FixedPositionToC.tsx lines 126-238 — ToC container styles
const tocRootStyles = {
  left: 0,
  top: 0,
  maxHeight: "100vh",
  height: "100%",
  display: "flex",
  flexDirection: "column" as const,
  paddingTop: 22,
  wordBreak: "break-word" as const,
  transition: "opacity .25s ease-in-out 0.5s",
};
const tocWrapperStyles = {
  display: "flex",
  flexDirection: "row" as const,
  justifyContent: "space-evenly",
  flexGrow: 1,
};
const tocProgressBarContainerStyles = {
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "space-evenly",
  "--scrollAmount": "0%",
  marginRight: -4,
  marginBottom: 0,
  width: 1,
  background: theme.palette.grey[400],
  overflowY: "clip" as const,
};
const tocProgressBarStyles = {
  flex: "var(--scrollAmount)",
  display: "flex",
  "&::after": {
    content: '""',
    marginLeft: -0.5,
    paddingLeft: 2,
    alignSelf: "end",
    height: "var(--windowHeight)",
    background: theme.palette.grey[600],
  },
};
const tocUnfilledProgressBarStyles = {
  width: 1,
  flex: "calc(100% - var(--scrollAmount))",
};
const tocRowsStyles = {
  display: "flex",
  flexDirection: "column" as const,
  flexGrow: 1,
};
const tocRowWrapperStyles = {
  position: "relative" as const,
  zIndex: 1,
  display: "flex",
  flexDirection: "column" as const,
};
const tocRowDotContainerStyles = {
  display: "flex",
  alignItems: "center",
};
const tocRowDotStyles = {
  fontSize: 9,
  height: 9,
  lineHeight: "9px",
  background: "#fff",
  marginLeft: 2,
  marginRight: 8,
  zIndex: 1,
  color: theme.palette.grey[700],
};
const tocWrapperMarginStyles = {
  marginLeft: 13,
};
const tocRowOpacityStyles = {
  transition: ".25s",
  opacity: 0,
};

// TableOfContentsRow.tsx lines 12-108 — row styles
const tocRowRootStyles = {
  position: "relative" as const,
  ...theme.typography.body2,
  ...theme.typography.commentStyle,
};
const tocLinkStyles = {
  display: "block",
  paddingTop: 6,
  paddingBottom: 6,
  color: theme.palette.link.tocLink,
  lineHeight: "1em",
  "&:hover": {
    color: theme.palette.link.tocLinkHighlighted,
  },
};
const tocHighlightedStyles = {
  "& .toc-link": {
    color: theme.palette.link.tocLinkHighlighted,
  },
  "& .toc-link::after": {
    content: '"•"',
    marginLeft: 3,
    position: "relative",
    top: 1,
  },
};
const tocTitleContainerStyles = {
  height: "100%",
  maxHeight: 200,
  display: "flex",
  flexDirection: "column-reverse" as const,
};
const tocTitleLinkStyles = {
  paddingTop: "3px !important",
  paddingBottom: "12px !important",
  borderBottom: theme.palette.border.faint,
  "&:hover": {
    opacity: "unset",
  },
};
const tocTitleTextStyles = {
  ...theme.typography.postStyle,
  ...theme.typography.smallCaps,
  fontSize: "1.3rem",
};
const fullHeightSectionOffset = {
  display: "flex",
  flexDirection: "column-reverse" as const,
};
const tocLevel1Styles = {
  paddingLeft: 0,
  ...fullHeightSectionOffset,
};
const tocLevel2Styles = {
  paddingLeft: 12,
  ...fullHeightSectionOffset,
};
const tocLevel3Styles = {
  color: theme.palette.text.dim700,
  paddingLeft: 24,
  ...fullHeightSectionOffset,
};

// ToCColumn.tsx lines 19-132 — sidebar positioning
const tocSidebarStyles = {
  position: "sticky" as const,
  top: 0,
  alignSelf: "flex-start",
  width: 240,
  maxHeight: "100vh",
  flexShrink: 0,
  display: "none",
  [theme.breakpoints.up("md")]: {
    display: "flex",
    flexDirection: "column",
  },
};

// createThemeDefaults.ts — base body typography
const baseBodyTypography = {
  ...theme.typography.body1,
  ...theme.typography.postStyle,
};

export function LWStyles() {
  return (
    <GlobalStyles
      styles={{
        // ── Base body ──
        body: {
          margin: 0,
          padding: 0,
          background: "#fff",
          ...baseBodyTypography,
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },

        // ── Article body from postBodyStyles(theme) ──
        ".article-body": bodyStyleObj as any,
        ".article-body p": pStyleObj as any,

        // ── Title from PostsPageTitle.tsx ──
        ".article-title": postPageTitleStyles as any,

        // ── Header from PostsPagePostHeader.tsx ──
        ".article-header": headerStyles,
        ".article-byline": authorAndSecondaryInfoStyles as any,
        ".article-byline a": {
          color: theme.palette.text.primary,
          textDecoration: "none",
          fontWeight: 600,
          fontSize: (authorStyles as any).fontSize,
        },
        ".article-byline a:hover": {
          color: theme.palette.link.color,
        },

        // ── Date from PostsPageDate.tsx ──
        ".article-date": dateStyles,

        // ── ToC sidebar from ToCColumn.tsx ──
        ".toc-sidebar": tocSidebarStyles as any,

        // ── ToC root from FixedPositionToC.tsx ──
        ".toc-sidebar > *": tocRootStyles as any,
        ".toc-outer-wrapper": tocWrapperStyles as any,
        ".toc-progress-bar-container": tocProgressBarContainerStyles as any,
        ".toc-progress-bar": tocProgressBarStyles as any,
        ".toc-unfilled-progress-bar": tocUnfilledProgressBarStyles,
        ".toc-rows": tocRowsStyles as any,
        ".toc-row-wrapper": tocRowWrapperStyles as any,
        ".toc-row-dot-container": tocRowDotContainerStyles,
        ".toc-row-dot": tocRowDotStyles,
        ".toc-wrapper": tocWrapperMarginStyles,
        ".toc-row-opacity": tocRowOpacityStyles,
        ".toc-sidebar:hover .toc-row-opacity": { opacity: 1 },

        // ── ToC rows from TableOfContentsRow.tsx ──
        ".toc-row": tocRowRootStyles as any,
        ".toc-link": tocLinkStyles,
        ".toc-highlighted": tocHighlightedStyles,
        ".toc-title-container": tocTitleContainerStyles as any,
        ".toc-title-link": tocTitleLinkStyles,
        ".toc-title-text": tocTitleTextStyles,
        ".toc-level-1": tocLevel1Styles as any,
        ".toc-level-2": tocLevel2Styles as any,
        ".toc-level-3": tocLevel3Styles as any,
      }}
    />
  );
}
