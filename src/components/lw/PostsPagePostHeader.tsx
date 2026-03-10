"use client";

import React from "react";
import classNames from "classnames";
import { defineStyles, useStyles } from "@/lib/useStyles";
import PostsPageDate from "./PostsPageDate";
import PostsPageTitle from "./PostsPageTitle";

const SECONDARY_SPACING = 20;

const styles = defineStyles("LWPostsPagePostHeader", (theme: ThemeType) => ({
  header: {
    position: "relative",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.isFriendlyUI ? 20 : 16,
  },
  headerLeft: {
    width: "100%",
  },
  eventHeader: {
    marginBottom: 0,
  },
  authorAndSecondaryInfo: {
    display: "flex",
    alignItems: "baseline",
    columnGap: SECONDARY_SPACING,
    flexWrap: "wrap",
    fontSize: theme.isFriendlyUI ? theme.typography.body1.fontSize : "1.4rem",
    fontWeight: theme.isFriendlyUI ? 450 : undefined,
    fontFamily: theme.typography.uiSecondary.fontFamily,
    color: theme.palette.text.dim3,
    paddingBottom: theme.isFriendlyUI ? 12 : undefined,
    borderBottom: theme.isFriendlyUI ? theme.palette.border.grey300 : undefined,
  },
  secondaryInfo: {
    flexGrow: 1,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    columnGap: SECONDARY_SPACING,
    rowGap: "10px",
    flexWrap: "wrap",
    [theme.breakpoints.down("sm")]: {
      justifyContent: "flex-start",
    },
  },
  secondaryInfoLeft: {
    display: "flex",
    alignItems: "baseline",
    columnGap: SECONDARY_SPACING,
    flexWrap: "wrap",
  },
  authorInfo: {
    display: "flex",
    alignItems: "baseline",
    columnGap: SECONDARY_SPACING,
  },
  authors: {
    fontSize: theme.typography.body1.fontSize,
  },
  authorLink: {
    color: theme.palette.text.primary,
    textDecoration: "none",
  },
  secondaryInfoLink: {
    fontWeight: theme.isFriendlyUI ? 450 : undefined,
    fontSize: theme.isFriendlyUI ? undefined : theme.typography.body2.fontSize,
    "@media print": { display: "none" },
  },
  headerFooter: {
    display: "flex",
    justifyContent: "space-between",
    [theme.breakpoints.down("sm")]: {
      flexDirection: "column",
    },
    marginTop: 8,
    marginBottom: 16,
  },
  tagSection: {
    flex: 1,
    display: "flex",
    flexDirection: theme.isFriendlyUI ? "column" : "row",
    height: "100%",
  },
}));

const PostsPagePostHeader = ({
  title,
  authorName,
  authorUrl,
  postedAt,
  curatedDate,
  draft = false,
  className,
}: {
  title: string;
  authorName: string;
  authorUrl: string;
  postedAt: string;
  curatedDate?: string;
  draft?: boolean;
  className?: string;
}) => {
  const classes = useStyles(styles);

  const secondaryInfoNode = (
    <div className={classes.secondaryInfo}>
      <div className={classes.secondaryInfoLeft}>
        <PostsPageDate postedAt={postedAt} curatedDate={curatedDate} />
      </div>
    </div>
  );

  return (
    <>
      <div className={classNames(classes.header, className, classes.eventHeader)}>
        <div className={classes.headerLeft}>
          <PostsPageTitle title={title} draft={draft} />
          <div className={classes.authorAndSecondaryInfo}>
            <div className={classes.authorInfo}>
              <div className={classes.authors}>
                <a
                  href={authorUrl}
                  className={classes.authorLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {authorName}
                </a>
              </div>
            </div>
            {secondaryInfoNode}
          </div>
        </div>
      </div>
      <div className={classes.headerFooter}>
        <div className={classes.tagSection} />
      </div>
    </>
  );
};

export default PostsPagePostHeader;
