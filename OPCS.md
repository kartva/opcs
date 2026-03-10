# OPCS

## Project Summary

OPCS is a LessWrong-inspired longform article site for a single essay, "Optimizing Purdue CS". The implementation being replaced was a static Next.js site that borrowed layout and typography ideas from ForumMagnum while pushing the visual direction slightly softer, more academic, and more editorial.

The core feeling is:

- refined academic essay page
- cream-paper background instead of pure white
- restrained, high-contrast typography
- editorial hero image with layered wash gradients
- precise spacing and rhythm rather than app-like cards everywhere
- desktop reading layout with a persistent left rail table of contents
- mobile interactions that feel translucent, quiet, and integrated with the page

This document is intended as a rebuild spec from scratch.

## Visual Direction

### Overall Mood

The page should feel like a carefully typeset online essay rather than a startup landing page or a generic blog.

- Background color is warm off-white / paper cream.
- Text color is deep brown-charcoal rather than flat black.
- Shadows are soft and atmospheric, not sharp and commercial.
- Borders are faint and warm.
- Motion is subtle: soft fades, slight lift, gentle drawer transitions.

### Typography

Use a bookish serif for the main article body and the table of contents.

- Body font: literary serif, similar to ET Book / TeX Gyre Pagella / Palatino family.
- UI metadata can use a complementary serif or restrained secondary face, but avoid default sans-heavy UI.
- Title is large, elegant, and tightly set.
- Table of contents uses the same serif family as the article body, not a generic sans face.
- Small metadata text should still feel editorial rather than dashboard-like.

### Color Palette

Suggested palette characteristics:

- page background: warm cream
- main text: dark brown-gray
- dim text: muted walnut / warm gray
- links: subdued but readable, with slightly darker hover state
- panels: translucent cream overlays
- accent track in ToC: gray rail with a darker reading-progress indicator
- hero wash: pale beige, foggy ivory, slight cool tint in image backdrop

Avoid:

- bright saturated accents
- hard black-and-white contrast everywhere
- neon or product-UI feeling colors

## Page Layout

### High-Level Structure

The page is a single long article with three major zones on desktop:

1. Left rail: persistent table of contents
2. Center column: hero plus article body
3. Optional empty right breathing space for editorial composition

The center column is the focus. The left rail should remain visible at all times on desktop.

### Desktop Composition

- Fixed-feeling reading composition with a left rail ToC.
- Central article column is constrained to a readable essay width.
- Hero section sits above the article content and is visually dominant.
- Large margins and open negative space are important.

### Mobile Composition

- Main content collapses to a single readable column.
- Left rail ToC is replaced by an off-canvas drawer.
- Drawer is opened by a small icon button, not a text button.
- The trigger should feel like part of the page atmosphere: translucent, softly bordered, lightly blurred, modest corner radius.
- When the drawer opens, it should fade and slide in smoothly rather than snap.
- The trigger should fade away when the drawer is open.

## Hero Section

### Hero Image

The article opens with a large hero image:

- Purdue Bell Tower photo
- image fills the hero frame edge to edge
- image is slightly scaled up for cinematic crop
- crop favors the tower and surrounding campus architecture
- hero height is dramatic, around large-screen editorial feature height

### Hero Overlays

The image is covered by multiple layered gradients:

- horizontal cream wash from left to right so text remains readable
- vertical bottom wash to fade the image into the article background
- on mobile, the wash becomes stronger so the image and text coexist cleanly

### Header Panel

The article title and metadata sit inside a translucent cream panel over the hero.

Panel characteristics:

- soft cream glass effect
- subtle blur
- no hard border
- gentle shadow
- anchored near the lower-left portion of the hero
- generous padding

Contained metadata:

- article title
- author line
- date

Title treatment:

- very large serif
- balanced line wrapping
- compact line height

### Image Credit Note

There are two credit placements:

- Desktop: a small overlay note in the top-right of the hero
- Mobile: a separate block below the hero

Requirements:

- right-aligned text on both desktop and mobile
- no "Image Note" label/header
- small, quiet editorial caption style
- desktop version can be lightly translucent
- mobile version can be a faint cream block with a left border or similar understated note styling

