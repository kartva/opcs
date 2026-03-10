"use client";

import React from "react";
import classNames from "classnames";
import { defineStyles, useStyles } from "@/lib/useStyles";

export const LW_POST_TITLE_FONT_SIZE = "3.75rem";

export const postPageTitleStyles = (theme: ThemeType) => ({
  ...theme.typography.display3,
  ...theme.typography.postStyle,
  ...theme.typography.headerStyle,
  marginTop: theme.isFriendlyUI ? 5 : 0,
  marginLeft: 0,
  marginBottom: theme.isFriendlyUI ? 12 : 0,
  color: theme.palette.text.primary,
  textWrap: theme.isBookUI ? "balance" : undefined,
  [theme.breakpoints.down("sm")]: theme.isFriendlyUI
    ? {
        fontSize: "2.3rem",
        marginTop: 20,
      }
    : {
        fontSize: "3.5rem",
      },
  ...(theme.isFriendlyUI
    ? {
        fontSize: "3rem",
      }
    : {
        fontSize: LW_POST_TITLE_FONT_SIZE,
        lineHeight: "1.1",
      }),
  [theme.breakpoints.down("xs")]: theme.isFriendlyUI
    ? {
        fontSize: "2.3rem",
      }
    : {
        fontSize: "2.5rem",
      },
});

const styles = defineStyles("LWPostsPageTitle", (theme: ThemeType) => ({
  root: {
    ...postPageTitleStyles(theme),
    ...(theme.isFriendlyUI && {
      lineHeight: 1.25,
      fontWeight: 700,
    }),
  },
  draft: {
    color: theme.palette.text.dim4,
  },
  question: {
    color: theme.palette.text.dim3,
    display: "block",
  },
  link: {
    color: "inherit",
    textDecoration: "none",
    "&:hover": {
      opacity: "unset",
    },
  },
  lastWord: {
    display: "inline-block",
  },
}));

const PostsPageTitle = ({
  title,
  href = "#",
  draft = false,
  className,
}: {
  title: string;
  href?: string;
  draft?: boolean;
  className?: string;
}) => {
  const classes = useStyles(styles);

  const words = title.trim().split(/\s+/);
  const mostOfTitle = words.slice(0, -1).join(" ");
  const lastWordOfTitle = words[words.length - 1] ?? "";

  return (
    <div>
      <div className={classNames(classes.root, className)}>
        <a href={href} className={classes.link}>
          {draft && <span className={classes.draft}>[Draft] </span>}
          {mostOfTitle}
          {mostOfTitle && " "}
          <span className={classes.lastWord}>{lastWordOfTitle}</span>
        </a>
      </div>
    </div>
  );
};

export default PostsPageTitle;
