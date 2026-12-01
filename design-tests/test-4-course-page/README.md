# Design test 04 — Course product page redesign

An independent redesign of the existing 120-hour Premier course page, built on a new branch from `main`. Nothing is merged or deployed.

- **Desktop full page:** `desktop.png` (1440px, 2× DPR)
- **Mobile full page:** `mobile.png` (390px, 3× DPR)
- **Desktop above the fold:** `desktop-fold.png` (1440 × 900)
- **Mobile above the fold:** `mobile-fold.png` (390 × 844)

## What was wrong with the existing page

Reviewed from the current GitHub Pages mirror of `/courses/online/120-hour-premier-online-tefl-course/`:

1. **The hero sells the promotion before the product.** The Black Friday banner, free-course pop-up, price and review box compete for attention; the first screen says "60% off" more loudly than "what you will learn".
2. **Key decision information is fragmented.** "How it works", "Module breakdown", "Who is this course for", "Our Tutors" and "Our Certificates" are tabs. Buyers have to hunt, and only one answer is visible at a time.
3. **There is no sample of the product.** The module list names topics, but nothing shows a lesson, the platform, an assignment or the feedback a learner receives.
4. **Effort is unclear.** "120 hours" and "self-paced" are not translated into weeks, hours per week, assignment load or what happens if life gets in the way.
5. **The price is hard to trust.** A large discount, two "free" courses and a separate sale block create "what's the catch?" rather than confidence. Inclusions are spread across the page.
6. **Proof is disconnected from claims.** Accreditation logos and reviews appear, but not next to the claims they support. Reviews are generic and not matched to buyer segments.

## The redesign's organising idea

**Answer the buyer's questions in the order they actually ask them:**

> What is this? → Is it for me? → What will I actually do? → Will it get me where I want? → What does it cost, and what is included?

Every section is a direct answer to one of those questions. The page keeps the existing content, claims and course facts; it changes the order, the emphasis and the amount of evidence shown at each step.

## Major design decisions

### 1. A decision-first hero, not a promotion-first hero
The H1, one-sentence outcome, rating, four facts (online, self-paced, 6 months, tutor) and the price now sit together. The offer is still present but reduced to a slim strip and a tag on the purchase card. The course tour sits directly under the hero copy so the first scroll reveals the product.

**Why:** buyers need to know what they are buying before a discount means anything.

### 2. A persistent, transparent purchase card
The right-hand card carries the price, saving, what's included, the two free courses, the payment option and the CTA. It stays in view while the hero is on screen and repeats at the bottom of the page.

**Why:** removes the need to scroll back to the price and answers "what do I actually get?" at the point of decision.

### 3. A self-qualification block: "Is this course right for you?"
Two honest cards: who the 120-hour course is for, and who should choose the 250-hour Level 5 instead, with a comparison link.

**Why:** the biggest pre-purchase question is not "is this good?" but "is this the right one for me?" A clear "not for you if…" builds more trust than another benefit.

### 4. "See the course before you commit"
A real lesson preview, an example lesson with objectives and activities, and the four-step learning loop (watch → practise → submit → feedback). This is the section the existing page was missing entirely.

**Why:** the product is the experience. Showing a lesson reduces uncertainty more than any copy claim, and gives paid traffic a reason to stay.

### 5. Effort made concrete
The "How it works" section gives four steps and a time estimate for each; the course facts state 4–6 hours a week and 10–12 weeks on average.

**Why:** "self-paced" can read as "unlimited work". A realistic weekly rhythm lowers the perceived risk of starting.

### 6. The syllabus is visible, not hidden in a tab
All five modules are now accordions, each with its unit list, hours and the assignment the learner will submit.

**Why:** accordions keep the page scannable while preserving the full syllabus for the people who want it. Assignment examples turn a topic list into evidence of learning.

### 7. Tutor support shown as a person and a service level
A real tutor photograph and a named tutor promise, with 48-hour marking and one point of contact.

**Why:** "dedicated tutor support" is an abstraction; a face, a name and a response time are not.

### 8. The small print, up front
A two-column block separates "included in your fee" from "good to know" (time, start, devices, payment). This is deliberately plain and unglamorous.

**Why:** most purchase anxiety is about hidden extras, expiry and commitment. Answering those before checkout prevents drop-off and refunds.

### 9. Certificate and accreditation next to the outcome
The certificate sample, what appears on it and the accreditation marks sit together, immediately after the support section.

**Why:** the certificate is the product's tangible output. Accreditation is evidence for the certificate, not a decorative footer badge.

### 10. Reviews and FAQs sized for scanning
Three specific reviews replace the long carousel; the FAQ keeps the six questions that affect the decision and removes the ones that belong in support.

**Why:** proof should be read, not skipped. Specific quotes are more credible than a wall of five-star ratings.

## What was preserved

- Course title, 120-hour structure, five modules and all unit topics.
- Price, 60% discount, two free courses and Clearpay/Klarna options.
- Tutor support, 48-hour marking, certificate details, accreditation claims and 205,000+ graduate figure.
- Existing review quotes (lightly trimmed for length, not reworded in substance).
- Existing FAQ answers (condensed, meaning preserved).
- The site's Runda typeface, teal/navy/gold palette and pill-button language.

## What I would test next

1. Five-second test on the new hero: can a buyer say what the course is, who it is for and what it costs?
2. A/B test the "Is this course right for you?" block against the current benefits section.
3. Measure scroll depth to the module accordion and clicks on the sample lesson.
4. Interview five recent non-converters: which question was still unanswered at checkout?

## Build notes

- Static HTML/CSS prototype; no framework or production wiring.
- Native `<details>` accordions for modules and FAQs (keyboard accessible, no JS dependency).
- Mobile purchase bar is fixed at the bottom below 680px; desktop purchase card is sticky within the hero.
- No analytics, booking or payment integration in this prototype.
