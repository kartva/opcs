"use client";

import { useEffect, useRef, useState } from "react";
import { CENTRAL_COLUMN_WIDTH } from "@/lib/constants";
import { defineStyles, useStyles } from "@/lib/useStyles";
import { TableOfContents, TocSection } from "./TableOfContents";
import ContentStyles from "./common/ContentStyles";
import { GistComments } from "./GistComments";
import MultiToCLayout from "./lw/MultiToCLayout";
import PostsPagePostHeader from "./lw/PostsPagePostHeader";

interface ArticleProps {
  html: string;
}

const styles = defineStyles("ArticlePage", (theme: ThemeType) => ({
  centralColumn: {
    marginLeft: "auto",
    marginRight: "auto",
    maxWidth: CENTRAL_COLUMN_WIDTH,
  },
  hero: {
    position: "relative",
    marginBottom: 34,
    "@media print": {
      breakInside: "avoid",
    },
  },
  heroFrame: {
    position: "relative",
    minHeight: "min(72vh, 760px)",
    overflow: "hidden",
    background:
      "linear-gradient(180deg, rgba(219, 226, 231, 0.92) 0%, rgba(245, 243, 238, 0.38) 100%)",
    boxShadow: "0 22px 60px rgba(55, 44, 31, 0.12)",
    [theme.breakpoints.down("sm")]: {
      minHeight: 480,
      marginLeft: -16,
      marginRight: -16,
    },
  },
  heroImage: {
    position: "absolute",
    inset: 0,
    backgroundImage: 'url("/opcs/images/purdue-bell-tower.jpg")',
    backgroundRepeat: "no-repeat",
    backgroundPosition: "62% center",
    backgroundSize: "cover",
    transform: "scale(1.02)",
    [theme.breakpoints.down("sm")]: {
      backgroundPosition: "64% center",
    },
  },
  heroWash: {
    position: "absolute",
    inset: 0,
    background: `
      linear-gradient(90deg, rgba(248, 244, 237, 0.98) 0%, rgba(248, 244, 237, 0.86) 26%, rgba(248, 244, 237, 0.18) 53%, rgba(248, 244, 237, 0.06) 100%),
      linear-gradient(180deg, rgba(248, 244, 237, 0.12) 0%, rgba(248, 244, 237, 0.05) 42%, rgba(248, 244, 237, 0.7) 84%, rgba(248, 244, 237, 0.98) 100%)
    `,
    [theme.breakpoints.down("sm")]: {
      background: `
        linear-gradient(180deg, rgba(248, 244, 237, 0.14) 0%, rgba(248, 244, 237, 0.1) 36%, rgba(248, 244, 237, 0.72) 84%, rgba(248, 244, 237, 0.98) 100%),
        linear-gradient(90deg, rgba(248, 244, 237, 0.9) 0%, rgba(248, 244, 237, 0.5) 38%, rgba(248, 244, 237, 0.08) 74%, rgba(248, 244, 237, 0.08) 100%)
      `,
    },
  },
  heroHeaderWrap: {
    position: "absolute",
    left: 32,
    right: 32,
    bottom: 30,
    display: "flex",
    alignItems: "flex-end",
    [theme.breakpoints.down("sm")]: {
      left: 18,
      right: 18,
      bottom: 18,
    },
  },
  headerPanel: {
    maxWidth: 520,
    padding: "26px 28px 20px",
    background: "rgba(248, 244, 237, 0.88)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 18px 45px rgba(54, 42, 29, 0.14)",
    textShadow: "none",
    "& .LWPostsPageTitle-root": {
      fontSize: "4.7rem",
      lineHeight: 1,
      marginBottom: 12,
      maxWidth: 420,
      textWrap: "balance",
      [theme.breakpoints.down("md")]: {
        fontSize: "4rem",
      },
      [theme.breakpoints.down("sm")]: {
        fontSize: "3rem",
        maxWidth: "100%",
      },
    },
    "& .LWPostsPagePostHeader-authorAndSecondaryInfo": {
      marginTop: 0,
      fontSize: "1.05rem",
      color: "rgba(67, 51, 35, 0.76)",
    },
    "& .LWPostsPagePostHeader-authorLink": {
      color: "rgba(28, 21, 16, 0.86)",
    },
    "& .LWPostsPageDate-date": {
      color: "rgba(49, 38, 28, 0.62)",
    },
    "& .LWPostsPagePostHeader-headerFooter": {
      marginBottom: 0,
    },
    [theme.breakpoints.down("sm")]: {
      maxWidth: "100%",
      padding: "22px 22px 18px",
    },
  },
  heroNote: {
    position: "absolute",
    top: 28,
    right: 28,
    zIndex: 2,
    maxWidth: 230,
    padding: "12px 14px",
    background: "rgba(248, 244, 237, 0.8)",
    backdropFilter: "blur(10px)",
    color: "rgba(66, 50, 35, 0.86)",
    fontSize: 12,
    lineHeight: 1.6,
    boxShadow: "0 12px 28px rgba(54, 42, 29, 0.1)",
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
  },
  heroNoteLabel: {
    display: "block",
    marginBottom: 6,
    fontSize: 10,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "rgba(82, 61, 43, 0.64)",
  },
  postBody: {
    width: "100%",
  },
  postContent: {
    marginBottom: 40,
  },
  articleColumn: {
    minWidth: 0,
  },
  mobileTocButton: {
    position: "fixed",
    top: 16,
    left: 16,
    zIndex: 30,
    border: 0,
    borderRadius: 999,
    background: "rgba(36, 28, 22, 0.88)",
    color: "#f8f4ed",
    padding: "10px 14px",
    fontSize: 12,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.2)",
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
  },
  mobileTocScrim: {
    position: "fixed",
    inset: 0,
    background: "rgba(26, 20, 15, 0.34)",
    opacity: 0,
    pointerEvents: "none",
    transition: "opacity 180ms ease",
    zIndex: 39,
  },
  mobileTocScrimOpen: {
    opacity: 1,
    pointerEvents: "auto",
  },
  mobileTocDrawer: {
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    width: "min(84vw, 320px)",
    padding: "20px 18px 28px",
    background: "#faf7f2",
    boxShadow: "18px 0 48px rgba(0, 0, 0, 0.16)",
    transform: "translateX(-100%)",
    transition: "transform 220ms ease",
    zIndex: 40,
    overflowY: "auto",
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
  },
  mobileTocDrawerOpen: {
    transform: "translateX(0)",
  },
  mobileTocHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    fontSize: 12,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "rgba(48, 36, 27, 0.75)",
  },
  mobileTocClose: {
    border: 0,
    background: "transparent",
    color: "inherit",
    fontSize: 26,
    lineHeight: 1,
    padding: 0,
  },
  sidenoteLink: {
    color: "inherit",
  },
  mobileAttribution: {
    margin: "16px 0 24px",
    padding: "12px 14px",
    background: "rgba(236, 229, 219, 0.55)",
    borderLeft: "2px solid rgba(98, 74, 52, 0.28)",
    color: "rgba(52, 39, 29, 0.84)",
    fontSize: 13,
    lineHeight: 1.5,
    [theme.breakpoints.down("md")]: {
      display: "block",
    },
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
  },
}));

