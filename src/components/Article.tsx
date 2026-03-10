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
  postBody: {
    width: "100%",
  },
  postContent: {
    marginBottom: 40,
  },
  articleColumn: {
    minWidth: 0,
  },
}));

export function Article({ html }: ArticleProps) {
  const title = "Optimizing Purdue CS";
  const classes = useStyles(styles);
  const [tocSections, setTocSections] = useState<TocSection[]>([]);
  const articleRef = useRef<HTMLDivElement>(null);
  const postedAt = "2025-03-09T00:00:00.000Z";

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
        <PostsPagePostHeader
          title={title}
          authorName="Kartavya Vashishtha"
          authorUrl="https://github.com/kartva/"
          postedAt={postedAt}
        />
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
  );
}
