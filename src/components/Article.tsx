"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeRaw from "rehype-raw";
import rehypeAlerts from "@/lib/rehype-alerts";
import { TableOfContents, TocEntry } from "./TableOfContents";
import { GistComments } from "./GistComments";

interface ArticleProps {
  markdown: string;
}

export function Article({ markdown }: ArticleProps) {
  const [tocEntries, setTocEntries] = useState<TocEntry[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const articleRef = useRef<HTMLDivElement>(null);

  // Build TOC entries after render
  useEffect(() => {
    if (!articleRef.current) return;
    const headings = articleRef.current.querySelectorAll("h1, h2, h3");
    const entries: TocEntry[] = [];
    headings.forEach((el) => {
      const id = el.id;
      if (!id) return;
      const depth = parseInt(el.tagName[1], 10);
      // Skip h1 (the main title)
      if (depth === 1) return;
      entries.push({
        id,
        text: el.textContent || "",
        depth,
      });
    });
    setTocEntries(entries);
  }, [markdown]);

  // Intersection observer for active heading tracking
  const handleActiveChange = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  useEffect(() => {
    if (!articleRef.current) return;
    const headings = articleRef.current.querySelectorAll("h2, h3");
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible heading
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          handleActiveChange(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20px 0px -70% 0px",
        threshold: 0,
      }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [tocEntries, handleActiveChange]);

  return (
    <div className="page-wrapper">
      <TableOfContents entries={tocEntries} activeId={activeId} />
      <main className="article-column">
        <article className="article-body" ref={articleRef}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, rehypeSlug, rehypeAlerts]}
          >
            {markdown}
          </ReactMarkdown>
        </article>
        <GistComments />
      </main>
    </div>
  );
}