export function Article({ html }: ArticleProps) {
  const title = "Optimizing Purdue CS";
  const classes = useStyles(styles);
  const [tocSections, setTocSections] = useState<TocSection[]>([]);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const articleRef = useRef<HTMLDivElement>(null);
  const postedAt = "2025-03-09T00:00:00.000Z";

  useEffect(() => {
    document.body.style.overflow = mobileTocOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileTocOpen]);

  // Build TOC entries after render
  useEffect(() => {
    if (!articleRef.current) return;
    const headings = articleRef.current.querySelectorAll("h2, h3, h4");
    const sections: TocSection[] = [];
    headings.forEach((el) => {
      const id = el.id;
      if (!id) return;
      const depth = parseInt(el.tagName[1], 10);
      // level: 1=h2, 2=h3, 3=h4 (matches LW's indentLevel scheme)
      sections.push({
        anchor: id,
        title: el.textContent || "",
        level: depth - 1,
      });
    });
    setTocSections(sections);
  }, [html]);

  const centralColumn = (
      <main className={`${classes.centralColumn} ${classes.articleColumn}`}>
        <section className={classes.hero}>
          <div className={classes.heroFrame}>
            <div className={classes.heroImage} />
            <div className={classes.heroWash} />
            <aside className={classes.heroNote}>
              <span className={classes.heroNoteLabel}>Image note</span>
              Photo:{" "}
              <a
                className={classes.sidenoteLink}
                href="https://commons.wikimedia.org/wiki/File:Purdue_Bell_Tower_Purdue_University_2016_02.jpg"
                target="_blank"
                rel="noreferrer"
              >
                Purdue Bell Tower, Purdue University, 2016
              </a>{" "}
              by Julian Herzog, licensed CC BY 4.0.
            </aside>
            <div className={classes.heroHeaderWrap}>
              <PostsPagePostHeader
                className={classes.headerPanel}
                title={title}
                authorName="Kartavya Vashishtha"
                authorUrl="https://github.com/kartva/"
                postedAt={postedAt}
              />
            </div>
          </div>
        </section>
        <aside className={classes.mobileAttribution}>
          Photo:{" "}
          <a
            className={classes.sidenoteLink}
            href="https://commons.wikimedia.org/wiki/File:Purdue_Bell_Tower_Purdue_University_2016_02.jpg"
            target="_blank"
            rel="noreferrer"
          >
            Purdue Bell Tower, Purdue University, 2016
          </a>{" "}
          by Julian Herzog, licensed CC BY 4.0.
        </aside>
        <div className={`${classes.postBody} ${classes.postContent}`}>
          <ContentStyles
            contentType="post"
            ref={articleRef}
          >
            <div
              id="postBody"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </ContentStyles>
        </div>
        <GistComments />
      </main>
  );

  return (
    <>
      <button
        type="button"
        className={classes.mobileTocButton}
        onClick={() => setMobileTocOpen(true)}
      >
        Contents
      </button>
      <div
        className={`${classes.mobileTocScrim} ${mobileTocOpen ? classes.mobileTocScrimOpen : ""}`}
        onClick={() => setMobileTocOpen(false)}
      />
      <aside
        className={`${classes.mobileTocDrawer} ${mobileTocOpen ? classes.mobileTocDrawerOpen : ""}`}
        aria-hidden={!mobileTocOpen}
      >
        <div className={classes.mobileTocHeader}>
          <span>Table of contents</span>
          <button
            type="button"
            className={classes.mobileTocClose}
            onClick={() => setMobileTocOpen(false)}
            aria-label="Close table of contents"
          >
            ×
          </button>
        </div>
        <TableOfContents
          title={title}
          sections={tocSections}
          articleRef={articleRef}
          embedded
          onNavigate={() => setMobileTocOpen(false)}
        />
      </aside>
      <MultiToCLayout
        tocContext="post"
        segments={[
          {
            toc: (
              <TableOfContents
                title={title}
                sections={tocSections}
                articleRef={articleRef}
                embedded
              />
            ),
            centralColumn,
          },
        ]}
      />
    </>
  );
}
