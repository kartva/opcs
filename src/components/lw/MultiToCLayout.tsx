"use client";

import classNames from "classnames";
import React, { useEffect, useRef } from "react";
import { MAX_COLUMN_WIDTH } from "@/lib/constants";
import { fullHeightToCEnabled } from "@/lib/betas";
import { defineStyles, useStyles } from "@/lib/useStyles";

export const MAX_CONTENT_WIDTH = 720;
const TOC_OFFSET_TOP = 92;
const TOC_OFFSET_BOTTOM = 64;

export const HOVER_CLASSNAME = "ToCRowHover";
export const DEFAULT_FIXED_TOC_COMMENT_COUNT_HEIGHT = 50;

const STICKY_BLOCK_SCROLLER_CLASS_NAME = "MultiToCLayoutStickyBlockScroller";

const styles = defineStyles("MultiToCLayout", (theme: ThemeType) => ({
  root: {
    [`&:has($gap1:hover) .${HOVER_CLASSNAME}, &:has($toc:hover) .${HOVER_CLASSNAME}, &:has($tocFooter:hover) .${HOVER_CLASSNAME}`]:
      {
        opacity: 1,
      },
  },
  tableOfContents: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: `
      0px
      minmax(200px, 270px)
      minmax(35px, 0.5fr)
      minmax(min-content, ${MAX_COLUMN_WIDTH}px)
      minmax(10px,30px)
      50px
      minmax(0px, 0.5fr)
    `,
    [theme.breakpoints.up("lg")]: {
      gridTemplateColumns: `
        0px
        minmax(200px, 270px)
        minmax(35px, 0.5fr)
        minmax(min-content, ${MAX_COLUMN_WIDTH}px)
        minmax(10px,30px)
        min-content
        minmax(0px, 0.5fr)
      `,
    },
    [theme.breakpoints.down("sm")]: {
      paddingTop: 12,
      gridTemplateColumns: `
        0px
        0px
        1fr
        minmax(0,${MAX_COLUMN_WIDTH}px)
        minmax(5px,1fr)
        min-content
        0px
      `,
    },
  },
  onEmbeddedPostPage: {
    gridTemplateColumns: `
      0px
      0px
      1fr
      minmax(0,${MAX_COLUMN_WIDTH}px)
      minmax(5px,1fr)
      0px
      0px
    `,
  },
  gap1: { gridArea: "gap1" },
  toc: {
    position: "unset",
    width: "unset",
    marginTop: fullHeightToCEnabled() ? -50 : -TOC_OFFSET_TOP,
    marginBottom: fullHeightToCEnabled() ? undefined : -TOC_OFFSET_BOTTOM,
    [theme.breakpoints.down("sm")]: {
      display: "none",
      marginTop: 0,
      marginBottom: 0,
    },
  },
  splashPageHeaderToc: {
    marginTop: "calc(-100vh - 64px)",
  },
  normalHeaderToc: {},
  commentToCMargin: {
    marginTop: "unset",
  },
  commentToCIntersection: {
    top: "-1px !important",
  },
  "@global": {
    [`body:has(.headroom--pinned) .${STICKY_BLOCK_SCROLLER_CLASS_NAME}, body:has(.headroom--unfixed) .${STICKY_BLOCK_SCROLLER_CLASS_NAME}`]:
      {
        top: "var(--header-height)",
        height: `calc(100vh - var(--header-height) - var(--fixed-toc-footer-height, ${DEFAULT_FIXED_TOC_COMMENT_COUNT_HEIGHT}px))`,
      },
  },
  stickyBlockScroller: {
    position: "sticky",
    fontSize: 12,
    top: 0,
    transition: "top 0.2s ease-in-out, height 0.2s ease-in-out",
    lineHeight: 1,
    marginLeft: 1,
    paddingLeft: 16,
    textAlign: "left",
    maxHeight: `calc(100vh - var(--fixed-toc-footer-height, ${DEFAULT_FIXED_TOC_COMMENT_COUNT_HEIGHT}px))`,
    height: fullHeightToCEnabled()
      ? `calc(100vh - var(--fixed-toc-footer-height, ${DEFAULT_FIXED_TOC_COMMENT_COUNT_HEIGHT}px))`
      : undefined,
    overflowY: "auto",
    scrollbarWidth: "none",
    "&::-webkit-scrollbar": {
      width: 0,
    },
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
  },
  stickyBlock: {
    direction: "ltr",
    height: fullHeightToCEnabled() ? "100%" : undefined,
    paddingTop: fullHeightToCEnabled() ? undefined : TOC_OFFSET_TOP,
    paddingBottom: fullHeightToCEnabled() ? undefined : TOC_OFFSET_BOTTOM,
  },
  content: {},
  rhs: {},
  tocFooter: {
    position: "fixed",
    paddingLeft: 12,
    paddingTop: 12,
    paddingBottom: 20,
    height: `var(--fixed-toc-footer-height, ${DEFAULT_FIXED_TOC_COMMENT_COUNT_HEIGHT}px)`,
    bottom: 0,
    left: 0,
    width: 240,
    backgroundColor: theme.palette.background.pageActiveAreaBackground,
    zIndex: 1000,
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
  },
}));

