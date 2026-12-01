# Design test 02 — Course experience section

A new section for the 120-hour Premier course product page, designed to answer the question: **what does studying with The TEFL Org actually look like?**

Three layout concepts are included, each a complete page with the section shown in course-page context. Every concept contains the four required parts:

1. A course-player preview.
2. A real example lesson.
3. An explanation of the learning experience.
4. A booking CTA.

## Concepts

### Concept A — Editorial split
`concept-a/` · [desktop](concept-a/desktop.png) · [mobile](concept-a/mobile.png)

A calm, content-led split: the course player on the left, a real lesson card on the right, then the four-step learning loop. Warm paper background, green accents and generous type.

**Best for:** the default product page. It balances "show" and "tell", reads well at long scroll depth and is the lowest-risk option to build in the existing page.

### Concept B — Week in the life
`concept-b/` · [desktop](concept-b/desktop.png) · [mobile](concept-b/mobile.png)

A narrative, full-bleed navy section that frames the course as a realistic week: Monday watch, Wednesday practise, Friday submit, next Monday feedback. Includes a lesson card and a marked-assignment feedback example.

**Best for:** reducing time-commitment anxiety. It makes the workload concrete and human, and would work well as a paid-social or email landing section.

### Concept C — Platform preview
`concept-c/` · [desktop](concept-c/desktop.png) · [mobile](concept-c/mobile.png)

A high-fidelity preview of the learning platform itself: module sidebar, video player, lesson content, assignment panel and tutor. Below it, three proof points explain the experience.

**Best for:** maximum product understanding and trust. It is the most persuasive concept, but also the most work to keep authentic if the real platform UI changes.

## Recommendation

Use **Concept A** on the course page. It delivers the product-understanding job with the least cognitive load and the lowest build/maintenance risk. Borrow the marked-assignment feedback card from **Concept B** and the "in this lesson" checklist from **Concept C** as supporting components inside A.

## Implementation notes

- Reuses the live site's Runda typeface and the teal / navy / gold palette.
- Shared page frame and course header in `frame.js`; shared section/player styles in `shared.css`.
- Every concept is responsive at 1440px and 390px; no horizontal overflow at either width.
- Buttons and player controls are presentational in this prototype; no analytics or booking wiring.
