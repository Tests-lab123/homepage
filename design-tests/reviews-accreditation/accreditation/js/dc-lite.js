/*
 * dc-lite.js: a tiny runtime that renders the page's components in any browser,
 * with no build step and no dependencies.
 *
 * Each component is a <template data-dc="Name"> holding its markup, plus a logic
 * class registered with DC.define(). The markup supports:
 *   {{path}}              text or attribute values from renderVals()
 *   <sc-for list as>      repeat children for each item ($index available)
 *   <sc-if value>         render children only when value is truthy
 *   <dc-import name>      mount another component; other attributes become props
 *   onClick="{{fn}}"      event handlers (any onXxx attribute)
 * State lives in the logic class (this.state / this.setState), React-style.
 * Updates patch the live DOM in place, so CSS transitions keep working.
 *
 * When rebuilding the pages in a framework, treat each template + class as one
 * component: the markup maps directly to JSX/Vue/Svelte templates.
 */
(function () {
  'use strict';
  var registry = {};

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    this.state = Object.assign({}, this.state, next);
    if (this.__inst) this.__inst.schedule();
  };
  DCLogic.prototype.forceUpdate = function () { if (this.__inst) this.__inst.schedule(); };

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;

  function lookup(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  var BOOL_ATTRS = { disabled: 1, hidden: 1, checked: 1, selected: 1, open: 1, required: 1, readonly: 1, multiple: 1, autofocus: 1, inert: 1 };

  function setEvent(el, type, fn) {
    if (!el.__h) el.__h = {};
    if (!el.__bound) el.__bound = {};
    el.__h[type] = fn;
    if (!el.__bound[type]) {
      el.__bound[type] = true;
      el.addEventListener(type, function (e) { var h = el.__h && el.__h[type]; if (typeof h === 'function') h(e); });
    }
  }

  function renderNodes(parent, scope, inst, out) {
    for (var n = parent.firstChild; n; n = n.nextSibling) renderNode(n, scope, inst, out);
  }

  function renderNode(node, scope, inst, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(interp(node.data, scope))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-for') {
      var listExpr = (node.getAttribute('list') || '').match(WHOLE);
      var list = listExpr ? lookup(listExpr[1], scope) : [];
      var as = node.getAttribute('as') || 'item';
      (list || []).forEach(function (item, i) {
        var s = Object.create(scope); s[as] = item; s.$index = i;
        renderNodes(node, s, inst, out);
      });
      return;
    }
    if (tag === 'sc-if') {
      var m = (node.getAttribute('value') || '').match(WHOLE);
      if (m && lookup(m[1], scope)) renderNodes(node, scope, inst, out);
      return;
    }
    if (tag === 'dc-import') {
      var props = {};
      Array.prototype.forEach.call(node.attributes, function (a) {
        if (a.name === 'name' || a.name.indexOf('hint-') === 0) return;
        var w = a.value.match(WHOLE);
        props[camel(a.name)] = w ? lookup(w[1], scope) : interp(a.value, scope);
      });
      var key = 'k' + (inst.slotCount++);
      inst.pendingProps[key] = { name: node.getAttribute('name'), props: props };
      var slot = document.createElement('dc-slot');
      slot.setAttribute('data-key', key);
      out.push(slot);
      return;
    }
    var el = node.cloneNode(false);
    Array.prototype.slice.call(el.attributes).forEach(function (a) {
      var name = a.name, val = a.value;
      if (/^on[a-z]/i.test(name)) {
        el.removeAttribute(name);
        var w = val.match(WHOLE);
        var fn = w ? lookup(w[1], scope) : null;
        setEvent(el, name.slice(2).toLowerCase(), fn);
        return;
      }
      if (val.indexOf('{{') === -1) return;
      var whole = val.match(WHOLE);
      if (whole) {
        var v = lookup(whole[1], scope);
        if (BOOL_ATTRS[name.toLowerCase()]) { if (v) el.setAttribute(name, ''); else el.removeAttribute(name); return; }
        if (v === false && !/^(aria|data)-/.test(name)) { el.removeAttribute(name); return; }
        if (v == null) { el.removeAttribute(name); return; }
        el.setAttribute(name, String(v));
        return;
      }
      el.setAttribute(name, interp(val, scope));
    });
    var src = node.localName === 'template' ? node.content : node;
    var kids = [];
    renderNodes(src, scope, inst, kids);
    kids.forEach(function (k) { el.appendChild(k); });
    out.push(el);
  }

  function syncAttrs(a, b) {
    var i, at;
    for (i = a.attributes.length - 1; i >= 0; i--) {
      at = a.attributes[i];
      if (!b.hasAttribute(at.name)) a.removeAttribute(at.name);
    }
    for (i = 0; i < b.attributes.length; i++) {
      at = b.attributes[i];
      if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value);
    }
    if (b.__h) Object.keys(b.__h).forEach(function (t) { setEvent(a, t, b.__h[t]); });
  }

  function morph(oldP, newP, inst) {
    var o = Array.prototype.slice.call(oldP.childNodes);
    var n = Array.prototype.slice.call(newP.childNodes);
    var len = Math.max(o.length, n.length);
    for (var i = 0; i < len; i++) {
      var a = o[i], b = n[i];
      if (!a) { oldP.appendChild(b); continue; }
      if (!b) { oldP.removeChild(a); continue; }
      if (b.localName === 'dc-slot' && a.__dcKey === b.getAttribute('data-key')) {
        var child = inst.children[a.__dcKey], p = inst.pendingProps[a.__dcKey];
        if (child && p) { child.logic.props = p.props; child.schedule(); }
        continue;
      }
      if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName || a.__dcKey) { oldP.replaceChild(b, a); continue; }
      if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; continue; }
      if (a.nodeType === 1) { syncAttrs(a, b); morph(a, b, inst); }
    }
  }

  function Instance(name, props) {
    var def = registry[name];
    if (!def) throw new Error('dc-lite: unknown component ' + name);
    this.name = name;
    this.def = def;
    this.children = {};
    this.host = document.createElement('div');
    this.host.style.display = 'contents';
    this.host.setAttribute('data-dc', name);
    this.logic = new def.Logic(props || {});
    this.logic.props = props || {};
    this.logic.__inst = this;
    this.queued = false;
  }
  Instance.prototype.renderFragment = function () {
    this.slotCount = 0;
    this.pendingProps = {};
    var vals = typeof this.logic.renderVals === 'function' ? (this.logic.renderVals() || {}) : {};
    var out = [];
    renderNodes(this.def.tpl.content, vals, this, out);
    var frag = document.createElement('div');
    out.forEach(function (x) { frag.appendChild(x); });
    return frag;
  };
  Instance.prototype.fillSlots = function (root) {
    var self = this;
    Array.prototype.slice.call(root.querySelectorAll('dc-slot')).forEach(function (slot) {
      var key = slot.getAttribute('data-key'), p = self.pendingProps[key];
      var child = self.children[key];
      if (!child || child.name !== p.name) {
        child = self.children[key] = new Instance(p.name, p.props);
        child.mount();
      }
      child.host.__dcKey = key;
      slot.parentNode.replaceChild(child.host, slot);
    });
  };
  Instance.prototype.mount = function () {
    var frag = this.renderFragment();
    while (frag.firstChild) this.host.appendChild(frag.firstChild);
    this.fillSlots(this.host);
    var logic = this.logic;
    if (typeof logic.componentDidMount === 'function') setTimeout(function () { logic.componentDidMount(); }, 0);
    return this.host;
  };
  Instance.prototype.schedule = function () {
    var self = this;
    if (self.queued) return;
    self.queued = true;
    Promise.resolve().then(function () { self.queued = false; self.update(); });
  };
  Instance.prototype.update = function () {
    var frag = this.renderFragment();
    morph(this.host, frag, this);
    this.fillSlots(this.host);
    if (typeof this.logic.componentDidUpdate === 'function') this.logic.componentDidUpdate();
  };

  window.DCLogic = DCLogic;
  window.DC = {
    define: function (name, factory) {
      var tpl = document.querySelector('template[data-dc="' + name + '"]');
      registry[name] = { tpl: tpl, Logic: factory(DCLogic) };
    },
    mount: function (name, target) {
      var inst = new Instance(name, {});
      target.appendChild(inst.mount());
      return inst;
    }
  };
})();
