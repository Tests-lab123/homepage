# Courses page clone (staging) — design preview

Static, editable copy of the staging TEFL courses page, for design review.

- **Source:** https://staging--dazzling-liskov-aa7548.netlify.app/courses/
- **Captured:** 16/12/2026 (rendered at 1440px desktop and 390px mobile)
- **Live path when merged to main:** https://tests-lab123.github.io/homepage/courses/staging/

## What is the same
HTML structure, class names and the original compiled CSS (7 files), fonts (Typekit woff2 saved locally), images, copy and all breakpoints. Desktop and mobile screenshots match the source page — the only pixel differences are the live countdown digits.

## What is different (on purpose)
- All analytics, CRM, affiliate and Nuxt scripts are removed; `clone.js` re-creates the key interactions: FAQ accordion, mobile menu with submenus, the Advanced Courses and testimonial carousels, the "What's included?" course-features popups (13 captured states), the region/currency modal and the countdown timer.
- Carousel dots are rebuilt client-side per viewport, matching the original's responsive counts.
- Root-relative links point to the same path on https://www.tefl.org.
- `<meta name="robots" content="noindex, nofollow">` so the preview is not indexed.

## Refreshing
Ask OpenClaw to refresh it. Scripts in the OpenClaw workspace: `_build_courses_staging_clone.py`, `_courses_staging_capture.js`, `_courses_staging_fetch_assets.py`, `_courses_staging_modals.js`, `_courses_staging_clone.js`, `_courses_staging_clone.css`.
