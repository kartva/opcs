"use client";

import React from "react";
import { defineStyles, useStyles } from "@/lib/useStyles";

const styles = defineStyles("LWPostsPageDate", (theme: ThemeType) => ({
  date: {
    color: theme.palette.text.dim3,
    fontSize: theme.isFriendlyUI ? undefined : theme.typography.body2.fontSize,
    cursor: "default",
  },
}));

function ordinal(day: number) {
  const mod10 = day % 10;
  const mod100 = day % 100;
  if (mod10 === 1 && mod100 !== 11) return `${day}st`;
  if (mod10 === 2 && mod100 !== 12) return `${day}nd`;
  if (mod10 === 3 && mod100 !== 13) return `${day}rd`;
  return `${day}th`;
}

function formatLWDate(input: string) {
  const date = new Date(input);
  const day = ordinal(date.getUTCDate());
  const month = date.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
  const year = date.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

function formatExpandedDate(input: string) {
  const date = new Date(input);
  return date.toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  });
}

const PostsPageDate = ({
  postedAt,
  curatedDate,
}: {
  postedAt: string;
  curatedDate?: string;
}) => {
  const classes = useStyles(styles);
  const tooltip = curatedDate
    ? `Posted on ${formatExpandedDate(postedAt)}. Curated on ${formatExpandedDate(curatedDate)}.`
    : `Posted on ${formatExpandedDate(postedAt)}.`;

  return (
    <span className={classes.date} title={tooltip}>
      {formatLWDate(postedAt)}
    </span>
  );
};

export default PostsPageDate;
