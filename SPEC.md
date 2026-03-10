      1 +# OPCS
      2 +
      3 +## Project Summary
      4 +
      5 +OPCS is a LessWrong-inspired longform article site for a single essay, "Optimizing Purdue CS". The imp
         lementation being replaced was a static Next.js site that borrowed layout and typography ideas from Fo
         rumMagnum while pushing the visual direction slightly softer, more academic, and more editorial.
      6 +
      7 +The core feeling is:
      8 +
      9 +- refined academic essay page
     10 +- cream-paper background instead of pure white
     11 +- restrained, high-contrast typography
     12 +- editorial hero image with layered wash gradients
     13 +- precise spacing and rhythm rather than app-like cards everywhere
     14 +- desktop reading layout with a persistent left rail table of contents
     15 +- mobile interactions that feel translucent, quiet, and integrated with the page
     16 +
     17 +This document is intended as a rebuild spec from scratch.
     18 +
     19 +## Visual Direction
     20 +
     21 +### Overall Mood
     22 +
     23 +The page should feel like a carefully typeset online essay rather than a startup landing page or a gen
         eric blog.
     24 +
     25 +- Background color is warm off-white / paper cream.
     26 +- Text color is deep brown-charcoal rather than flat black.
     27 +- Shadows are soft and atmospheric, not sharp and commercial.
     28 +- Borders are faint and warm.
     29 +- Motion is subtle: soft fades, slight lift, gentle drawer transitions.
     30 +
     31 +### Typography
     32 +
     33 +Use a bookish serif for the main article body and the table of contents.
     34 +
     35 +- Body font: literary serif, similar to ET Book / TeX Gyre Pagella / Palatino family.
     36 +- UI metadata can use a complementary serif or restrained secondary face, but avoid default sans-heavy
          UI.
     37 +- Title is large, elegant, and tightly set.
     38 +- Table of contents uses the same serif family as the article body, not a generic sans face.
     39 +- Small metadata text should still feel editorial rather than dashboard-like.
     40 +
     41 +### Color Palette
     42 +
     43 +Suggested palette characteristics:
     44 +
     45 +- page background: warm cream
     46 +- main text: dark brown-gray
     47 +- dim text: muted walnut / warm gray
     48 +- links: subdued but readable, with slightly darker hover state
     49 +- panels: translucent cream overlays
     50 +- accent track in ToC: gray rail with a darker reading-progress indicator
     51 +- hero wash: pale beige, foggy ivory, slight cool tint in image backdrop
     52 +
     53 +Avoid:
     54 +
     55 +- bright saturated accents
     56 +- hard black-and-white contrast everywhere
     57 +- neon or product-UI feeling colors
     58 +
     59 +## Page Layout
     60 +
     61 +### High-Level Structure
     62 +
     63 +The page is a single long article with three major zones on desktop:
     64 +
     65 +1. Left rail: persistent table of contents
     66 +2. Center column: hero plus article body
     67 +3. Optional empty right breathing space for editorial composition
     68 +
     69 +The center column is the focus. The left rail should remain visible at all times on desktop.
     70 +
     71 +### Desktop Composition
     72 +
     73 +- Fixed-feeling reading composition with a left rail ToC.
     74 +- Central article column is constrained to a readable essay width.
     75 +- Hero section sits above the article content and is visually dominant.
     76 +- Large margins and open negative space are important.
     77 +
     78 +### Mobile Composition
     79 +
     80 +- Main content collapses to a single readable column.
     81 +- Left rail ToC is replaced by an off-canvas drawer.
     82 +- Drawer is opened by a small icon button, not a text button.
     83 +- The trigger should feel like part of the page atmosphere: translucent, softly bordered, lightly blur
         red, modest corner radius.
     84 +- When the drawer opens, it should fade and slide in smoothly rather than snap.
     85 +- The trigger should fade away when the drawer is open.
     86 +
     87 +## Hero Section
     88 +
     89 +### Hero Image
     90 +
     91 +The article opens with a large hero image:
     92 +
     93 +- Purdue Bell Tower photo
     94 +- image fills the hero frame edge to edge
     95 +- image is slightly scaled up for cinematic crop
     96 +- crop favors the tower and surrounding campus architecture
     97 +- hero height is dramatic, around large-screen editorial feature height
     98 +
     99 +### Hero Overlays
    100 +
    101 +The image is covered by multiple layered gradients:
    102 +
    103 +- horizontal cream wash from left to right so text remains readable
    104 +- vertical bottom wash to fade the image into the article background
    105 +- on mobile, the wash becomes stronger so the image and text coexist cleanly
    106 +
    107 +### Header Panel
    108 +
    109 +The article title and metadata sit inside a translucent cream panel over the hero.
    110 +
    111 +Panel characteristics:
    112 +
    113 +- soft cream glass effect
    114 +- subtle blur
    115 +- no hard border
    116 +- gentle shadow
    117 +- anchored near the lower-left portion of the hero
    118 +- generous padding
    119 +
    120 +Contained metadata:
    121 +
    122 +- article title
    123 +- author line
    124 +- date
    125 +
    126 +Title treatment:
    127 +
    128 +- very large serif
    129 +- balanced line wrapping
    130 +- compact line height
    131 +
    132 +### Image Credit Note
    133 +
    134 +There are two credit placements:
    135 +
    136 +- Desktop: a small overlay note in the top-right of the hero
    137 +- Mobile: a separate block below the hero
    138 +
    139 +Requirements:
    140 +
    141 +- right-aligned text on both desktop and mobile
    142 +- no "Image Note" label/header
    143 +- small, quiet editorial caption style
    144 +- desktop version can be lightly translucent
    145 +- mobile version can be a faint cream block with a left border or similar understated note styling
    146 +
    147 +## Article Body
    148 +
    149 +### Content Presentation
    150 +
    151 +The article body is rendered as a polished essay page with:
    152 +
    153 +- longform markdown/html content
    154 +- generous line height
    155 +- readable paragraph width
    156 +- strong heading hierarchy
    157 +- typographic spacing tuned for essays, not docs
    158 +
    159 +The content area should support:
    160 +
    161 +- h2 / h3 / h4 headings
    162 +- paragraphs
    163 +- links
    164 +- lists
    165 +- code
    166 +- tables
    167 +- blockquotes
    168 +- admonitions / GitHub-style alerts
    169 +
    170 +### Content Tone
    171 +
    172 +Although the site is technically simple, the presentation should feel intellectually serious and edito
         rial.
    173 +
    174 +## Table of Contents
    175 +
    176 +### Desktop ToC
    177 +
    178 +The table of contents lives in the left rail and remains visible at all times.
    179 +
    180 +Important behaviors:
    181 +
    182 +- always visible, never hover-revealed
    183 +- sticky within the viewport
    184 +- uses the article serif font
    185 +- shows the article title at the top
    186 +- shows nested indentation for heading depth
    187 +- highlights the current section
    188 +- includes a vertical reading progress rail
    189 +- the darker progress indicator represents scroll progress through the article
    190 +
    191 +### Overflow Behavior
    192 +
    193 +If the ToC is taller than the viewport:
    194 +
    195 +- the ToC must become scrollable
    196 +- the progress rail and list must scroll together as one unit
    197 +- the black/dark progress bar must never visually detach or overflow independently
    198 +
    199 +### Mobile ToC Drawer
    200 +
    201 +On mobile the ToC becomes a left-side drawer.
    202 +
    203 +Requirements:
    204 +
    205 +- soft fade + slide transition
    206 +- translucent cream background
    207 +- blurred backdrop feel
    208 +- low-contrast shadow
    209 +- no harsh borders
    210 +- close control in top-right of drawer
    211 +- trigger is a hamburger or comparable icon, not the word "Contents"
    212 +- trigger should not be pill-shaped; use modest rounded corners
    213 +
    214 +## Interactive Features
    215 +
    216 +### Reading Progress
    217 +
    218 +The ToC includes a vertical rail:
    219 +
    220 +- pale base rail
    221 +- darker moving indicator
    222 +- indicator scales to visible reading window and overall progress
    223 +
    224 +### Section Highlighting
    225 +
    226 +As the reader scrolls:
    227 +
    228 +- current section in the ToC updates
    229 +- active entry changes color
    230 +- active entry may append a small dot marker
    231 +
    232 +### Smooth Anchor Navigation
    233 +
    234 +Clicking a ToC item:
    235 +
    236 +- scrolls smoothly to the target heading
    237 +- positions the heading comfortably in view, not hard against the top edge
    238 +
    239 +### Mobile Drawer Interaction
    240 +
    241 +- tapping the icon opens the drawer
    242 +- page body behind can be dimmed softly
    243 +- overlay/scrim should be subtle and slightly blurred
    244 +- tapping outside closes the drawer
    245 +- drawer and trigger transitions should feel quiet and refined
    246 +
    247 +## Comments / Discussion
    248 +
    249 +The page includes a discussion section at the end of the article backed by GitHub Gist.
    250 +
    251 +Behavior:
    252 +
    253 +- discussion is rendered in-page for reading
    254 +- writing still happens on GitHub
    255 +- there is a clear "Comment on GitHub" action
    256 +- public gist comments are fetched and displayed inline
    257 +- each comment shows avatar, username, date, and rendered body
    258 +- empty state explains that new replies will appear after posting on GitHub
    259 +- error state falls back to opening the GitHub discussion directly
    260 +
    261 +Visual treatment:
    262 +
    263 +- discussion section separated by a top border
    264 +- cards are lightly tinted cream panels
    265 +- shadows are very soft
    266 +- typography remains consistent with the rest of the article
    267 +
    268 +## Admonitions / Markdown Alerts
    269 +
    270 +The article supports GitHub-style alerts such as:
    271 +
    272 +- note
    273 +- tip
    274 +- important
    275 +- warning
    279 +
    280 +## Responsive Principles
    281 +
    282 +### Desktop
    283 +
    284 +- wide hero
    285 +- visible left rail ToC
    286 +- spacious composition
    287 +- generous breathing room
    288 +
    291 +- preserve atmosphere, do not collapse into default app chrome
    292 +- hero remains visually rich
    293 +- title panel remains readable over image wash
    294 +- image credit remains visible and right-aligned
    295 +- ToC uses icon trigger and soft drawer
    296 +- article typography remains bookish and not overly cramped
    297 +
    298 +## Implementation Notes From the Previous Version
    299 +
    300 +The previous implementation used:
    301 +
    302 +- Next.js static export
    303 +- React
    304 +- copied/adapted LessWrong / ForumMagnum components
    305 +- JSS-driven styling
    306 +- markdown content rendered into a styled article shell
    307 +- custom in-page Gist discussion section
    308 +
    309 +For a rebuild from scratch, the exact framework is less important than preserving the layout and tone
         described above.
    310 +
    311 +## Rebuild Checklist
    312 +
    313 +- Single-article essay layout
    314 +- Warm cream editorial palette
    315 +- Large hero image with layered washes
    316 +- Translucent title panel over hero
    317 +- Right-aligned image credits on desktop and mobile
    318 +- Persistent desktop left-rail ToC
    319 +- Serif body font and serif ToC font
    320 +- Scroll-aware highlighted ToC entries
    321 +- Shared-scroll ToC rail and list overflow behavior
    322 +- Soft mobile hamburger-triggered ToC drawer
    323 +- Longform article typography
    324 +- Admonition styling
    325 +- Inline GitHub Gist discussion reader with external write action
    326 +- Smooth, restrained motion throughout
