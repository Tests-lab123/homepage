/* Small runtime that makes the interactive sections of these design previews work.
   It renders each section's template from its state, and redraws it when the state changes. */
(function () {
  'use strict';

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) {
      const next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
      this.state = Object.assign({}, this.state, next);
      if (this.__redraw) this.__redraw();
    }
  }

  const HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;
  const ONLY_HOLE = /^\{\{\s*([^}]*?)\s*\}\}$/;

  function lookup(expr, scope) {
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    if (/^(['"]).*\1$/.test(expr)) return expr.slice(1, -1);
    const parts = expr.split('.');
    let v = scope[parts[0]];
    for (let i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  const str = (v) => (v == null || v === false ? '' : String(v));
  const fill = (text, scope) => text.replace(HOLE, (_, e) => str(lookup(e, scope)));

  function renderNodes(nodes, scope, out) {
    for (const n of nodes) renderNode(n, scope, out);
  }

  function renderNode(n, scope, out) {
    if (n.nodeType === 3) {
      out.appendChild(document.createTextNode(n.nodeValue.indexOf('{{') < 0 ? n.nodeValue : fill(n.nodeValue, scope)));
      return;
    }
    if (n.nodeType !== 1) return;
    const tag = n.localName;
    if (tag === 'sc-if') {
      const m = ONLY_HOLE.exec(n.getAttribute('value') || '');
      if (m && lookup(m[1], scope)) renderNodes(n.childNodes, scope, out);
      return;
    }
    if (tag === 'sc-for') {
      const m = ONLY_HOLE.exec(n.getAttribute('list') || '');
      const list = m ? lookup(m[1], scope) : null;
      const as = n.getAttribute('as') || 'item';
      (list || []).forEach((item, index) => {
        const s = Object.create(scope);
        s[as] = item; s.index = index;
        renderNodes(n.childNodes, s, out);
      });
      return;
    }
    const isSvg = n.namespaceURI === 'http://www.w3.org/2000/svg';
    const el = isSvg ? document.createElementNS(n.namespaceURI, tag) : document.createElement(tag);
    for (const a of Array.from(n.attributes)) {
      const name = a.name;
      if (name.startsWith('hint-')) continue;
      const m = ONLY_HOLE.exec(a.value);
      if (name.startsWith('on')) {
        const fn = m ? lookup(m[1], scope) : null;
        if (typeof fn !== 'function') continue;
        let ev = name.slice(2);
        if (ev === 'change' && (tag === 'textarea' || (tag === 'input' && !/^(checkbox|radio)$/.test(n.getAttribute('type') || '')))) ev = 'input';
        el.addEventListener(ev, fn);
        continue;
      }
      if (m && (name === 'checked' || name === 'value' || name === 'disabled' || name === 'selected')) {
        const v = lookup(m[1], scope);
        if (name === 'value') { el.setAttribute('value', str(v)); el.__value = str(v); }
        else if (v) el.setAttribute(name, '');
        continue;
      }
      if (m && /^aria-/.test(name)) { const v = lookup(m[1], scope); el.setAttribute(name, v == null ? '' : String(v)); continue; }
      el.setAttribute(name, a.value.indexOf('{{') < 0 ? a.value : fill(a.value, scope));
    }
    const kids = tag === 'template' ? n.content.childNodes : n.childNodes;
    renderNodes(kids, scope, el);
    if (el.__value !== undefined) el.value = el.__value;
    out.appendChild(el);
  }

  function mount(host, def) {
    const tpl = document.createElement('template');
    tpl.innerHTML = def.tpl;
    const Component = def.make(DCLogic);
    const inst = new Component({});
    const draw = () => {
      // keep focus, caret and sideways scroll positions across redraws
      const all = () => host.getElementsByTagName('*');
      const before = all();
      const scrolls = [];
      for (let i = 0; i < before.length; i++) if (before[i].scrollLeft) scrolls.push([i, before[i].scrollLeft]);
      const act = document.activeElement;
      let focusIdx = -1, sel = null;
      if (act && host.contains(act)) {
        focusIdx = Array.prototype.indexOf.call(before, act);
        try { sel = [act.selectionStart, act.selectionEnd]; } catch (e) { sel = null; }
      }
      const frag = document.createDocumentFragment();
      renderNodes(tpl.content.childNodes, inst.renderVals(), frag);
      host.replaceChildren(frag);
      const after = all();
      for (const [i, x] of scrolls) if (after[i]) after[i].scrollLeft = x;
      if (focusIdx >= 0 && after[focusIdx]) {
        after[focusIdx].focus({ preventScroll: true });
        if (sel && sel[0] != null) { try { after[focusIdx].setSelectionRange(sel[0], sel[1]); } catch (e) {} }
      }
    };
    inst.__redraw = draw;
    draw();
  }

  window.addEventListener('DOMContentLoaded', () => {
    const defs = window.__SECTIONS || {};
    document.querySelectorAll('.sc-host[data-sc-name]').forEach((host) => {
      const def = defs[host.getAttribute('data-sc-name')];
      if (def) mount(host, def);
    });
  });
})();
