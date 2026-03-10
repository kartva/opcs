# OPCS — Project Progress Summary

**Project:** Static article site at https://cart.moe/opcs ("Optimizing Purdue CS")  
**Stack:** Next.js 16 with static export (`output: "export"`, `basePath: "/opcs"`), NixOS dev shell  
**Build:** `nix-shell --run "npx next build"` → outputs to `out/`  
**Goal:** Replicate LessWrong's article layout as closely as possible by copying real LW code, not rewriting it.

---

## Architecture Overview

The site renders a single long-form article from `content.md` using React. The goal is to use LessWrong's (ForumMagnum's) actual component and styling code, adapted minimally for a standalone Next.js static site.

### Approach: Copy LW Code + Thin Shim Layer

Rather than manually translating LW's JSS styles into CSS (which was the original approach and became unmaintainable), the strategy shifted to:

1. **Copy LW component files verbatim** from ForumMagnum (cloned at `/tmp/ForumMagnum`)
2. **Create thin shim modules** that replicate the APIs LW components expect (Vulcan, analytics, routing, etc.)
3. **Fix import paths** in copied files to point to the shims
4. **Strip unnecessary features** (GraphQL, user auth, voting, comments, recommendations, etc.)

---

## Current File Inventory

### App Layer (Next.js)
| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Reads `content.md`, passes to `<Article>` |
| `src/app/layout.tsx` | Root layout with `<LWStyles>` global injector |
| `src/app/globals.css` | Minimal global CSS (alerts/admonitions, page layout, gist comments) |
| `next.config.ts` | Static export config with `/opcs` basePath |
| `shell.nix` | NixOS dev shell (nodejs_22, jujutsu) |

### Active Components (currently wired into the app)
| File | Purpose |
|------|---------|
| `src/components/Article.tsx` | Main article renderer — uses react-markdown with remark-gfm, rehype-raw, rehype-slug, custom rehype-alerts. Builds ToC from headings after render. |
| `src/components/TableOfContents.tsx` | Custom ToC with progress bar, section highlighting, scroll tracking. Code copied function-by-function from LW's FixedPositionToC/useScrollHighlight/usePostReadProgress. |
| `src/components/LWStyles.tsx` | Injects LW styles as global CSS via MUI `<GlobalStyles>`. Manually translates style objects from LW source files into CSS selectors. **This is the "manual translation" approach being replaced.** |
| `src/components/GistComments.tsx` | Simple link to GitHub Gist for comments. |

### Shim Layer (thin API compatibility modules)
These let copied LW files compile without the full Vulcan/ForumMagnum stack:

| File | Shims |
|------|-------|
| `src/lib/vulcan-lib.ts` | `registerComponent` (passthrough or wraps with `withStyles`), `withErrorBoundary` (passthrough) |
| `src/lib/useStyles.tsx` | `defineStyles`, `useStyles`, `getClassName`, `withStyles` — uses JSS (same library as LW). Deterministic class names: `{componentName}-{key}`. |
| `src/lib/executionEnvironment.ts` | `isServer`, `isClient`, `bundleIsServer` |
| `src/lib/instanceSettings.ts` | Re-exports from `lwConstants.ts` |
| `src/lib/lwConstants.ts` | Hardcoded: `isLW=true`, `isFriendlyUI=false`, `isBookUI=false`, `isEAForum=false`, `isLWorAF=true`, `isAF=false` |
| `src/lib/betas.ts` | `fullHeightToCEnabled=true`, `commentsTableOfContentsEnabled=false`, etc. |
| `src/lib/analyticsEvents.ts` | `useTracking` and `AnalyticsContext` stubs (no-ops) |
| `src/lib/routeUtil.ts` | `useLocation`, `useNavigate`, `useSubscribedLocation` stubs |
| `src/lib/scrollUtils.ts` | `ScrollHighlightLandmark` type, `getCurrentSectionMark`, `getLandmarkY`, `scrollFocusOnElement` |
| `src/lib/tableOfContents.ts` | `ToCSection`, `ToCData`, `ToCSectionWithOffsetAndScale` type definitions |
| `src/lib/constants.ts` | Layout constants from LW's `PostsPage/constants.ts` |

