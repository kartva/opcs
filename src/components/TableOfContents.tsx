"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { defineStyles, useStyles } from "@/lib/useStyles";

export interface TocSection {
  anchor: string;
  title: string;
  level: number; // 1=h2, 2=h3, 3=h4
}

export interface TocSectionWithScale extends TocSection {
  offset: number;
  scale: number;
  spacer?: boolean;
}

interface TableOfContentsProps {
  title: string;
  sections: TocSection[];
  articleRef: React.RefObject<HTMLDivElement | null>;
  embedded?: boolean;
}

const styles = defineStyles("TableOfContents", (theme: ThemeType) => ({
  sidebar: {
    position: "sticky",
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
  },
  root: {
    left: 0,
    top: 0,
    maxHeight: "100vh",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    paddingTop: 22,
    wordBreak: "break-word",
    transition: "opacity .25s ease-in-out 0.5s",
  },
  outerWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    flexGrow: 1,
  },
  progressBarContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-evenly",
    "--scrollAmount": "0%",
    marginRight: -4,
    marginBottom: 0,
    width: 1,
    background: theme.palette.grey[400],
    overflowY: "clip",
  },
  progressBar: {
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
  },
  unfilledProgressBar: {
    width: 1,
    flex: "calc(100% - var(--scrollAmount))",
  },
  rows: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
  },
  rowWrapper: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
  },
  rowDotContainer: {
    display: "flex",
    alignItems: "center",
  },
  rowDot: {
    fontSize: 9,
    height: 9,
    lineHeight: "9px",
    background: "#fff",
    marginLeft: 2,
    marginRight: 8,
    zIndex: 1,
    color: theme.palette.grey[700],
  },
  wrapper: {
    marginLeft: 13,
  },
  rowOpacity: {
    transition: ".25s",
    opacity: 0,
    "$root:hover &": {
      opacity: 1,
    },
  },
  row: {
    position: "relative",
    ...theme.typography.body2,
    ...theme.typography.commentStyle,
  },
  link: {
    display: "block",
    paddingTop: 6,
    paddingBottom: 6,
    color: theme.palette.link.tocLink,
    lineHeight: "1em",
    "&:hover": {
      color: theme.palette.link.tocLinkHighlighted,
    },
  },
  highlighted: {
    "& $link": {
      color: theme.palette.link.tocLinkHighlighted,
    },
    "& $link::after": {
      content: '"•"',
      marginLeft: 3,
      position: "relative",
      top: 1,
    },
  },
  titleContainer: {
    height: "100%",
    maxHeight: 200,
    display: "flex",
    flexDirection: "column-reverse",
  },
  titleLink: {
    paddingTop: "3px !important",
    paddingBottom: "12px !important",
    borderBottom: theme.palette.border.faint,
    "&:hover": {
      opacity: "unset",
    },
  },
  titleText: {
    ...theme.typography.postStyle,
    ...theme.typography.smallCaps,
    fontSize: "1.3rem",
  },
  level1: {
    paddingLeft: 0,
    display: "flex",
    flexDirection: "column-reverse",
  },
  level2: {
    paddingLeft: 12,
    display: "flex",
    flexDirection: "column-reverse",
  },
  level3: {
    color: theme.palette.text.dim700,
    paddingLeft: 24,
    display: "flex",
    flexDirection: "column-reverse",
  },
}));

// ── Copied from ForumMagnum/packages/lesswrong/lib/utils/domUtil.ts ──
function getOffsetChainTop(element: HTMLElement) {
  let y = 0;
  let pos: HTMLElement | null = element;
  while (pos) {
    if (pos.offsetTop) {
      y += pos.offsetTop;
    }
    pos = pos.offsetParent as HTMLElement | null;
  }
  return y;
}

// ── Copied from ForumMagnum scrollUtils.ts ──
function getCurrentSectionMark() {
  return window.innerHeight / 5;
}

