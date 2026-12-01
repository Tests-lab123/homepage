# Design test 01 — Footer component

A reusable footer built from the supplied visual reference. The reference is a 1468px-wide desktop crop; this implementation is responsive from 320px up.

## Files

| File | Purpose |
|---|---|
| `design-tests/components/tefl-footer.js` | `<tefl-footer>` custom element. Renders the footer markup; no framework dependency. |
| `design-tests/components/tefl-footer.css` | Scoped footer styles (`.tf-footer`). |
| `design-tests/test-1-footer/index.html` | Component demo page used for the screenshots. |
| `footer-desktop.png` | 1440px viewport, 2× DPR. |
| `footer-mobile.png` | 390px viewport, 3× DPR. |

## Usage

```html
<link rel="stylesheet" href="/design-tests/components/tefl-footer.css">
<tefl-footer asset-base="/homepage"></tefl-footer>
<script src="/design-tests/components/tefl-footer.js"></script>
```

`asset-base` sets the path prefix for the logo and accreditation SVGs. It defaults to `/homepage`.

## Design notes

- **Colour:** sampled from the reference — `#336559` field, `#F1C265` stars, white text and marks.
- **Grid:** 1200px container; 328px brand column, then 233 / 233 / 186px link columns and a fluid contact column. The column starts were measured from the reference and preserved at 1440px.
- **Type:** Runda (the live site's typeface) with a system-sans fallback. Column headings 18px/700, links 16px, legal copy 13px.
- **Brand marks:** white TEFL Org logo, Reviews.io wordmark and Certified B Corporation badge. The B Corp badge sits to the right of the review block as in the reference.
- **Accreditation strip:** AQC, DEAC, CPD, BAC and SQA marks, rendered white and set on one baseline below a 1px rule.
- **Responsive:** below 1080px the brand block becomes a two-row anchor and the contact column moves under the link columns. Below 760px the footer becomes a two-column link stack with full-width brand and contact blocks; the accreditation marks reflow to a 3-up grid.
- **Accessibility:** semantic `footer`/`nav` landmarks, labelled columns, focus-visible rings, 30px social targets, `prefers-reduced-motion` respected.

## Screenshots

Desktop: ![Desktop](footer-desktop.png)

Mobile: ![Mobile](footer-mobile.png)
