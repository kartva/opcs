type TocItem = {
  id: string;
  text: string;
  depth: number;
};

const headingSelector = "article[data-article-body] h2, article[data-article-body] h3, article[data-article-body] h4";

const createSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

const getTocItems = (): TocItem[] => {
  const headings = Array.from(document.querySelectorAll<HTMLHeadingElement>(headingSelector));
  return headings.map((heading) => {
    if (!heading.id) {
      heading.id = createSlug(heading.textContent || "section");
    }

    return {
      id: heading.id,
      text: heading.textContent || "",
      depth: Number.parseInt(heading.tagName.slice(1), 10)
    };
  });
};

const renderToc = (container: HTMLElement, items: TocItem[]) => {
  container.innerHTML = "";

  const list = document.createElement("ol");
  list.className = "toc-list__items";

  for (const item of items) {
    const entry = document.createElement("li");
    entry.className = `toc-list__item toc-list__item--depth-${item.depth}`;

    const link = document.createElement("a");
    link.className = "toc-list__link";
    link.href = `#${item.id}`;
    link.dataset.targetId = item.id;
    link.textContent = item.text;

    entry.append(link);
    list.append(entry);
  }

  container.append(list);
};

const setupAnchors = () => {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc-list__link"));
  for (const link of links) {
    link.addEventListener("click", (event) => {
      const targetId = link.dataset.targetId;
      if (!targetId) return;

      const heading = document.getElementById(targetId);
      if (!heading) return;

      event.preventDefault();
      heading.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${targetId}`);

      const mobileToc = document.querySelector<HTMLElement>("[data-mobile-toc]");
      if (mobileToc?.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }
};

const setActiveHeading = (id: string) => {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc-list__link"));
  for (const link of links) {
    const isActive = link.dataset.targetId === id;
    link.classList.toggle("is-active", isActive);
    link.setAttribute("aria-current", isActive ? "true" : "false");

    if (!isActive) continue;

    const scrollParent = link.closest<HTMLElement>("[data-toc-scroll], .toc-list--mobile");
    if (!scrollParent) continue;

    const linkTop = link.offsetTop;
    const linkBottom = linkTop + link.offsetHeight;
    const visibleTop = scrollParent.scrollTop;
    const visibleBottom = visibleTop + scrollParent.clientHeight;
    const padding = 28;

    if (linkTop >= visibleTop + padding && linkBottom <= visibleBottom - padding) {
      continue;
    }

    const targetTop = linkTop - scrollParent.clientHeight / 2 + link.offsetHeight / 2;
    scrollParent.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth"
    });
  }
};

const updateProgress = () => {
  const article = document.querySelector<HTMLElement>("[data-reading-surface]");
  const indicator = document.querySelector<HTMLElement>("[data-progress-indicator]");
  if (!article || !indicator) return;

  const viewportHeight = window.innerHeight;
  const rect = article.getBoundingClientRect();
  const scrollTop = window.scrollY + rect.top;
  const articleHeight = article.offsetHeight;
  const scrollRange = Math.max(articleHeight - viewportHeight, 1);
  const progress = Math.min(Math.max((window.scrollY - scrollTop) / scrollRange, 0), 1);
  const visibleRatio = Math.min(viewportHeight / Math.max(articleHeight, viewportHeight), 1);
  const indicatorHeight = Math.max(visibleRatio * 100, 14);
  const offset = progress * (100 - indicatorHeight);

  indicator.style.height = `${indicatorHeight}%`;
  indicator.style.transform = `translateY(${offset}%)`;
};

const setupScrollSpy = () => {
  const headings = Array.from(document.querySelectorAll<HTMLHeadingElement>(headingSelector));
  if (!headings.length) return;

  let currentId = headings[0]?.id || "";
  setActiveHeading(currentId);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (!visible.length) return;

      currentId = (visible[0].target as HTMLElement).id;
      setActiveHeading(currentId);
    },
    {
      rootMargin: "-18% 0px -60% 0px",
      threshold: [0.1, 0.25, 0.5, 0.75, 1]
    }
  );

  headings.forEach((heading) => observer.observe(heading));
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
};

const openDrawer = () => {
  const trigger = document.querySelector<HTMLElement>("[data-toc-trigger]");
  const mobileToc = document.querySelector<HTMLElement>("[data-mobile-toc]");
  if (!trigger || !mobileToc) return;

  trigger.setAttribute("aria-expanded", "true");
  trigger.classList.add("is-hidden");
  mobileToc.classList.add("is-open");
  mobileToc.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
};

const closeDrawer = () => {
  const trigger = document.querySelector<HTMLElement>("[data-toc-trigger]");
  const mobileToc = document.querySelector<HTMLElement>("[data-mobile-toc]");
  if (!trigger || !mobileToc) return;

  trigger.setAttribute("aria-expanded", "false");
  trigger.classList.remove("is-hidden");
  mobileToc.classList.remove("is-open");
  mobileToc.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
};

const setupDrawer = () => {
  document.querySelector<HTMLElement>("[data-toc-trigger]")?.addEventListener("click", openDrawer);
  document.querySelectorAll<HTMLElement>("[data-toc-close]").forEach((node) => {
    node.addEventListener("click", closeDrawer);
  });
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

const renderComment = (comment: {
  body_html: string;
  created_at: string;
  user: { avatar_url: string; html_url: string; login: string };
}) => {
  const article = document.createElement("article");
  article.className = "comment-card";
  article.innerHTML = `
    <header class="comment-card__header">
      <img class="comment-card__avatar" src="${comment.user.avatar_url}" alt="" width="44" height="44" />
      <div>
        <a class="comment-card__author" href="${comment.user.html_url}" target="_blank" rel="noreferrer">${comment.user.login}</a>
        <p class="comment-card__date">${formatDate(comment.created_at)}</p>
      </div>
    </header>
    <div class="comment-card__body">${comment.body_html}</div>
  `;
  return article;
};

const setupDiscussion = async () => {
  const root = document.querySelector<HTMLElement>("[data-discussion]");
  const status = document.querySelector<HTMLElement>("[data-discussion-status]");
  const list = document.querySelector<HTMLElement>("[data-discussion-list]");
  if (!root || !status || !list) return;

  const gistId = root.dataset.gistId;
  const gistUrl = root.dataset.gistUrl || "#";

  if (!gistId) {
    return;
  }

  status.textContent = "Loading comments from GitHub…";

  try {
    const response = await fetch(`https://api.github.com/gists/${gistId}/comments`, {
      headers: {
        Accept: "application/vnd.github.full+json"
      }
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const comments = (await response.json()) as Array<{
      body_html: string;
      body: string;
      created_at: string;
      user: { avatar_url: string; html_url: string; login: string };
    }>;

    if (!comments.length) {
      status.innerHTML = `No comments yet. Post on <a href="${gistUrl}" target="_blank" rel="noreferrer">GitHub</a> and new replies will appear here.`;
      return;
    }

    list.hidden = false;
    status.hidden = true;
    comments.forEach((comment) => list.append(renderComment(comment)));
  } catch (_error) {
    status.innerHTML = `Comments could not be loaded here. Continue on <a href="${gistUrl}" target="_blank" rel="noreferrer">GitHub</a>.`;
  }
};

const init = () => {
  const items = getTocItems();
  const desktop = document.querySelector<HTMLElement>("[data-toc-desktop]");
  const mobile = document.querySelector<HTMLElement>("[data-toc-mobile]");

  if (desktop && mobile) {
    renderToc(desktop, items);
    renderToc(mobile, items);
    setupAnchors();
    setupScrollSpy();
    setupDrawer();
  }

  void setupDiscussion();
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
