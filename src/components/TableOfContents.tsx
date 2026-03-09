"use client";

export interface TocEntry {
  id: string;
  text: string;
  depth: number; // 2 or 3
}

interface TableOfContentsProps {
  entries: TocEntry[];
  activeId: string;
}

export function TableOfContents({ entries, activeId }: TableOfContentsProps) {
  if (entries.length === 0) return null;

  return (
    <nav className="toc-sidebar" aria-label="Table of contents">
      <div className="toc-title">Contents</div>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={[
                entry.depth === 3 ? "toc-depth-2" : "",
                entry.depth === 4 ? "toc-depth-3" : "",
                activeId === entry.id ? "active" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
