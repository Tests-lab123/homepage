# Checkout replica (design preview)

Static, editable copy of the Netlify checkout prototype, for design review and CRO tests.

- **Source:** https://checkoutcro--dazzling-liskov-aa7548.netlify.app/checkout/
- **Captured:** 2026-12-09T21:20:31.776Z (UTC), desktop render after hydration, demo cart = 120-hour Premier Online TEFL course with code DEC60 (GBP 379.00 less 60% = GBP 151.60).
- **Live path when merged to main:** https://tests-lab123.github.io/homepage/courses/checkout/

## What is the same
HTML structure, class names and the original compiled CSS (assets/css/*, unchanged), fonts (Typekit), images, copy, all four breakpoints.

## What is different (on purpose)
- No analytics, CRM, affiliate, Stripe or Netlify scripts, so previews never create tracking events or customers.
- Forms are inert: **Continue** only shows the empty-field validation messages. Nothing is submitted and the payment step never unlocks.
- Reviews are a frozen snapshot (relative times such as "7 hours ago" do not update).
- Root-relative links (basket, terms, privacy, contact) point to the same path on https://www.tefl.org.
- <meta name="robots" content="noindex, nofollow"> is set so the preview is not indexed.
- assets/js/checkout.js re-creates four interactions of the prototype: mobile "View summary", reviews dots/swipe, empty-form validation, and the Log in / new customer swap.

## Refreshing from the prototype
The Netlify build changes often. Re-run the capture and build scripts in the OpenClaw workspace (_checkout_clone_capture.js, _checkout_clone_states.js, _build_checkout_clone.py) or ask OpenClaw to refresh it.

## CRO variant (branch `design-checkout-cro`)
This branch applies the checkout recommendations from the survey analysis (9 Dec 2026):
- Accreditation/trust bar under the page title (DEAC, BAC, Ofqual, SQA, CPD; 205,000+ graduates).
- "Your course includes" checklist in the order summary (tutor, certificate/hard copy, Jobs Centre, instant access).
- "Pay in 3" line with Clearpay/Klarna logos in the order summary.
- Payment step shows accepted methods, instalment copy, instant access and the 14-day cooling-off reassurance.
- GBP conversion note under the country field.
- Mobile mini-summary gains a one-line inclusions note.

The original clone is at commit e89cc8b / branch `design-checkout-clone`; the CRO variant is additive CSS (`assets/css/cro.css`) plus copy and small structural additions, so the original base CSS remains untouched.