// ── Copied from ForumMagnum FixedPositionToC.tsx: normalizeToCScale() ──
function normalizeToCScale({
  containerPosition,
  sections,
}: {
  sections: { anchor: string; title: string; level: number; offset?: number; divider?: boolean }[];
  containerPosition?: { top: number; bottom: number };
}): TocSectionWithScale[] {
  if (sections.length === 0) return [];

  const containerTop = containerPosition?.top || 0;
  const containerBottom = containerPosition?.bottom || 0;
  const totalContentHeight = containerBottom - containerTop;

  const firstSectionOffset = sections[0].offset || 0;
  const gapToFirstSection = firstSectionOffset - containerTop;

  const titleGapSpacer: TocSectionWithScale = {
    title: "",
    anchor: "spacer",
    level: 0,
    offset: containerTop,
    scale:
      gapToFirstSection > 0
        ? (gapToFirstSection / totalContentHeight) * 100
        : 0,
    spacer: true,
  };

  const normalizedSections = sections.map((section, idx) => {
    let nextPositionedIdx = idx + 1;
    while (
      nextPositionedIdx < sections.length &&
      !sections[nextPositionedIdx].offset
    ) {
      nextPositionedIdx++;
    }

    const nextSectionOffset =
      nextPositionedIdx >= sections.length
        ? containerPosition?.bottom ?? 0
        : sections[nextPositionedIdx].offset ?? 0;

    const sectionHeight = nextSectionOffset - (section.offset ?? 0);
    const sectionScale = (sectionHeight / totalContentHeight) * 100;

    return {
      ...section,
      offset: section.offset ?? 0,
      scale: sectionScale,
    };
  });

  return gapToFirstSection > 50
    ? [titleGapSpacer, ...normalizedSections]
    : normalizedSections;
}

// ── Copied from ForumMagnum FixedPositionToC.tsx: getSectionsWithOffsets() ──
function getSectionsWithOffsets(
  postContents: HTMLElement,
  sections: TocSection[]
): TocSectionWithScale[] {
  const postBodyBlocks = Array.from(postContents.querySelectorAll("[id]"));
  const sectionHeaderIds = new Set<string>();
  for (const block of postBodyBlocks) {
    const id = block.getAttribute("id");
    if (id) {
      sectionHeaderIds.add(id);
    }
  }
  const filteredSections = sections.filter((section) =>
    sectionHeaderIds.has(section.anchor)
  );

  const containerTop = getOffsetChainTop(postContents);
  const containerHeight = postContents.offsetHeight;

  const sectionsWithOffsets = filteredSections.map((section) => {
    const anchor = document.getElementById(section.anchor);
    if (anchor) {
      return {
        ...section,
        offset: getOffsetChainTop(anchor),
      };
    } else {
      return section;
    }
  });

  return normalizeToCScale({
    sections: sectionsWithOffsets,
    containerPosition: {
      top: containerTop,
      bottom: containerTop + containerHeight,
    },
  });
}

