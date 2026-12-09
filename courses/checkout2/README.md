# Checkout2 — basket variant

A second checkout direction, built from Lucas's reference screenshot (9 Dec 2026).

- **Live path:** https://tests-lab123.github.io/homepage/courses/checkout2/
- **Reference:** the supplied basket image — white header, "Your basket" heading, product card left/order summary right, discount code bar, add-ons, yellow "Checkout securely" CTA.
- **Prices:** demo USD basket — 120-hour Premier at $219.60 (from $549.00, 60% off), code DEC60, 3 × $73.20.

## What is live
- Static HTML/CSS page under courses/checkout2/.
- Shared checkout assets (logo, payment marks, Typekit base CSS) are linked from ../checkout/assets/.
- Product image: ../../_nuxt/images/120-hour-premier-min-9d4776.webp.
- Add-on buttons and "Have another code?" are presentation-only; "Checkout securely" links to the existing checkout page.
- noindex set; no analytics or form submission scripts.
