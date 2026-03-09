"use client";

import { useEffect, useRef } from "react";

const GIST_ID = "30c528420d68869dbcf376cd028fe038";

export function GistComments() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Embed the gist which includes its comments
    const script = document.createElement("script");
    script.src = `https://gist.github.com/kartva/${GIST_ID}.js`;
    script.async = true;
    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, []);

  return (
    <section className="gist-comments">
      <h2>Comments</h2>
      <p style={{ fontSize: "14px", color: "#666", marginBottom: "16px" }}>
        Comments are loaded from the{" "}
        <a href={`https://gist.github.com/kartva/${GIST_ID}`}>
          GitHub Gist
        </a>
        . Leave a comment there to have it appear here.
      </p>
      <div ref={containerRef} />
    </section>
  );
}
