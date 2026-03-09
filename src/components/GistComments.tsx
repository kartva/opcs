"use client";

const GIST_URL =
  "https://gist.github.com/kartva/30c528420d68869dbcf376cd028fe038";

export function GistComments() {
  return (
    <section className="gist-comments">
      <h2>Comments</h2>
      <p>
        This article is mirrored from a{" "}
        <a href={GIST_URL} target="_blank" rel="noopener noreferrer">
          GitHub Gist
        </a>
        . To leave a comment, star the gist, or view the discussion, visit the
        gist page.
      </p>
      <a
        href={GIST_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="gist-link-button"
      >
        View &amp; Comment on GitHub Gist →
      </a>
    </section>
  );
}