## Article Body

### Content Presentation

The article body is rendered as a polished essay page with:

- longform markdown/html content
- generous line height
- readable paragraph width
- strong heading hierarchy
- typographic spacing tuned for essays, not docs

The content area should support:

- h2 / h3 / h4 headings
- paragraphs
- links
- lists
- code
- tables
- blockquotes
- admonitions / GitHub-style alerts

### Content Tone

Although the site is technically simple, the presentation should feel intellectually serious and editorial.

## Table of Contents

### Desktop ToC

The table of contents lives in the left rail and remains visible at all times.

Important behaviors:

- always visible, never hover-revealed
- sticky within the viewport
- uses the article serif font
- shows the article title at the top
- shows nested indentation for heading depth
- highlights the current section
- includes a vertical reading progress rail
- the darker progress indicator represents scroll progress through the article

### Overflow Behavior

If the ToC is taller than the viewport:

- the ToC must become scrollable
- the progress rail and list must scroll together as one unit
- the black/dark progress bar must never visually detach or overflow independently

### Mobile ToC Drawer

On mobile the ToC becomes a left-side drawer.

Requirements:

- soft fade + slide transition
- translucent cream background
- blurred backdrop feel
- low-contrast shadow
- no harsh borders
- close control in top-right of drawer
- trigger is a hamburger or comparable icon, not the word "Contents"
- trigger should not be pill-shaped; use modest rounded corners

## Interactive Features

### Reading Progress

The ToC includes a vertical rail:

- pale base rail
- darker moving indicator
- indicator scales to visible reading window and overall progress

### Section Highlighting

As the reader scrolls:

- current section in the ToC updates
- active entry changes color
- active entry may append a small dot marker

### Smooth Anchor Navigation

Clicking a ToC item:

- scrolls smoothly to the target heading
- positions the heading comfortably in view, not hard against the top edge

### Mobile Drawer Interaction

- tapping the icon opens the drawer
- page body behind can be dimmed softly
- overlay/scrim should be subtle and slightly blurred
- tapping outside closes the drawer
- drawer and trigger transitions should feel quiet and refined

## Comments / Discussion

The page includes a discussion section at the end of the article backed by GitHub Gist.

Behavior:

- discussion is rendered in-page for reading
- writing still happens on GitHub
- there is a clear "Comment on GitHub" action
- public gist comments are fetched and displayed inline
- each comment shows avatar, username, date, and rendered body
- empty state explains that new replies will appear after posting on GitHub
- error state falls back to opening the GitHub discussion directly

Visual treatment:

- discussion section separated by a top border
- cards are lightly tinted cream panels
- shadows are very soft
- typography remains consistent with the rest of the article

## Admonitions / Markdown Alerts

The article supports GitHub-style alerts such as:

- note
- tip
- important
- warning
- caution

These should appear as polished inline editorial callouts rather than raw GitHub boxes.

## Responsive Principles

### Desktop

- wide hero
- visible left rail ToC
- spacious composition
- generous breathing room

### Mobile

- preserve atmosphere, do not collapse into default app chrome
- hero remains visually rich
- title panel remains readable over image wash
- image credit remains visible and right-aligned
- ToC uses icon trigger and soft drawer
- article typography remains bookish and not overly cramped

## Implementation Notes From the Previous Version

The previous implementation used:

- Next.js static export
- React
- copied/adapted LessWrong / ForumMagnum components
- JSS-driven styling
- markdown content rendered into a styled article shell
- custom in-page Gist discussion section

For a rebuild from scratch, the exact framework is less important than preserving the layout and tone described above.

## Rebuild Checklist

- Single-article essay layout
- Warm cream editorial palette
- Large hero image with layered washes
- Translucent title panel over hero
- Right-aligned image credits on desktop and mobile
- Persistent desktop left-rail ToC
- Serif body font and serif ToC font
- Scroll-aware highlighted ToC entries
- Shared-scroll ToC rail and list overflow behavior
- Soft mobile hamburger-triggered ToC drawer
- Longform article typography
- Admonition styling
- Inline GitHub Gist discussion reader with external write action
- Smooth, restrained motion throughout