### Theme Infrastructure (copied from LW with minimal edits)
| File | Purpose |
|------|---------|
| `src/lib/theme.ts` | Constructs `lwTheme: ThemeType` — breakpoints, palette, typography |
| `src/lib/themeType.d.ts` | Global type declarations for `ThemeType`, `ThemePalette`, etc. |
| `src/lib/defaultPalette.ts` | LW's color palette (light mode) |
| `src/lib/createThemeDefaults.ts` | `baseTheme` — typography, spacing, zIndexes, shadows |
| `src/lib/stylePiping.ts` | `postBodyStyles`, `commentBodyStyles`, `pBodyStyle` — the core article typography |
| `src/lib/colorUtil.ts` | Color manipulation utilities |
| `src/lib/zIndexes.ts` | z-index constants |
| `src/lib/vendor/transitions.ts` | MUI transition utilities |

### Utility Hooks (copied from LW)
| File | Purpose |
|------|---------|
| `src/lib/hooks/useScrollHighlight.ts` | Tracks which ToC section is currently in view |
| `src/lib/hooks/usePostReadProgress.ts` | Reading progress bar logic |
| `src/lib/hooks/useContainerReadProgress.ts` | Container-scoped read progress |
| `src/lib/utils/domUtil.ts` | `getOffsetChainTop` — offset chain traversal |
| `src/lib/utils/mathUtils.ts` | `getClamper` utility |
| `src/lib/rehype-alerts.ts` | Custom rehype plugin for GitHub-style alerts/admonitions |

### Copied LW Component Files (raw, import paths NOT yet fixed)
These were copied directly from ForumMagnum. They still have LW import paths and will not compile yet:

**Table of Contents:**
- `src/components/posts/TableOfContents/FixedPositionToC.tsx`
- `src/components/posts/TableOfContents/ToCColumn.tsx`
- `src/components/posts/TableOfContents/MultiToCLayout.tsx`
- `src/components/posts/TableOfContents/TableOfContentsRow.tsx`
- `src/components/posts/TableOfContents/TableOfContentsDivider.tsx`
- `src/components/posts/TableOfContents/TableOfContentsList.tsx`
- `src/components/posts/TableOfContents/AnswerTocRow.tsx`

**Post Page:**
- `src/components/posts/PostsPage/PostsPage.tsx`
- `src/components/posts/PostsPage/PostsPagePostHeader.tsx`
- `src/components/posts/PostsPage/PostsPageTitle.tsx`
- `src/components/posts/PostsPage/PostsPageDate.tsx`
- `src/components/posts/PostsPage/PostBody.tsx`
- `src/components/posts/PostsPage/constants.ts`

**Common:**
- `src/components/common/ContentStyles.tsx`
- `src/components/common/ContentStylesValues.ts`

**Hooks (duplicate copies — also exist under `src/lib/hooks/`):**
- `src/components/hooks/useScrollHighlight.ts`
- `src/components/hooks/useContainerReadProgress.ts`
- `src/components/posts/usePostReadProgress.ts`

---

## Current Build Status

**Does NOT compile.** First error:
```
./src/components/common/ContentStyles.tsx:3:27
Type error: Cannot find module '../hooks/useStyles' or its corresponding type declarations.
```

The copied LW files still have original LW import paths that need to be remapped.

---

## What Needs To Be Done Next

### Phase 1: Fix Import Paths in Copied Files
Remap all imports in the copied component files. The mapping:

