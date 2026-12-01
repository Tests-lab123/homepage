/* TEFL Org footer — reusable web component.
   <tefl-footer asset-base="/homepage"></tefl-footer>
   Renders the footer in light DOM so the host page's CSS can reach it. */
class TeflFooter extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    const base = (this.getAttribute('asset-base') || '/homepage').replace(/\/$/, '');
    this.dataset.rendered = 'true';
    this.innerHTML = `
<footer class="tf-footer" role="contentinfo">
  <div class="tf-shell">
    <div class="tf-main">
      <div class="tf-brand">
        <a class="tf-logo" href="${base}/" aria-label="The TEFL Org home">
          <img src="${base}/_nuxt/images/tefl-org-web-8093f3.svg" alt="The TEFL Org" width="176" height="54" loading="lazy">
        </a>
        <p class="tf-tagline">The World's most accredited TEFL course provider</p>
        <div class="tf-proof">
          <div>
            <div class="tf-stars" aria-label="Rated 4.6 out of 5">★★★★★</div>
            <p class="tf-review-copy">Based on <strong>10,712</strong> reviews</p>
            <img class="tf-reviewsio" src="${base}/_nuxt/images/reviewsio-logo--white-22ff9b.svg" alt="Reviews.io" width="84" height="18" loading="lazy">
          </div>
          <img class="tf-bcorp" src="${base}/_nuxt/images/B-Corp-Logo-White-RGB-1-8797a7.svg" alt="Certified B Corporation" width="40" height="67" loading="lazy">
        </div>
      </div>

      <nav class="tf-col" aria-labelledby="tf-footer-courses">
        <h2 id="tf-footer-courses">TEFL Courses</h2>
        <ul>
          <li><a href="${base}/courses/online/120-hour-premier-online-tefl-course/">120-hour course</a></li>
          <li><a href="${base}/courses/level-5/250-hour-online-level-5-tefl-course/">Level 5 TEFL course</a></li>
          <li><a href="${base}/courses/advanced/">Advanced courses</a></li>
          <li><a href="${base}/courses/quiz/">TEFL course quiz</a></li>
        </ul>
      </nav>

      <nav class="tf-col" aria-labelledby="tf-footer-resources">
        <h2 id="tf-footer-resources">Resources</h2>
        <ul>
          <li><a href="${base}/teach-english-abroad/">Teach English Abroad</a></li>
          <li><a href="${base}/teach-english-online/">Teach English Online</a></li>
          <li><a href="${base}/blog/efl-teacher/">EFL Teacher</a></li>
          <li><a href="${base}/tefl-jobs-centre/">Jobs Centre</a></li>
          <li><a href="${base}/blog/">Blog</a></li>
          <li><a href="${base}/courses/faq/">FAQs</a></li>
        </ul>
      </nav>

      <nav class="tf-col" aria-labelledby="tf-footer-company">
        <h2 id="tf-footer-company">Company</h2>
        <ul>
          <li><a href="${base}/about-us/">About</a></li>
          <li><a href="${base}/about-us/accreditation/">Accreditation</a></li>
          <li><a href="${base}/contact-us/">Contact</a></li>
          <li><a href="${base}/careers/">Careers</a></li>
        </ul>
      </nav>

      <div class="tf-col tf-contact">
        <h2>Contact us</h2>
        <ul>
          <li><a class="tf-phone" href="tel:+443308089138">+44 330 808 9138</a></li>
          <li><a class="tf-phone" href="tel:+35312707964">+353 1270 7964</a></li>
          <li><a class="tf-email" href="mailto:info@tefl.org">info@tefl.org</a></li>
        </ul>
        <p class="tf-follow">Follow us</p>
        <ul class="tf-socials" aria-label="The TEFL Org on social media">
          <li><a href="https://www.facebook.com/TheTEFLOrg" aria-label="Facebook" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22C18.34 21.24 22 17.08 22 12.06z"/></svg></a></li>
          <li><a href="https://www.tiktok.com/@teflorg" aria-label="TikTok" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.82A5.26 5.26 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.78.12V9.78a5.76 5.76 0 1 0 4.9 5.7V9.01a8.16 8.16 0 0 0 4.76 1.52V7.44a5.02 5.02 0 0 1-3.7-1.62z"/></svg></a></li>
          <li><a href="https://www.youtube.com/@TheTEFLOrg" aria-label="YouTube" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41A2.51 2.51 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81zM10 15.13V8.87L15.2 12 10 15.13z"/></svg></a></li>
          <li><a href="https://www.instagram.com/teflorg" aria-label="Instagram" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.9 5.9 0 0 0 1.38 2.13 5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm7.85-10.4a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z"/></svg></a></li>
          <li><a href="https://www.linkedin.com/company/the-tefl-org" aria-label="LinkedIn" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.02h4.56V23H.22V8.02zM8.34 8.02h4.37v2.05h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7v8.29h-4.56v-7.35c0-1.75-.03-4-2.44-4-2.44 0-2.81 1.91-2.81 3.88V23H8.34V8.02z"/></svg></a></li>
        </ul>
      </div>
    </div>

    <div class="tf-accred">
      <p class="tf-accred-label">Accredited by:</p>
      <div class="tf-accred-logos">
        <img class="is-aqc" src="${base}/_nuxt/images/AQC-bef72d.svg" alt="AQC — Approved Quality Curriculum" loading="lazy">
        <img class="is-deac" src="${base}/_nuxt/images/DEAC-2e369f.svg" alt="DEAC — Distance Education Accrediting Commission" loading="lazy">
        <img class="is-cpd" src="${base}/_nuxt/images/CPD-Certified-TEFL-org-0d482c.svg" alt="CPD Certified" loading="lazy">
        <img class="is-bac" src="${base}/_nuxt/images/BAC-17e24f.svg" alt="BAC — British Accreditation Council" loading="lazy">
        <img class="is-sqa" src="${base}/_nuxt/images/SQA-0a03b7.svg" alt="SQA — Scottish Qualifications Authority" loading="lazy">
      </div>
    </div>

    <div class="tf-legal">
      <p>© 2026 The TEFL Org. All rights reserved.</p>
      <nav aria-label="Legal">
        <a href="${base}/terms-and-conditions/">Terms &amp; Conditions</a><span aria-hidden="true">/</span>
        <a href="${base}/privacy-policy/">Privacy &amp; Cookie Policy</a><span aria-hidden="true">/</span>
        <a href="${base}/contact-us/">Contact Us</a>
      </nav>
    </div>
  </div>
</footer>`;
  }
}
if (!customElements.get('tefl-footer')) customElements.define('tefl-footer', TeflFooter);