export type ToCLayoutSegment = {
  toc?: React.ReactNode;
  centralColumn: React.ReactNode;
  rightColumn?: React.ReactNode;
  isCommentToC?: boolean;
};

const MultiToCLayout = ({
  segments,
  tocRowMap = [],
  showSplashPageHeader = false,
  tocContext,
  sharedToCFooter,
  embedded,
}: {
  segments: ToCLayoutSegment[];
  tocRowMap?: number[];
  showSplashPageHeader?: boolean;
  tocContext?: "tag" | "post";
  sharedToCFooter?: React.ReactNode;
  embedded?: boolean;
}) => {
  const classes = useStyles(styles);
  const tocVisible = true;
  const gridTemplateAreas = segments
    .map(
      (_segment, i) =>
        `"... toc${tocRowMap[i] ?? i} gap1 content${i} gap2 rhs${i} ..."`
    )
    .join("\n");

  const gridTemplateRows = segments
    .map((_segment, i) => ((i + 1) >= segments.length ? "1fr" : "min-content"))
    .join(" ");

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (rootRef.current) {
      const fixedTocFooterHeight =
        tocContext === "tag" ? 20 : DEFAULT_FIXED_TOC_COMMENT_COUNT_HEIGHT;
      rootRef.current.style.setProperty(
        "--fixed-toc-footer-height",
        `${fixedTocFooterHeight}px`
      );
    }
  }, [tocContext]);

  return (
    <div className={classes.root} ref={rootRef}>
      <div
        className={classNames(
          classes.tableOfContents,
          embedded && classes.onEmbeddedPostPage
        )}
        style={{ gridTemplateAreas, gridTemplateRows }}
      >
        {segments.map((segment, i) => (
          <React.Fragment key={i}>
            {segment.toc && tocVisible && (
              <div
                style={{ gridArea: `toc${i}` }}
                className={classNames(
                  classes.toc,
                  segment.isCommentToC && classes.commentToCMargin,
                  showSplashPageHeader && classes.splashPageHeaderToc,
                  !showSplashPageHeader && classes.normalHeaderToc
                )}
              >
                {!embedded && (
                  <div
                    className={classNames(
                      classes.stickyBlockScroller,
                      STICKY_BLOCK_SCROLLER_CLASS_NAME,
                      segment.isCommentToC && classes.commentToCIntersection
                    )}
                  >
                    <div className={classes.stickyBlock}>{segment.toc}</div>
                  </div>
                )}
                {embedded && segment.toc}
              </div>
            )}
            <div className={classes.gap1} />
            <div className={classes.content} style={{ gridArea: `content${i}` }}>
              {segment.centralColumn}
            </div>
            {segment.rightColumn && (
              <div className={classes.rhs} style={{ gridArea: `rhs${i}` }}>
                {segment.rightColumn}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {sharedToCFooter && !embedded && (
        <div className={classes.tocFooter}>{sharedToCFooter}</div>
      )}
    </div>
  );
};

export default MultiToCLayout;
