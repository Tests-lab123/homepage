/* Shared page frame for the course-experience concepts. */
class CourseContext extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    const base = (this.getAttribute('asset-base') || '/homepage').replace(/\/$/, '');
    const concept = this.getAttribute('concept') || '';
    this.dataset.rendered = 'true';
    this.innerHTML = `
<div class="co-review-bar">
  <div class="co-container">
    <span>Design test 02 · Course experience</span>
    <span>${concept}</span>
  </div>
</div>
<header class="co-header">
  <div class="co-container">
    <a class="co-logo" href="${base}/" aria-label="The TEFL Org home"><img src="${base}/_nuxt/images/tefl-org-web-8093f3.svg" alt="The TEFL Org" width="132" height="40"></a>
    <nav class="co-nav" aria-label="Main">
      <a href="#">TEFL Courses</a><a href="#">Teach Abroad</a><a href="#">Teach Online</a><a href="#">TEFL Jobs</a><a href="#">About Us</a>
    </nav>
    <div class="co-actions">
      <a class="co-login" href="#">My account</a>
      <a class="co-btn co-btn--sm" href="#">Enrol now</a>
    </div>
  </div>
</header>
<div class="co-course-strip">
  <div class="co-container">
    <div class="co-crumbs"><a href="#">Home</a><span>/</span><a href="#">Courses</a><span>/</span><a href="#">Online</a><span>/</span><span>120-hour Premier</span></div>
    <div class="co-course-row">
      <h1>120-Hour Premier Online TEFL Course</h1>
      <div class="co-course-rating"><span class="co-stars">★★★★★</span><span>4.6 · 10,699 reviews</span></div>
      <div class="co-course-price"><span class="co-save">60% off</span><span class="co-price-now">£151.60</span><span class="co-price-was">£379.00</span></div>
    </div>
  </div>
</div>`;
  }
}
class CoFooter extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    const base = (this.getAttribute('asset-base') || '/homepage').replace(/\/$/, '');
    this.dataset.rendered = 'true';
    this.innerHTML = `
<footer class="co-footer">
  <div class="co-container">
    <a href="${base}/" aria-label="The TEFL Org home"><img src="${base}/_nuxt/images/tefl-org-web-8093f3.svg" alt="The TEFL Org" width="112" height="34"></a>
    <span>© 2026 The TEFL Org</span>
    <nav aria-label="Footer"><a href="#">Accreditation</a><a href="#">Contact</a><a href="#">FAQs</a><a href="#">Privacy</a></nav>
  </div>
</footer>`;
  }
}
if (!customElements.get('course-context')) customElements.define('course-context', CourseContext);
if (!customElements.get('co-footer')) customElements.define('co-footer', CoFooter);
