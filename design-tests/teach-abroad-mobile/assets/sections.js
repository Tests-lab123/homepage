/* The interactive sections: their templates and logic, as designed in the canvas. */
window.__SECTIONS = {};
window.__SECTIONS["TEA-Course"] = {
  tpl: "<section id=\"course\" class=\"b b-sec\" style=\"background:#FFF6E3\">\n<div class=\"b-in\">\n<div class=\"b-center\"><p class=\"b-eyebrow\" style=\"color: var(--green-bright, #2ea18b); font-weight: 700\">Which TEFL certificate do you need?</p><h2 class=\"b-h1\" style=\"color:#1C6758\">Find your TEFL passport in 3 questions</h2><p class=\"b-bl\" style=\"max-width:36em\">Tell us where you're heading and we'll match you to the 120-hour or 250-hour course.</p></div>\n<div class=\"cq-m\" aria-live=\"polite\">\n<sc-if value=\"{{mQuiz}}\" hint-placeholder-val=\"{{true}}\">\n<div class=\"cq-mcard\">\n<div class=\"cq-mtop\"><span>Question {{mN}} of 3</span><span>Your match</span></div>\n<div class=\"cq-bar\" aria-hidden=\"true\"><span style=\"{{mBar}}\"></span></div>\n<h3>{{mText}}</h3>\n<div class=\"cq-mopts\"><sc-for list=\"{{mOptions}}\" as=\"o\" hint-placeholder-count=\"4\"><button type=\"button\" class=\"{{o.mcls}}\" aria-pressed=\"{{o.on}}\" onClick=\"{{o.pick}}\"><span>{{o.label}}</span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></button></sc-for></div>\n<sc-if value=\"{{mCanBack}}\" hint-placeholder-val=\"{{false}}\"><button type=\"button\" class=\"cq-mback\" onClick=\"{{mBack}}\">Back</button></sc-if>\n</div>\n</sc-if>\n<sc-if value=\"{{done}}\" hint-placeholder-val=\"{{false}}\">\n<article class=\"cq-mres on-dark\" style=\"{{mResStyle}}\">\n<span class=\"cq-eb\">Your match</span>\n<h3>{{course}}</h3>\n<p style=\"font:400 18px/1.35 'Runda',system-ui,sans-serif\">{{tagline}}</p>\n<ul><sc-for list=\"{{reasons}}\" as=\"r\" hint-placeholder-count=\"3\"><li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12l5 5 9-10\"></path></svg>{{r.text}}</li></sc-for></ul>\n<span class=\"cq-price\">From \u00a3[PRICE]</span>\n<a href=\"#\" class=\"b-btn\">Buy now <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a>\n<a href=\"#\" class=\"b-btn b-btn--rev\">More info</a>\n</article>\n</sc-if>\n</div>\n<sc-if value=\"{{done}}\" hint-placeholder-val=\"{{false}}\">\n<div class=\"cq-malt\"><p>Also an option: <a href=\"#\">{{backCourse}}</a></p><button type=\"button\" class=\"cq-again\" style=\"margin-top:0\" onClick=\"{{reset}}\">Start again</button></div>\n</sc-if>\n<div class=\"cq-grid\">\n<div class=\"cq-stage\" aria-live=\"polite\">\n<article class=\"cq-card on-dark\" style=\"{{backStyle}}\" aria-hidden=\"true\">\n<span class=\"cq-eb\">Also an option</span>\n<h3>{{backCourse}}</h3>\n</article>\n<article class=\"cq-card on-dark\" style=\"{{leadStyle}}\">\n<span class=\"cq-eb\">{{leadLabel}}</span>\n<h3>{{course}}</h3>\n<p style=\"font:400 clamp(18px,1.4vw,22px)/1.35 'Runda',system-ui,sans-serif\">{{tagline}}</p>\n<ul><sc-for list=\"{{reasons}}\" as=\"r\" hint-placeholder-count=\"3\"><li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12l5 5 9-10\"></path></svg>{{r.text}}</li></sc-for></ul>\n<div style=\"display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px;padding-top:8px;margin-top:auto\">\n<span class=\"cq-price\">From \u00a3[PRICE]</span>\n<a href=\"#\" class=\"b-btn\">Buy now <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a>\n<a href=\"#\" class=\"b-btn b-btn--rev\">More info</a>\n</div>\n</article>\n<article class=\"cq-card cq-gen\" style=\"{{genStyle}}\">\n<span class=\"cq-eb\">Your match</span>\n<h3>{{genTitle}}</h3>\n<p style=\"font:400 clamp(18px,1.4vw,22px)/1.35 'Runda',system-ui,sans-serif\">We'll recommend the TEFL course that fits where you want to go and how you want to teach.</p>\n<div class=\"cq-bar\" aria-hidden=\"true\"><span style=\"{{barStyle}}\"></span></div>\n<p style=\"font:700 16px/1 'Omnes',system-ui,sans-serif;color:#1C6758\">{{progress}}</p>\n</article>\n</div>\n<div class=\"cq-quiz\">\n<sc-for list=\"{{questions}}\" as=\"q\" hint-placeholder-count=\"3\">\n<fieldset class=\"cq-q\" style=\"border:0;margin:0;padding:0;min-width:0\">\n<legend style=\"padding:0;width:100%\"><h3><span class=\"cq-n\">{{q.n}}</span>{{q.text}}</h3></legend>\n<div class=\"cq-opts\"><sc-for list=\"{{q.options}}\" as=\"o\" hint-placeholder-count=\"4\"><button type=\"button\" class=\"{{o.cls}}\" aria-pressed=\"{{o.on}}\" onClick=\"{{o.pick}}\">{{o.label}}</button></sc-for></div>\n</fieldset>\n</sc-for>\n<sc-if value=\"{{anyAnswered}}\" hint-placeholder-val=\"{{false}}\"><button type=\"button\" class=\"cq-again\" onClick=\"{{reset}}\">Start again</button></sc-if>\n</div>\n</div>\n</div>\n</section>",
  make: function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { a: {}, step: 0 };
}
renderVals() {
const a = this.state.a;
const Q = [
{ id: 'where', text: 'Where would you like to teach?', options: [['asia', 'Asia'], ['europe', 'Europe'], ['latam', 'Latin America'], ['me', 'Middle East'], ['online', 'Online'], ['unsure', 'Not sure yet']] },
{ id: 'exp', text: 'How much teaching experience do you have?', options: [['none', 'None yet'], ['some', 'A little'], ['qual', "I'm a qualified teacher"]] },
{ id: 'goal', text: 'What matters most to you?', options: [['fast', 'Getting started quickly'], ['standout', 'Standing out for better-paid jobs']] }
];
const questions = Q.map((q, i) => ({
n: i + 1, text: q.text,
options: q.options.map(([id, label]) => {
const on = a[q.id] === id;
return { label, on, cls: on ? 'b-btn b-btn--green' : 'b-btn b-btn--outline', pick: () => this.setState({ a: { ...this.state.a, [q.id]: id } }) };
})
}));
const count = Q.filter((q) => a[q.id]).length;
const done = count === Q.length;
const score = (a.where === 'me' ? 2 : 0) + (a.goal === 'standout' ? 2 : 0) + (a.exp === 'qual' ? 1 : 0);
const big = score >= 2;
const C120 = '120-hour TEFL course', C250 = '250-hour TEFL course';
const regions = { asia: 'Asia', europe: 'Europe', latam: 'Latin America' };
const r = [];
if (a.where === 'me') r.push('Middle East schools are competitive and often ask for more training');
else if (regions[a.where]) r.push('Meets what most employers in ' + regions[a.where] + ' ask for');
else if (a.where === 'online') r.push('Also opens the door to teaching English online');
else if (a.where === 'unsure') r.push('Keeps your options open around the world');
if (a.exp === 'qual') r.push('Builds on the teaching experience you already have');
else if (a.exp === 'none') r.push('Covers everything you need for your first classroom');
else if (a.exp === 'some') r.push('Fills the gaps in lesson planning, grammar and class management');
if (a.goal) r.push(a.goal === 'standout' ? 'More hours help you stand out to employers' : 'Gets you qualified and job-ready sooner');
const lift = ['none', 'translate(7%, -3%) rotate(5deg)', 'translate(10%, -5%) rotate(8deg)', 'none'][count];
const backT = ['none', 'translate(-4%, 2%) rotate(-3deg)', 'translate(-6%, 3%) rotate(-5deg)', 'translate(7%, 4%) rotate(5deg) scale(.94)'][count];
const genT = done ? 'translate(-6%, 3%) rotate(-5deg) scale(.97)' : 'none';
const genTitles = ['Answer 3 quick questions', 'Your match is taking shape', 'Nearly there', 'All done'];
return {
questions,
progress: count + ' of 3 answered',
course: big ? C250 : C120,
backCourse: big ? C120 : C250,
leadLabel: done ? 'Your match' : 'Best fit so far',
tagline: big ? 'Go further: extra training for competitive markets and better-paid roles.' : 'The industry standard, and what most employers abroad ask for.',
reasons: r.slice(0, 3).map((text) => ({ text })),
anyAnswered: count > 0,
leadStyle: 'background:' + (big ? '#2EA18B' : '#1C6758') + ';transform:' + lift + ';z-index:' + (done ? 4 : 2),
genStyle: 'transform:' + genT + ';z-index:' + (done ? 2 : 3),
genTitle: genTitles[count],
barStyle: 'width:' + Math.round(count / 3 * 100) + '%',
backStyle: 'background:' + (big ? '#1C6758' : '#2EA18B') + ';transform:' + backT + ';z-index:1',
reset: () => this.setState({ a: {}, step: 0 }),
done,
mQuiz: !done,
mN: Math.min(this.state.step, 2) + 1,
mText: Q[Math.min(this.state.step, 2)].text,
mBar: 'width:' + Math.round(count / 3 * 100) + '%',
mCanBack: this.state.step > 0 && !done,
mBack: () => this.setState({ step: Math.max(0, this.state.step - 1) }),
mResStyle: 'background:' + (big ? '#2EA18B' : '#1C6758'),
mOptions: (() => { const qi = Math.min(this.state.step, 2); const q = Q[qi]; return q.options.map(([id, label]) => { const on = a[q.id] === id; return { label, on, mcls: on ? 'cq-mopt on' : 'cq-mopt', pick: () => this.setState({ a: { ...this.state.a, [q.id]: id }, step: Math.min(qi + 1, 2) }) }; }); })()
};
}
}
return Component;
  }
};
window.__SECTIONS["TEA-Where"] = {
  tpl: "<section id=\"where\" class=\"b b-sec\" style=\"background:#fff\">\n<div class=\"b-in\">\n<div class=\"b-center\"><p class=\"b-eyebrow\" style=\"color:#2EA18B;font-weight:700\">Where to teach English abroad</p><h2 class=\"b-h1\" style=\"color:#1C6758\">Find your country</h2><p class=\"b-bl\" style=\"max-width:36em\">Search by country, filter by region or by the certificate you have, and compare pay and requirements at a glance.</p></div>\n<div class=\"wf-wrap\">\n<aside class=\"wf-side\" aria-label=\"Filter countries\">\n<div class=\"wf-search\"><label class=\"wf-lbl\" for=\"wf-q\">Search countries</label><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M20 20l-4-4\"></path></svg><input id=\"wf-q\" type=\"search\" placeholder=\"e.g. Japan\" value=\"{{q}}\" onChange=\"{{onQ}}\"></div>\n<button type=\"button\" class=\"wf-ftog\" aria-expanded=\"{{fOpen}}\" onClick=\"{{fToggle}}\"><span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 6h16M7 12h10M10 18h4\"></path></svg>Filters<sc-if value=\"{{fAny}}\" hint-placeholder-val=\"{{false}}\"><b>{{fN}}</b></sc-if></span><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"{{fChev}}\"><path d=\"M6 9l6 6 6-6\"></path></svg></button>\n<div class=\"{{fCls}}\">\n<div><span class=\"wf-lbl\">Region</span><div class=\"wf-list\" role=\"group\" aria-label=\"Region\"><sc-for list=\"{{regionPills}}\" as=\"p\" hint-placeholder-count=\"6\"><button type=\"button\" class=\"{{p.cls}}\" aria-pressed=\"{{p.on}}\" onClick=\"{{p.pick}}\"><span>{{p.label}}</span><span class=\"n\">{{p.n}}</span></button></sc-for></div></div>\n<div><span class=\"wf-lbl\">I have a TEFL certificate of</span><div class=\"wf-pills\" role=\"group\" aria-label=\"Certificate\"><sc-for list=\"{{certPills}}\" as=\"p\" hint-placeholder-count=\"3\"><button type=\"button\" class=\"{{p.cls}}\" aria-pressed=\"{{p.on}}\" onClick=\"{{p.pick}}\">{{p.label}}</button></sc-for></div></div>\n<div style=\"display:flex;flex-direction:column;gap:4px\"><span class=\"wf-lbl\" style=\"margin-bottom:4px\">Opportunities</span><label class=\"wf-check\"><input type=\"checkbox\" checked=\"{{jobs}}\" onChange=\"{{onJobs}}\">Jobs available</label><label class=\"wf-check\"><input type=\"checkbox\" checked=\"{{intern}}\" onChange=\"{{onIntern}}\">Internship available</label></div>\n<button type=\"button\" class=\"b-ulink wf-clear\" onClick=\"{{clear}}\">Clear all filters</button>\n</div>\n</aside>\n<div class=\"wf-main\">\n<p class=\"wf-count\" aria-live=\"polite\">{{countLabel}}</p>\n<sc-for list=\"{{groups}}\" as=\"g\" hint-placeholder-count=\"5\">\n<div class=\"wf-group\">\n<button type=\"button\" class=\"wf-gh\" aria-expanded=\"{{g.open}}\" onClick=\"{{g.toggle}}\"><h3>{{g.name}}</h3><span class=\"wf-gc\">{{g.countLabel}}</span><span class=\"wf-ch\" style=\"{{g.chevStyle}}\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 9l6 6 6-6\"></path></svg></span></button>\n<sc-if value=\"{{g.open}}\" hint-placeholder-val=\"{{true}}\">\n<div class=\"wf-row h\"><span>Country</span><span>Avg. monthly salary</span><span>Degree required</span><span>Teaching experience</span><span>Non-native speakers</span><span>Age restrictions</span><span>TEFL needed*</span></div>\n<sc-for list=\"{{g.rows}}\" as=\"r\" hint-placeholder-count=\"6\">\n<div class=\"wf-row\"><span class=\"c\"><a href=\"#\" class=\"cn\">{{r.country}}</a><sc-if value=\"{{r.intern}}\" hint-placeholder-val=\"{{false}}\"><span class=\"wf-int\">Internship</span></sc-if></span><span class=\"s\"><span class=\"wf-ml\">Avg. monthly salary</span>{{r.salary}}</span><span><span class=\"wf-ml\">Degree required</span>{{r.degree}}</span><span><span class=\"wf-ml\">Teaching experience</span>{{r.exp}}</span><span><span class=\"wf-ml\">Non-native speakers</span>{{r.nonnative}}</span><span><span class=\"wf-ml\">Age restrictions</span>{{r.age}}</span><span><span class=\"wf-ml\">TEFL needed*</span><span class=\"{{r.certCls}}\">{{r.cert}}</span></span></div>\n</sc-for>\n<sc-if value=\"{{g.hasMore}}\" hint-placeholder-val=\"{{false}}\"><div class=\"wf-more\"><button type=\"button\" class=\"b-ulink\" onClick=\"{{g.showAll}}\">{{g.moreLabel}}</button></div></sc-if>\n</sc-if>\n</div>\n</sc-for>\n<sc-if value=\"{{empty}}\" hint-placeholder-val=\"{{false}}\"><div class=\"c-note c-note--info\"><div><h3 class=\"c-h3\">No countries match</h3><p class=\"c-p\">Try another spelling, or clear the filters.</p></div></div></sc-if>\n\n</div>\n</div>\n</div>\n</section>",
  make: function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { q: '', region: 'all', cert: 'any', intern: false, jobs: false, open: { asia: true }, all: {}, fOpen: false };
}
data() {
const X = { 'Japan': { degree: 'Yes' }, 'South Korea': { degree: 'Yes' }, 'Vietnam': { degree: 'Yes' }, 'United Arab Emirates': { degree: 'Yes' }, 'Colombia': { degree: 'Preferred' }, 'Malaysia': { exp: 'Preferred' }, 'Myanmar': { exp: 'Preferred' }, 'China': { nonnative: 'If degree is from an English-speaking country' }, 'Thailand': { nonnative: 'Yes' } };
const J = ['China', 'Japan', 'South Korea', 'Vietnam', 'Thailand', 'Cambodia', 'Taiwan', 'Spain', 'Italy', 'United Arab Emirates', 'Mexico', 'Colombia'];
const T = (c, s, st, h, a, k, i) => Object.assign({ country: c, salary: s, start: st, housing: h, age: a, degree: '—', exp: '—', nonnative: '—', cert: k || '120', intern: !!i, jobs: J.includes(c) }, X[c] || {});
const tbc = '[To add]';
return [
{ id: 'asia', name: 'Asia', blurb: 'The biggest market for TEFL teachers, led by China. Strong entry-level pay, often with housing. Includes Australia and the Pacific.', rows: [
T('Bangladesh', '£1,172–£1,953', 'January', '—', 'None'),
T('Bhutan', '£232–£464', 'February', 'Not usually', 'None'),
T('Cambodia', '£943', 'November', '—', 'Under 65', '120', 1),
T('China', '£2,339', 'September', '—', 'Under 55'),
T('Hong Kong', '£2,786', 'August', 'Not usually', 'Under 60'),
T('India', '£236', 'April', '—', 'None'),
T('Indonesia', '£505', 'July', 'Not usually', 'Under 60'),
T('Japan', '£1,268', 'April', 'Sometimes', 'Under 65', '120', 1),
T('Kazakhstan', '£823', 'August', '—', 'None'),
T('Kyrgyzstan', '£390–£783', 'September', '—', 'None'),
T('Laos', '£390–£1,171', 'September', '—', 'None'),
T('Malaysia', '£518', 'January', 'Sometimes', 'Under 65'),
T('Mongolia', '£700–£1,120', 'September', 'Sometimes', 'None'),
T('Myanmar', '£600–£1,500', 'June', 'Sometimes', 'Under 52'),
T('Nepal', 'Voluntary', 'April', 'Sometimes', 'None'),
T('Pakistan', '£102', 'August', 'Not usually', 'None'),
T('Philippines', '£321', 'August', '—', 'None'),
T('Singapore', '£2,720', 'January', '—', 'None'),
T('South Korea', '£1,634', 'March', '—', 'Under 62', '120', 1),
T('Sri Lanka', '£96', 'January', 'Not usually', 'None'),
T('Taiwan', '£1,725', 'September', 'Sometimes', 'Under 65'),
T('Thailand', '£914', 'May', 'Sometimes', 'None', '120', 1),
T('Vietnam', '£1,373', 'August', '—', 'Under 60', '120', 1),
T('Australia', 'AUD 6,000–9,000', 'January', 'Not usually', 'None'),
T('New Zealand', 'NZD 4,000–8,000', 'January', 'Not usually', 'None'),
T('Papua New Guinea', '£600–£1,600', 'January', 'Not usually', 'None')
]},
{ id: 'europe', name: 'Europe', blurb: 'Most jobs in Southern, Central and Eastern Europe. UK citizens face longer visa processes since Brexit.', rows: [
T('Spain', tbc, tbc, tbc, tbc), T('Italy', tbc, tbc, tbc, tbc), T('Poland', tbc, tbc, tbc, tbc),
T('Romania', tbc, tbc, tbc, tbc), T('Germany', tbc, tbc, tbc, tbc), T('France', tbc, tbc, tbc, tbc)
]},
{ id: 'americas', name: 'The Americas', blurb: 'Lower wages but low living costs, and looser degree requirements. Jobs are often found on the ground.', rows: [
T('Mexico', tbc, tbc, tbc, tbc), T('Colombia', tbc, tbc, tbc, tbc), T('Argentina', tbc, tbc, tbc, tbc), T('Ecuador', tbc, tbc, tbc, tbc)
]},
{ id: 'africa', name: 'Africa', blurb: 'Paid roles in North Africa; elsewhere, most teaching roles are voluntary.', rows: [
T('Egypt', tbc, tbc, tbc, tbc), T('Morocco', tbc, tbc, tbc, tbc)
]},
{ id: 'me', name: 'Middle East', blurb: 'The highest, often tax-free, salaries, but competitive. Many roles ask for experience.', rows: [
T('United Arab Emirates', tbc, tbc, tbc, tbc, '250'), T('Saudi Arabia', tbc, tbc, tbc, tbc, '250'), T('Kuwait', tbc, tbc, tbc, tbc, '250')
]}
];
}
renderVals() {
const s = this.state;
const q = (s.q || '').trim().toLowerCase();
const pill = (on) => on ? 'b-btn b-btn--green b-btn--sm' : 'b-btn b-btn--outline b-btn--sm';
const data = this.data();
const match = (r) => (!q || r.country.toLowerCase().includes(q)) && (s.cert !== '120' || r.cert === '120') && (!s.intern || r.intern) && (!s.jobs || r.jobs);
const regionList = [['all', 'All regions'], ['asia', 'Asia'], ['europe', 'Europe'], ['americas', 'The Americas'], ['africa', 'Africa'], ['me', 'Middle East']];
const regionPills = regionList.map(([id, label]) => {
const n = data.filter((g) => id === 'all' || g.id === id).reduce((t, g) => t + g.rows.filter(match).length, 0);
return { label, n, on: s.region === id, cls: s.region === id ? 'on' : '', pick: () => this.setState({ region: id, open: { ...this.state.open, [id]: true } }) };
});
const certList = [['any', 'Any'], ['120', '120 hours'], ['250', '250 hours']];
const certPills = certList.map(([id, label]) => ({ label, on: s.cert === id, cls: pill(s.cert === id), pick: () => this.setState({ cert: id }) }));
const groups = [];
let total = 0;
data.forEach((g) => {
if (s.region !== 'all' && s.region !== g.id) return;
const rows = g.rows.filter(match);
if (!rows.length) return;
total += rows.length;
const open = !!(q || s.intern || s.jobs || s.region === g.id || s.open[g.id]);
const limit = 8;
const showAll = q || s.all[g.id] || rows.length <= limit;
groups.push({
name: g.name, blurb: g.blurb, open,
countLabel: rows.length + (rows.length === 1 ? ' country' : ' countries'),
chevStyle: open ? 'transform:rotate(180deg)' : '',
toggle: () => this.setState({ open: { ...this.state.open, [g.id]: !open } }),
rows: (showAll ? rows : rows.slice(0, limit)).map((r) => ({ ...r, cert: r.cert + 'h', certCls: r.cert === '250' ? 'wf-cert k250' : 'wf-cert', noJobs: !r.jobs })),
hasMore: !showAll,
moreLabel: 'Show all ' + rows.length + ' countries in ' + g.name,
showAll: () => this.setState({ all: { ...this.state.all, [g.id]: true } })
});
});
const fN = (s.region !== 'all' ? 1 : 0) + (s.cert !== 'any' ? 1 : 0) + (s.jobs ? 1 : 0) + (s.intern ? 1 : 0);
return { fOpen: s.fOpen, fToggle: () => this.setState({ fOpen: !this.state.fOpen }), fCls: s.fOpen ? 'wf-filters open' : 'wf-filters', fChev: s.fOpen ? 'transform:rotate(180deg)' : '', fN, fAny: fN > 0, q: s.q, onQ: (e) => this.setState({ q: e.target.value }), jobs: s.jobs, onJobs: (e) => this.setState({ jobs: e.target.checked }), intern: s.intern, onIntern: (e) => this.setState({ intern: e.target.checked }), clear: () => this.setState({ q: '', region: 'all', cert: 'any', intern: false, jobs: false }), regionPills, certPills, groups, empty: groups.length === 0, countLabel: 'Showing ' + total + (total === 1 ? ' country' : ' countries') };
}
}
return Component;
  }
};
window.__SECTIONS["TEA-Salaries"] = {
  tpl: "<section id=\"salaries\" class=\"b b-sec on-dark\" style=\"background:#395674;color:#fff\">\n<div class=\"b-in\">\n<div class=\"sl-head\">\n<p class=\"b-eyebrow\" style=\"color:#FEE377;font-weight:700\">How much can you earn?</p>\n<h2 class=\"b-h1\">Pay that goes further than you think</h2>\n<p class=\"b-bl\">Salaries depend on where you go, your experience and your qualifications. Asia offers the strongest entry-level packages; in the Americas and Europe, lower living costs mean your pay covers rent, eating out and travel.</p>\n</div>\n<div class=\"sl-tabs\" role=\"tablist\" aria-label=\"Region\"><sc-for list=\"{{tabs}}\" as=\"t\" hint-placeholder-count=\"5\"><button type=\"button\" role=\"tab\" class=\"{{t.cls}}\" aria-selected=\"{{t.on}}\" onClick=\"{{t.pick}}\">{{t.label}}</button></sc-for></div>\n<div class=\"sl-m\">\n<sc-if value=\"{{isAsia}}\" hint-placeholder-val=\"{{true}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Asia</div></sc-if>\n<sc-if value=\"{{isEurope}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Europe</div></sc-if>\n<sc-if value=\"{{isAmericas}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: The Americas</div></sc-if>\n<sc-if value=\"{{isAfrica}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Africa</div></sc-if>\n<sc-if value=\"{{isMe}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Middle East</div></sc-if>\n<h3>{{name}}</h3>\n<div class=\"sl-slides\">\n<div class=\"sl-slide\"><p style=\"font:400 17px/1.45 'Runda',system-ui,sans-serif;color:#fff\">{{blurb}}</p><div class=\"sl-range\"><b>{{range}}</b><span style=\"font:400 15px/1.3 'Runda',system-ui,sans-serif\">Typical monthly salary range</span></div></div>\n<div class=\"sl-slide\"><p class=\"sl-sub\">Common benefits</p><ul class=\"sl-ticks\"><sc-for list=\"{{perks}}\" as=\"p\" hint-placeholder-count=\"4\"><li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12l5 5 9-10\"></path></svg>{{p.t}}</li></sc-for></ul></div>\n<div class=\"sl-slide\"><p class=\"sl-sub\">Average monthly salary</p><div style=\"display:flex;flex-direction:column;gap:12px\"><sc-for list=\"{{rows}}\" as=\"r\" hint-placeholder-count=\"5\"><div class=\"ts-row\"><span>{{r.c}}</span><span class=\"ts-track\"><span class=\"ts-bar\" style=\"{{r.bar}}\"></span></span><b>{{r.s}}</b></div></sc-for></div><p class=\"sl-note\" style=\"font:400 13px/1.4 'Runda',system-ui,sans-serif;color:#fff;margin-top:auto\">Figures from our country table, highest first. Pay varies by employer and exchange rate.</p></div>\n</div>\n<a href=\"#\" class=\"b-btn\">Get the free Salary Guide <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a>\n</div>\n<div class=\"sl-card\" role=\"tabpanel\">\n<div class=\"sl-col\">\n<sc-if value=\"{{isAsia}}\" hint-placeholder-val=\"{{true}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Asia</div></sc-if>\n<sc-if value=\"{{isEurope}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Europe</div></sc-if>\n<sc-if value=\"{{isAmericas}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: The Americas</div></sc-if>\n<sc-if value=\"{{isAfrica}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Africa</div></sc-if>\n<sc-if value=\"{{isMe}}\" hint-placeholder-val=\"{{false}}\"><div data-picture-slot style=\"width:100%;aspect-ratio:16 / 9;display:grid;place-items:center;border-radius:20px;background:#E8EAEB;color:#7A848C;font:400 16px/1.3 'Runda',system-ui,sans-serif\">Photo: Middle East</div></sc-if>\n<h3>{{name}}</h3>\n<p style=\"font:400 clamp(18px,1.4vw,21px)/1.45 'Runda',system-ui,sans-serif;color:#fff\">{{blurb}}</p>\n<div class=\"sl-range\"><b>{{range}}</b><span style=\"font:400 16px/1.3 'Runda',system-ui,sans-serif\">Typical monthly salary range</span></div>\n<a href=\"#\" class=\"b-btn\" style=\"margin-top:auto\">Get the free Salary Guide <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a>\n</div>\n<div class=\"sl-col sl-right\">\n<div><p class=\"sl-sub\">Common benefits</p><ul class=\"sl-ticks\"><sc-for list=\"{{perks}}\" as=\"p\" hint-placeholder-count=\"4\"><li><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12l5 5 9-10\"></path></svg>{{p.t}}</li></sc-for></ul></div>\n<figure style=\"margin:0;display:flex;flex-direction:column;gap:14px\">\n<figcaption class=\"sl-sub\">Average monthly salary</figcaption>\n<sc-for list=\"{{rows}}\" as=\"r\" hint-placeholder-count=\"10\"><div class=\"ts-row\"><span>{{r.c}}</span><span class=\"ts-track\"><span class=\"ts-bar\" style=\"{{r.bar}}\"></span></span><b>{{r.s}}</b></div></sc-for>\n</figure>\n<p class=\"sl-note\" style=\"font:400 15px/1.4 'Runda',system-ui,sans-serif;color:#fff;margin-top:auto\">Figures from our country table, highest first. Pay varies by employer and exchange rate.</p>\n</div>\n</div>\n</div>\n</section>",
  make: function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { r: 'asia' };
}
renderVals() {
const tbc = '[To add]';
const R = {
asia: { name: 'Asia', blurb: 'The strongest entry-level pay. Housing is often included in China and South Korea, and some meals in Cambodia and Vietnam.', top: '£2,786', topLabel: 'Highest average: Hong Kong', range: '£96–£2,786', perks: ['Accommodation', 'Flights repaid', 'Health insurance', 'Language lessons'],
rows: [['Hong Kong', '£2,786', 'Not usually'], ['Singapore', '£2,720', '—'], ['China', '£2,339', '—'], ['Taiwan', '£1,725', 'Sometimes'], ['South Korea', '£1,634', '—'], ['Vietnam', '£1,373', '—'], ['Japan', '£1,268', 'Sometimes'], ['Cambodia', '£943', '—'], ['Thailand', '£914', 'Sometimes'], ['Kazakhstan', '£823', '—']] },
europe: { name: 'Europe', blurb: 'Higher in the north and west, lower in the east and south. Part-time, hourly work is common, so many teachers combine jobs.', top: tbc, topLabel: 'Highest average: [country]', range: tbc, perks: ['[Benefits to add]'],
rows: [['Spain', tbc, tbc], ['Italy', tbc, tbc], ['Poland', tbc, tbc], ['Romania', tbc, tbc], ['Germany', tbc, tbc], ['France', tbc, tbc]] },
americas: { name: 'The Americas', blurb: 'Easy to get into for newcomers and career changers, but expect to save little once essentials are paid.', top: tbc, topLabel: 'Highest average: [country]', range: tbc, perks: ['[Benefits to add]'],
rows: [['Mexico', tbc, tbc], ['Colombia', tbc, tbc], ['Argentina', tbc, tbc], ['Ecuador', tbc, tbc]] },
africa: { name: 'Africa', blurb: 'Paid roles are mostly in North Africa. Elsewhere, most teaching roles are voluntary.', top: tbc, topLabel: 'Highest average: [country]', range: tbc, perks: ['[Benefits to add]'],
rows: [['Egypt', tbc, tbc], ['Morocco', tbc, tbc]] },
me: { name: 'Middle East', blurb: 'The highest teaching salaries, often tax-free, but competitive: many roles ask for experience or further qualifications.', top: tbc, topLabel: 'Highest average: [country]', range: tbc, perks: ['[Benefits to add]'],
rows: [['United Arab Emirates', tbc, tbc], ['Saudi Arabia', tbc, tbc], ['Kuwait', tbc, tbc]] }
};
const order = ['asia', 'europe', 'americas', 'africa', 'me'];
const cur = R[this.state.r];
return {
tabs: order.map((id) => ({ label: R[id].name, on: this.state.r === id, cls: this.state.r === id ? 'on' : '', pick: () => this.setState({ r: id }) })),
name: cur.name, blurb: cur.blurb, range: cur.range, isAsia: this.state.r === 'asia', isEurope: this.state.r === 'europe', isAmericas: this.state.r === 'americas', isAfrica: this.state.r === 'africa', isMe: this.state.r === 'me',
perks: cur.perks.map((t) => ({ t })),
rows: cur.rows.map(([c, sal]) => { const n = parseInt(String(sal).replace(/[^0-9]/g, ''), 10); return { c, s: sal, bar: n ? 'width:' + (n / 2786 * 100).toFixed(1) + '%' : 'width:0' }; }),
tableTitle: 'Average monthly salary, ' + cur.name + (this.state.r === 'asia' ? ' (top 10, GBP)' : ' (GBP)'),
tableTitle5: 'Average monthly salary, ' + cur.name + (this.state.r === 'asia' ? ' (top 5, GBP)' : ' (GBP)')
};
}
}
return Component;
  }
};
window.__SECTIONS["V2-Salaries"] = {
  tpl: "<section id=\"salaries\" class=\"b on-dark\" style=\"background:#1C6758;color:#fff;padding:clamp(56px,6vw,96px) 0\">\n<div class=\"b-in\" style=\"padding:0 clamp(24px,8vw,236px);box-sizing:content-box\">\n<div class=\"sl-head\">\n<p class=\"b-eyebrow\" style=\"color:#FEE377;font-weight:700\">Regions at a glance</p>\n<h2 class=\"b-h1\">How life and pay compare around the world</h2>\n<p class=\"b-bl\">See typical salaries, the top-paying countries and what you could get up to outside the classroom in each region.</p>\n</div>\n<div class=\"sl-tabs\" role=\"tablist\" aria-label=\"Region\"><sc-for list=\"{{tabs}}\" as=\"t\" hint-placeholder-count=\"5\"><button type=\"button\" role=\"tab\" class=\"{{t.cls}}\" aria-selected=\"{{t.on}}\" onClick=\"{{t.pick}}\">{{t.label}}</button></sc-for></div>\n</div>\n<div class=\"sl-view\">\n<div class=\"sl-track\">\n<article class=\"{{c0.cls}}\" style=\"{{c0.style}}\" onClick=\"{{c0.pick}}\"><div class=\"sl-pic\" style=\"position:relative;overflow:hidden\"><img src=\"../assets/e53237af.jpg\" alt=\"Three Cambodian dancers in gold costumes and crowns performing a traditional dance\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:45% center;display:block\"></div><div class=\"sl-info\"><h3>Asia</h3><div class=\"sl-range\"><b>\u00a396\u2013\u00a32,786</b><span>Typical monthly salary</span></div><ul class=\"sl-top\"><li><span>Hong Kong</span><b>\u00a32,786</b></li><li><span>Singapore</span><b>\u00a32,720</b></li><li><span>China</span><b>\u00a32,339</b></li></ul><ul class=\"sl-hl\"><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 11h16a8 8 0 0 1-16 0zM8 7c0-1 1-2 1-3M12 7c0-1 1-2 1-3M16 7c0-1 1-2 1-3\"></path></svg></span><div><b>Night markets</b><p>Eat your way through street-food stalls after class.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"></path></svg></span><div><b>Temple festivals</b><p>Join lantern parades and new-year celebrations with your students.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 17c2 0 2-2 4.5-2S10 17 12 17s2.5-2 4.5-2S19 17 21 17M12 3v2M5.6 5.6l1.4 1.4M18.4 5.6L17 7M8 12a4 4 0 0 1 8 0\"></path></svg></span><div><b>Island weekends</b><p>Hop to beaches and islands on cheap local flights.</p></div></li></ul><a href=\"#\" class=\"b-btn\" style=\"margin-top:auto\">Get the free Salary Guide <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a></div></article>\n<article class=\"{{c1.cls}}\" style=\"{{c1.style}}\" onClick=\"{{c1.pick}}\"><div class=\"sl-pic\" data-picture-slot>Photo: Europe</div><div class=\"sl-info\"><h3>Europe</h3><div class=\"sl-range\"><b>[\u00a3X\u2013\u00a3X]</b><span>Typical monthly salary</span></div><ul class=\"sl-top\"><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li></ul><ul class=\"sl-hl\"><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M7 3v2M11 3v2\"></path></svg></span><div><b>Caf\u00e9 culture</b><p>Plan lessons over coffee in a neighbourhood caf\u00e9.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 21V9l4-3 4 3 4-3 4 3v12zM10 21v-5h4v5\"></path></svg></span><div><b>Historic old towns</b><p>Live among cobbled streets, castles and centuries of history.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 4h12v11a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3zM6 10h12M9 21l2-3M15 21l-2-3\"></path></svg></span><div><b>Weekend city breaks</b><p>Cross a border by train for a new country most weekends.</p></div></li></ul><a href=\"#\" class=\"b-btn\" style=\"margin-top:auto\">Get the free Salary Guide <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a></div></article>\n<article class=\"{{c2.cls}}\" style=\"{{c2.style}}\" onClick=\"{{c2.pick}}\"><div class=\"sl-pic\" data-picture-slot>Photo: The Americas</div><div class=\"sl-info\"><h3>The Americas</h3><div class=\"sl-range\"><b>[\u00a3X\u2013\u00a3X]</b><span>Typical monthly salary</span></div><ul class=\"sl-top\"><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li></ul><ul class=\"sl-hl\"><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z\"></path></svg></span><div><b>Salsa nights</b><p>Learn to dance where the music was born.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 11h16a8 8 0 0 1-16 0zM8 7c0-1 1-2 1-3M12 7c0-1 1-2 1-3M16 7c0-1 1-2 1-3\"></path></svg></span><div><b>Street food</b><p>Tacos, arepas and empanadas on every corner.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 20l6-10 4 6 3-4 5 8z\"></path></svg></span><div><b>Mountains and coast</b><p>Swap the city for the Andes or the Caribbean on days off.</p></div></li></ul><a href=\"#\" class=\"b-btn\" style=\"margin-top:auto\">Get the free Salary Guide <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a></div></article>\n<article class=\"{{c3.cls}}\" style=\"{{c3.style}}\" onClick=\"{{c3.pick}}\"><div class=\"sl-pic\" data-picture-slot>Photo: Africa</div><div class=\"sl-info\"><h3>Africa</h3><div class=\"sl-range\"><b>[\u00a3X\u2013\u00a3X]</b><span>Typical monthly salary</span></div><ul class=\"sl-top\"><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li></ul><ul class=\"sl-hl\"><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 8h14l-1 13H6zM9 8a3 3 0 0 1 6 0\"></path></svg></span><div><b>Souks and medinas</b><p>Bargain for spices and crafts in winding old markets.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 4L3 20h18zM12 4v16\"></path></svg></span><div><b>Desert trips</b><p>Sleep under the stars at a Sahara camp.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M7 3v2M11 3v2\"></path></svg></span><div><b>Mint tea culture</b><p>Get to know people over glasses of sweet mint tea.</p></div></li></ul><a href=\"#\" class=\"b-btn\" style=\"margin-top:auto\">Get the free Salary Guide <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a></div></article>\n<article class=\"{{c4.cls}}\" style=\"{{c4.style}}\" onClick=\"{{c4.pick}}\"><div class=\"sl-pic\" data-picture-slot>Photo: Middle East</div><div class=\"sl-info\"><h3>Middle East</h3><div class=\"sl-range\"><b>[\u00a3X\u2013\u00a3X]</b><span>Typical monthly salary</span></div><ul class=\"sl-top\"><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li><li><span>[Country]</span><b>[\u00a3X]</b></li></ul><ul class=\"sl-hl\"><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 4L3 20h18zM12 4v16\"></path></svg></span><div><b>Desert camping</b><p>Spend cool winter nights camping among the dunes.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 21V9l4-3 4 3 4-3 4 3v12zM10 21v-5h4v5\"></path></svg></span><div><b>Souks and skylines</b><p>Old trading markets sit beside gleaming new towers.</p></div></li><li><span class=\"sl-ic\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 17c2 0 2-2 4.5-2S10 17 12 17s2.5-2 4.5-2S19 17 21 17M12 3v2M5.6 5.6l1.4 1.4M18.4 5.6L17 7M8 12a4 4 0 0 1 8 0\"></path></svg></span><div><b>Beach evenings</b><p>Warm seas and sunset walks after the school day.</p></div></li></ul><a href=\"#\" class=\"b-btn\" style=\"margin-top:auto\">Get the free Salary Guide <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"b-ico\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a></div></article>\n</div>\n</div>\n<div class=\"sl-nav\"><button type=\"button\" class=\"b-arrow b-arrow--white\" aria-label=\"Previous region\" onClick=\"{{prev}}\"><svg viewBox=\"0 0 24 24\" class=\"b-ico\" aria-hidden=\"true\"><path d=\"M19 12H5M11 6l-6 6 6 6\"></path></svg></button><button type=\"button\" class=\"b-arrow b-arrow--white\" aria-label=\"Next region\" onClick=\"{{next}}\"><svg viewBox=\"0 0 24 24\" class=\"b-ico\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></button></div>\n</section>",
  make: function (DCLogic) {
class Component extends DCLogic {
constructor(props) {
super(props);
this.state = { i: 0 };
}
renderVals() {
const names = ['Asia', 'Europe', 'The Americas', 'Africa', 'Middle East'];
const cur = this.state.i;
const go = (i) => this.setState({ i: (i + 5) % 5 });
const card = (i) => {
const d = (i - cur + 5) % 5;
const order = (d + 2) % 5;
return { cls: i === cur ? 'sl-card' : 'sl-card side', style: 'order:' + order, pick: () => go(i) };
};
return {
tabs: names.map((label, i) => ({ label, on: i === cur, cls: i === cur ? 'on' : '', pick: () => go(i) })),
c0: card(0), c1: card(1), c2: card(2), c3: card(3), c4: card(4),
prev: () => go(cur - 1), next: () => go(cur + 1)
};
}
}
return Component;
  }
};