// ── Copied from ForumMagnum useScrollHighlight.ts ──
function useScrollHighlight(
  sections: TocSectionWithScale[]
): string | null {
  const [current, setCurrent] = useState<string | null>("above");

  const getCurrentSection = useCallback((): string | null => {
    if (sections.length === 0) return null;
    const mark = getCurrentSectionMark();
    let result = "above";
    for (const section of sections) {
      if (section.spacer) continue;
      const el = document.getElementById(section.anchor);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const y = rect.top + rect.height / 2;
      if (y < mark) result = section.anchor;
    }
    return result;
  }, [sections]);

  useEffect(() => {
    const update = () => setCurrent(getCurrentSection());
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, [getCurrentSection]);

  return current;
}

// ── Copied from ForumMagnum usePostReadProgress.ts ──
function usePostReadProgress(
  articleRef: React.RefObject<HTMLElement | null>,
  readingProgressBarRef: React.RefObject<HTMLDivElement | null>
) {
  useEffect(() => {
    const update = () => {
      const postBodyElement = articleRef.current;
      if (!postBodyElement || !readingProgressBarRef.current) return;

      const containerTop = getOffsetChainTop(postBodyElement);
      const containerHeight = postBodyElement.offsetHeight;
      const bottomOfViewport = window.scrollY + window.innerHeight;

      const distanceFromPostTopToViewportBottom =
        bottomOfViewport - containerTop;
      const scrollPercentRaw =
        (distanceFromPostTopToViewportBottom / containerHeight) * 100;
      const clampedPercent = Math.max(0, Math.min(100, scrollPercentRaw));
      readingProgressBarRef.current.style.setProperty(
        "--scrollAmount",
        `${clampedPercent}%`
      );

      // Height of the indicator: portion of the post currently visible
      const postRect = postBodyElement.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const tocHeight =
        readingProgressBarRef.current.getBoundingClientRect().height;

      if (postRect.height <= viewportHeight) {
        readingProgressBarRef.current.style.setProperty(
          "--windowHeight",
          `${tocHeight}px`
        );
      } else {
        const visibleTop = Math.max(0, Math.min(viewportHeight, postRect.top));
        const visibleBottom = Math.max(
          0,
          Math.min(viewportHeight, postRect.bottom)
        );
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const visiblePostPortion = visibleHeight / postRect.height;
        const windowHeightInPixels = Math.max(
          10,
          visiblePostPortion * tocHeight
        );
        readingProgressBarRef.current.style.setProperty(
          "--windowHeight",
          `${windowHeightInPixels}px`
        );
      }
    };

    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, [articleRef, readingProgressBarRef]);
}

// ── Copied from ForumMagnum FixedPositionToC.tsx: waitForAllPostImagesToLoad() ──
async function waitForAllPostImagesToLoad(container: HTMLElement) {
  const images = Array.from(container.getElementsByTagName("img"));
  for (const img of images) {
    if (!img.complete) {
      await new Promise<void>((resolve) => {
        function onLoad() {
          img.removeEventListener("load", onLoad);
          resolve();
        }
        img.addEventListener("load", onLoad);
      });
    }
  }
}

// ── Main component — structure copied from ForumMagnum FixedPositionToC.tsx ──
export function TableOfContents({
  title,
  sections,
  articleRef,
  embedded = false,
}: TableOfContentsProps) {
  const classes = useStyles(styles);
  const [normalizedSections, setNormalizedSections] = useState<
    TocSectionWithScale[]
  >([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const readingProgressBarRef = useRef<HTMLDivElement>(null);

  // Wait for images then measure
  useEffect(() => {
    void (async () => {
      if (articleRef.current) {
        await waitForAllPostImagesToLoad(articleRef.current);
      }
      setHasLoaded(true);
    })();
  }, [articleRef]);

  // Compute section scales (copied from FixedPositionToC useEffect)
  useEffect(() => {
    const postContent = articleRef.current;
    if (!postContent || !hasLoaded) return;
    const newNormalized = getSectionsWithOffsets(postContent, sections);
    setNormalizedSections(newNormalized);
  }, [sections, hasLoaded, articleRef]);

  // Scroll progress (copied from usePostReadProgress)
  usePostReadProgress(articleRef, readingProgressBarRef);

  // Active section tracking (copied from useScrollHighlight)
  const currentSection = useScrollHighlight(normalizedSections);

  if (sections.length === 0 || !hasLoaded) return null;

  const renderedSections = normalizedSections.filter(
    (row) => !row.spacer || row.spacer
  );

  // ── Title row (copied from FixedPositionToC) ──
  const titleRow = (
    <div className={classes.rowWrapper} key="#">
      <div className={classes.rowDotContainer}>
        <span className={`${classes.rowOpacity} ${classes.wrapper}`}>
          <div
            className={`${classes.row} ${classes.level1} ${classes.titleContainer} ${currentSection === "above" ? classes.highlighted : ""}`}
          >
            <a
              href="#"
              className={`${classes.link} ${classes.titleLink}`}
              onClick={(ev) => {
                ev.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <span className={classes.titleText}>{title?.trim()}</span>
            </a>
          </div>
        </span>
      </div>
    </div>
  );

  // ── Section rows (copied from FixedPositionToC) ──
  const rows = renderedSections.map((section) => {
    const scaleStyling =
      section.scale !== undefined ? { flex: section.scale } : undefined;

    if (section.spacer) {
      return (
        <div
          className={classes.rowWrapper}
          style={scaleStyling}
          key={section.anchor}
        />
      );
    }

    const levelClass =
      section.level === 1
        ? classes.level1
        : section.level === 2
          ? classes.level2
          : classes.level3;

    return (
      <div
        className={classes.rowWrapper}
        style={scaleStyling}
        key={section.anchor}
      >
        <div className={classes.rowDotContainer}>
          <div className={classes.rowDot}>•</div>
          <span className={classes.rowOpacity}>
            <div
              className={`${classes.row} ${levelClass} ${section.anchor === currentSection ? classes.highlighted : ""}`}
            >
              <a
                href={`#${section.anchor}`}
                className={classes.link}
                onClick={(ev) => {
                  ev.preventDefault();
                  const el = document.getElementById(section.anchor);
                  if (el) {
                    const rect = el.getBoundingClientRect();
                    const anchorY = rect.top + rect.height / 2;
                    const y = anchorY + window.scrollY - getCurrentSectionMark() + 1;
                    window.scrollTo({ top: y, behavior: "smooth" });
                    history.replaceState(null, "", `#${section.anchor}`);
                  }
                }}
              >
                <span>{section.title}</span>
              </a>
            </div>
          </span>
        </div>
      </div>
    );
  });

  // ── Render structure copied from FixedPositionToC ──
  const contents = (
    <div className={classes.root}>
      <div className={classes.outerWrapper}>
        <div
          className={classes.progressBarContainer}
          ref={readingProgressBarRef}
        >
          <div className={classes.progressBar} />
          <div className={classes.unfilledProgressBar} />
        </div>
        <div className={classes.rows}>
          {titleRow}
          {rows}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return <div aria-label="Table of contents">{contents}</div>;
  }

  return (
    <nav className={classes.sidebar} aria-label="Table of contents">
      {contents}
    </nav>
  );
}