| LW Import | → Our Import |
|-----------|-------------|
| `@/lib/vulcan-lib/components` or `../../../lib/vulcan-lib/components` | `@/lib/vulcan-lib` |
| `@/components/hooks/useStyles` or `@/components/hooks/defineStyles` | `@/lib/useStyles` |
| `../../../themes/forumTheme` or `@/themes/forumTheme` | `@/lib/instanceSettings` |
| `@/lib/instanceSettings` | `@/lib/instanceSettings` (already correct) |
| `@/lib/executionEnvironment` or `../../../lib/executionEnvironment` | `@/lib/executionEnvironment` |
| `../../../lib/betas` | `@/lib/betas` |
| `../../../lib/analyticsEvents` or `@/lib/analyticsEvents` | `@/lib/analyticsEvents` |
| `../../../lib/routeUtil` or `@/lib/routeUtil` | `@/lib/routeUtil` |
| `../../../lib/tableOfContents` | `@/lib/tableOfContents` |
| `@/lib/scrollUtils` | `@/lib/scrollUtils` |
| `@/lib/utils/domUtil` | `@/lib/utils/domUtil` |
| Components not copied (PostsVote, FooterTagList, etc.) | Stub or strip |

### Phase 2: Strip Unnecessary PostsPage Features
Remove from `PostsPage.tsx` and sub-components:
- GraphQL queries (`useQuery`, `useQueryWithLoadMore`)
- User auth (`useCurrentUser`, `currentUser`)
- Voting system (`useVote`, `getVotingSystemByName`)
- Comments section (CommentsListSection, CommentsTableOfContents)
- Recommendations (PostsPageRecommendationsList, PostSideRecommendations)
- Analytics tracking (AnalyticsContext, AnalyticsInViewTracker)
- Dialog/modal system (useDialog)
- Cookies (useCookiesWithConsent)
- Debate/dialogue features
- Review system
- Podcast player
- Image provider (CloudinaryImage2)
- Side items / side comments
- Share popup
- Subscription/notification buttons

### Phase 3: Wire Into App
Replace the current `Article.tsx` + `TableOfContents.tsx` + `LWStyles.tsx` with the cleaned-up LW components. The JSS-based `useStyles` system handles style injection automatically, so `LWStyles.tsx` (the manual translation layer) becomes unnecessary.

### Phase 4: Polish
- Ensure markdown rendering matches LW's `dangerouslySetInnerHTML` approach (may need to switch from react-markdown)
- Re-add GitHub Gist comments integration
- Re-add custom admonition styling
- Responsive layout testing

---

## Installed Dependencies

```json
{
  "classnames": "^2.5.1",
  "jss": "^10.10.0",
  "jss-plugin-camel-case": "^10.10.0",
  "jss-plugin-default-unit": "^10.10.0",
  "jss-plugin-global": "^10.10.0",
  "jss-plugin-nested": "^10.10.0",
  "jss-plugin-props-sort": "^10.10.0",
  "jss-plugin-vendor-prefixer": "^10.10.0",
  "@emotion/css": "^11.13.5",
  "@emotion/react": "^11.14.0",
  "@emotion/styled": "^11.14.1",
  "@mui/material": "^7.3.9",
  "@mui/system": "^7.3.9",
  "next": "^16.1.6",
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "react-markdown": "^10.1.0",
  "rehype-raw": "^7.0.0",
  "rehype-slug": "^6.0.0",
  "remark-gfm": "^4.0.1"
}
```

Note: `@mui/material` and `@emotion/*` are used by `LWStyles.tsx` for `<GlobalStyles>`. Once the JSS-based `useStyles` system fully replaces it, these may become unnecessary.

---

## Key Design Decisions

1. **LW variant:** Non-friendly, non-book UI. `isLW=true`, `isFriendlyUI=false`, `isBookUI=false`.
2. **JSS for styles:** Using the same JSS library and plugin set as LW, with deterministic class names (`{componentName}-{key}`), so we can copy style objects verbatim.
3. **No SSR for styles:** `useLayoutEffect` injects `<style>` tags client-side. Acceptable for a static site.
4. **ForumMagnum reference:** Cloned to `/tmp/ForumMagnum` for copying files.
5. **Static export only:** No server-side API routes, no database, no GraphQL.

---

## Git Status

- **Last commit:** `c8d5ce9 Add next-env.d.ts` (4 commits total)
- **Uncommitted changes:** Modified `content.md`, `package.json`, `package-lock.json`, `globals.css`, `layout.tsx`, `Article.tsx`, `TableOfContents.tsx`
- **Untracked files:** All 44 new files (shims, theme, copied components, hooks, utils)
