# The TEFL Org: Reviews and Accreditation pages

Two About Us sub pages, designed in Claude Design canvases and exported as standalone, working HTML. Each page is one responsive build: the same `index.html` is the desktop and the mobile page (breakpoint 700px). All interactions work.

## What's in the box

```
tefl-pages/
  preview.html                 desktop (1440) and mobile (393) side by side, both pages
  reference/                   full-length screenshots: the design to match
    reviews-desktop-1440.png   reviews-mobile-393.png
    accreditation-desktop-1440.png   accreditation-mobile-393.png
  reviews/
    index.html                 the page: component templates + logic
    css/bundle.css             TEFL Org Design System V2 components (shapes, tags)
    css/blocks.css             shared block styles (b- classes): type, buttons, sections
    css/reviews.css            this page's blocks (r- classes)
    css/ds/tefl/fonts/         Omnes 400/700/900, Runda 400/700 (woff2)
    js/dc-lite.js              tiny runtime that renders the components (no dependencies)
    assets/                    icons, logos, illustrations
  accreditation/               same layout; page styles in css/accreditation.css (a- classes)
```

## Run it

Serve the folder with any static server, then open `preview.html` or a page's `index.html`:

```
npx serve tefl-pages        # or: python3 -m http.server --directory tefl-pages
```

Opening the files straight from disk mostly works, but some browsers block the web fonts over `file://`.

## How the pages are built

Each page is a stack of components. In `index.html`, every component is a `<template data-dc="Name">` (markup) plus a `DC.define("Name", ...)` script (state and handlers). `Main` stacks them in order. `js/dc-lite.js` renders the templates:

- `{{path}}` fills text and attributes from the component's `renderVals()`
- `<sc-for list="{{items}}" as="item">` repeats markup, `<sc-if value="{{x}}">` shows it conditionally
- `onClick="{{fn}}"` binds handlers; `this.setState()` re-renders and patches the DOM in place

To rebuild in a framework, port each template + class as one component: the markup maps almost line for line to JSX, Vue or Svelte, and `renderVals()` is the render function's data. Keep the CSS files as they are, or convert them; class names are stable.

### Reviews page (top to bottom)

| Component | What it is | Interactive |
|---|---|---|
| Nav | main navigation | no |
| RvHeader | header without image, pale blue, decorative shapes | no |
| UspBar | 4 USPs with icons, Reviews.io footnote | no |
| GradStoriesGallery | "Life-changing TEFL training": testimonial left, drifting 3-column photo gallery right | yes: arrows and dots switch between 8 stories; gallery drifts (CSS), pauses on hover, still with reduced motion |
| PlatformRatings | 5 platform scores in one dark green panel + "Recent reviews" carousel | yes: arrows page the carousel (desktop); swipe on mobile |
| RvVideos | video testimonials on blue | no (play buttons link to `#`) |
| RvAccreditation | logo grid left, copy and button right | no |
| TopCourses | course tabs (120-hour / Level 5), 3 review cards each, yellow quiz banner | yes: tabs switch courses; Read more / Read less on long reviews |
| Awards | "Highly rated, inside and out": copy left, 4 award cards right | hover reveals "See more" bar (always shown on touch) |
| RvCta | CTA band | no |
| Footer | footer; link groups shown collapsed on mobile (open/close not wired up in the design) | no |

### Accreditation page (top to bottom)

| Component | What it is | Interactive |
|---|---|---|
| Nav | main navigation | no |
| AcHeader | header with jump links (#compare, #accreditation) | anchor links |
| AcLogos | accreditation logo strip | no |
| AcWhy | "Not all TEFL qualifications are created equal" + 3 benefit cards | no |
| AcCompareB | provider comparison on dark green | no |
| AcStatement | "We don't just meet standards. We raise them." | no |
| AcBodies | the 5 accrediting bodies | yes: each body expands and collapses (accordion, aria-expanded) |
| AcBeyond | "High standards beyond education" award cards | hover reveals "See more" bar |
| AcFaq | FAQ (native details/summary) | yes: "See more questions" shows the rest |
| AcCta | CTA band | no |
| Footer | footer | no |

## Design rules to keep

- Desktop content max 1448px; side padding `clamp(24px, 8vw, 236px)`; mobile breakpoint 700px.
- Type: Omnes (headings 700/900), Runda (body 400, reviewer names 700).
- Colours: dark green #1C6758, green #2EA18B, navy #395674, blue #2B9CB6, yellow #FBC14A, light yellow #FEE377, pale green #D5ECE7, mist #F4FAF9, pale blue #E9F5F7, cream #FEF8EC, grey #50565B.
- Buttons never have black text; yellow buttons use dark green text; no white buttons (carousel arrows excepted). White text on green, blue and coral grounds.
- Mobile carousels: first card at the left margin, the row runs to the right screen edge, last card stops at the right margin, cards snap.

## Still placeholder (swap before launch)

- **Logos** (in `assets/`, grey placeholder SVGs with the name on them): B Corp, Great Place to Work, BAC, AQC, DEAC, Qualifications Scotland. Use the official files the live site already uses.
- **Photos:** grey "Grad photo", "Video thumbnail", "Team photo" and "Photo" boxes.
- **Copy in brackets:** `[Country]` pins in the gallery, `[Name]`/`[Course]` on videos, the Recent reviews feed (meant to be the live Reviews.io widget), `[MONTH YEAR]` on the comparison note.
- **Links set to `#`:** Employee ownership, video play buttons, several buttons.
