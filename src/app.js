// The page: reads the search box and filters, asks search.js, and draws what comes back.
// The page address (?q=…&state=…&status=…&company=…) is the single record of what's on screen,
// so refresh, Back and shared links all work the same way.

import { parseCompanies, STATE_CODES, STATUSES } from './data.js';
import { createSearch, ENDINGS, MAX_QUERY } from './search.js';
import { toWords } from './text.js';
import * as recent from './recent.js';

const $ = (id) => document.getElementById(id);
const ui = Object.fromEntries(
  ['query', 'state', 'status', 'notes', 'summary', 'total', 'reset', 'results', 'announce', 'details', 'recent', 'form', 'toolbar'].map((id) => [id, $(id)]),
);
const GROUP_PREVIEW = 5;

let companies = [];
let search = null;
let tooLong = false;
const openGroups = new Set(); // groups the user has opened
const fullGroups = new Set(); // groups where the user also pressed "Show all"

// ---------- Small helpers ----------

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const short = (text, max = 60) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);
const quote = (text) => `“${escape(short(text))}”`;
const andList = (items, word = 'and') => new Intl.ListFormat('en-IN', { type: word === 'or' ? 'disjunction' : 'conjunction' }).format(items);
const plural = (n) => `${n.toLocaleString('en-IN')} ${n === 1 ? 'company' : 'companies'}`;
const monthYear = (date) => `${date.slice(5, 7)}/${date.slice(0, 4)}`;
const longDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const statusTag = (status) => `<span class="status ${status.toLowerCase().replace(' ', '-')}">${escape(status)}</span>`;
const copyButton = (number) =>
  `<button type="button" class="copy" data-copy="${escape(number)}" aria-label="Copy company number ${escape(number)}">${icon('copy')}</button>`;

function rupees(amount) {
  const [size, unit] = amount >= 1e7 ? [1e7, 'crore'] : [1e5, 'lakh'];
  return `₹${(amount / size).toLocaleString('en-IN', { maximumFractionDigits: 2 })} ${unit}`;
}

const STATUS_MEANING = {
  Active: 'On the register as a live company.',
  'Under Liquidation': 'Being closed, with its assets sold to pay what it owes.',
  Amalgamated: 'Merged into another company.',
  'Strike Off': 'Removed from the official register.',
};

// ---------- Page address ----------

function readAddress() {
  const params = new URLSearchParams(location.search);
  ui.query.value = (params.get('q') ?? '').slice(0, MAX_QUERY);
  ui.state.value = params.get('state') in STATE_CODES ? params.get('state') : '';
  ui.status.value = STATUSES.includes(params.get('status')) ? params.get('status') : '';
}

function address(company) {
  const params = new URLSearchParams();
  if (ui.query.value.trim()) params.set('q', ui.query.value.trim());
  if (ui.state.value) params.set('state', ui.state.value);
  if (ui.status.value) params.set('status', ui.status.value);
  if (company) params.set('company', company);
  return `${location.pathname}${params.size ? `?${params}` : ''}`;
}

// ---------- Drawing the results ----------

function update() {
  $('clear-query').hidden = !ui.query.value;
  if (!search) return;
  const result = search(ui.query.value, { state: ui.state.value, status: ui.status.value });
  if (result.filtersReset) {
    ui.state.value = '';
    ui.status.value = '';
  }
  drawFilters(result.counts);
  drawSummary(result);
  drawResults(result);
  history.replaceState(history.state, '', address(new URLSearchParams(location.search).get('company')));
}

function drawFilters(counts) {
  const options = (all, names, tally) =>
    [`<option value="">${all}</option>`, ...names.map((n) => `<option value="${n}">${n}${tally ? ` (${tally[n]})` : ''}</option>`)].join('');
  for (const [select, all, names, key] of [
    [ui.state, 'All states', Object.keys(STATE_CODES), 'state'],
    [ui.status, 'All statuses', STATUSES, 'status'],
  ]) {
    const chosen = select.value;
    select.innerHTML = options(all, names, counts?.[key]);
    select.value = chosen;
    select.classList.toggle('on', Boolean(chosen));
  }
}

const noteText = {
  'too-long': () => `Only the first ${MAX_QUERY} characters are used.`,
  corrected: ({ text }) => `Showing search results for <strong>${andList([...new Set(text)].map(escape), 'or')}</strong>`,
  'two-states': ({ states }) => `You’ve picked more than one state: ${andList(states)}. Please keep only one.`,
  ignored: ({ words }) => {
    const more = words.length > 3 ? ' and other words' : '';
    return `Nothing matches ${andList(words.slice(0, 3).map(quote), 'or')}${more}, so we left ${words.length > 1 ? 'them' : 'it'} out.`;
  },
};

function drawSummary(result) {
  const notes = result.notes.map((n) => noteText[n.type](n));
  if (tooLong && !result.notes.some((n) => n.type === 'too-long')) notes.unshift(noteText['too-long']());
  if (result.filtersReset) notes.push('This number belongs to one company, so we cleared your filters to show it.');
  ui.notes.innerHTML = notes.map((n) => `<p>${n}</p>`).join('');

  // When nothing matched, the message below says so and has its own reset button,
  // so this line would only be an empty gap.
  ui.total.textContent = result.message ? '' : plural(result.companies.length);
  ui.reset.hidden = Boolean(result.message) || !(ui.query.value || ui.state.value || ui.status.value);
  ui.summary.hidden = Boolean(result.message) && !notes.length;

  // Wait for a pause in typing before a screen reader announces the count.
  clearTimeout(drawSummary.timer);
  const suggested = result.kind === 'suggest' ? ' Suggestions are listed.' : '';
  const spoken = result.message ? `${headline(result.message)}.${suggested}` : ui.total.textContent;
  drawSummary.timer = setTimeout(() => (ui.announce.textContent = [...ui.notes.children].map((p) => p.textContent).concat(spoken).join(' ')), 700);
}

function drawResults(result) {
  const parts = [];
  if (result.message) parts.push(message(result));
  if (result.companies.length) parts.push(table(result));
  ui.results.innerHTML = parts.join('');
}

/** Plain text: escape it before drawing. */
function headline(m) {
  const quote = (text) => `“${short(text)}”`;
  return {
    name: () => `No company called ${quote(m.query)}${m.where ?? ''}`,
    number: () => `No company has the number ${quote(m.number)}`,
    'number-typo': () => `No company has the number ${quote(m.number)}`,
    'number-filtered': () => `No company number like ${quote(m.number)} with these filters`,
    'no-letters': () => 'Type some letters or numbers to search',
    'other-script': () => 'Please type the name in English letters',
  }[m.type]();
}

function message({ kind, message: m }) {
  const title = `<h2>${escape(headline(m))}</h2>`;
  if (kind === 'suggest') {
    // A mistyped number already has "Did you mean?" as the heading of its suggestion.
    return `<div class="message"><div class="message-head">${title}<button type="button" class="link" data-reset>Reset</button></div>${m.type === 'number-typo' ? '' : '<p>Did you mean one of these?</p>'}</div>`;
  }
  const tips = {
    name: ['Check the spelling, or type only the first word of the name.', 'Try the company’s old name, in case it was renamed.', 'Search by company number if you have it.'],
    number: ['Check each character against your document. A full number has 21.', 'Try the last 6 digits only.', 'Search by the company’s name instead.'],
    'other-script': ['Names in this list are written in English, for example Manthan Logistics.', 'You can also search by company number.'],
    'no-letters': ['For example, Manthan Logistics or U16488TG1997PTC100685.'],
  }[m.type];
  return `<div class="message">${title}
    <ul>${tips.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="actions"><button type="button" class="button" data-reset>Show all companies</button></div></div>`;
}

function table({ kind, groups, highlight }) {
  // Several groups start closed, so that all of them are visible at once.
  const canClose = groups.length > 1;
  const isOpen = (group) => !canClose || openGroups.has(group.title);
  const body = groups.map((group) => {
    const count = group.companies.length;
    const isFull = (kind !== 'suggest' && !canClose) || fullGroups.has(group.title) || count <= GROUP_PREVIEW + 1;
    const shown = !isOpen(group) ? [] : isFull ? group.companies : group.companies.slice(0, GROUP_PREVIEW);
    const label = `${escape(group.title)}${count > 1 ? ` <span>${count}</span>` : ''}`;
    const title = canClose
      ? `<button type="button" data-group="${escape(group.title)}" aria-expanded="${isOpen(group)}">${icon('chevron')}<span class="label">${label}</span></button>`
      : label;
    const heading = group.title
      ? `<tr class="group${canClose ? ' can-close' : ''}" role="row"><th colspan="4" scope="colgroup" role="rowheader"><h2>${title}</h2></th></tr>`
      : '';
    const more = isFull || !isOpen(group)
      ? ''
      : `<tr class="more" role="row"><td colspan="4" role="cell"><button type="button" class="link" data-more="${escape(group.title)}">Show all ${group.companies.length}</button></td></tr>`;
    return `<tbody role="rowgroup">${heading}${shown.map((c) => row(c, highlight)).join('')}${more}</tbody>`;
  });
  // Roles are written out because the phone layout changes how the table is displayed.
  const columns = groups.some(isOpen) ? '' : ' class="sr-only"'; // no rows yet, so no column names
  return `<table role="table" aria-label="Companies">
    <thead role="rowgroup"${columns}><tr role="row"><th role="columnheader">Company</th><th role="columnheader" class="col-state">State</th>
    <th role="columnheader" class="col-date">Registered</th><th role="columnheader" class="col-status">Status</th></tr></thead>
    ${body.join('')}</table>`;
}

function row(c, highlight) {
  return `<tr class="row" role="row" data-company="${escape(c.number)}">
    <td role="cell"><button type="button" class="name" aria-haspopup="dialog">${marked(c.name, highlight)}</button>
      ${c.oldName ? `<div class="former">Formerly ${marked(c.oldName, highlight)}</div>` : ''}
      <div class="number"><span>${highlightNumber(c.number, highlight)}</span>${copyButton(c.number)}</div></td>
    <td role="cell"><span class="state-full">${escape(c.state)}</span><abbr class="state-short" title="${escape(c.state)}">${STATE_CODES[c.state]}</abbr></td>
    <td role="cell">${monthYear(c.incorporated)}</td>
    <td role="cell" class="status-cell">${statusTag(c.status)}</td></tr>`;
}

function marked(name, highlight) {
  // "Private Limited" alone is no reason to mark a name when the search had real words too.
  const isEnding = (word) => ENDINGS.has(word);
  const matched = toWords(name).filter((w) => highlight.includes(w));
  if (matched.every(isEnding) && !highlight.every(isEnding)) return escape(name);
  return name
    .split(' ')
    .map((word) => (toWords(word).some((w) => highlight.includes(w)) ? `<mark>${escape(word)}</mark>` : escape(word)))
    .join(' ');
}

function highlightNumber(number, highlight) {
  const part = highlight.find((h) => number.includes(h) && h.length < number.length);
  return part ? escape(number).replace(part, `<mark>${escape(part)}</mark>`) : escape(number);
}

// ---------- Company popup ----------

function drawDetails(c) {
  const key = toWords(c.name).join(' ');
  const twins = companies.filter((o) => o !== c && toWords(o.name).join(' ') === key);
  const facts = [
    ['Company number', `<span class="number">${escape(c.number)} ${copyButton(c.number)}</span>`],
    ['Status', `${statusTag(c.status)}<small>${STATUS_MEANING[c.status]}</small>`],
    ['State', escape(c.state)],
    ['Registered on', longDate(c.incorporated)],
    ['Company type', c.number.slice(12, 15) === 'PLC' ? 'Public limited company' : 'Private limited company'],
    ['Paid-up capital', `${rupees(c.capital)}<small>₹${c.capital.toLocaleString('en-IN')} paid in by shareholders</small>`],
  ];
  ui.details.innerHTML = `
    <div class="details-head"><div><h2 id="details-name">${escape(c.name)}</h2>
      ${c.oldName ? `<p class="former">Formerly ${escape(c.oldName)}</p>` : ''}</div>
      <button type="button" class="icon-button" data-close aria-label="Close">${icon('close')}</button></div>
    <div class="details-body"><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${twins.length ? `<section class="twins"><h3>${twins.length === 1 ? 'Another company has' : `${twins.length} other companies have`} this name</h3><ul>${twins
        .map((t) => `<li><button type="button" data-company="${escape(t.number)}"><strong>${escape(t.state)}, ${monthYear(t.incorporated)}</strong><small>${escape(t.number)}</small>${statusTag(t.status)}</button></li>`)
        .join('')}</ul></section>` : ''}</div>`;
}

/** Shows or hides the popup so that it matches the page address. */
function syncDetails() {
  const number = new URLSearchParams(location.search).get('company');
  const company = companies.find((c) => c.number === number);
  if (!company) {
    if (ui.details.open) ui.details.close();
    return;
  }
  drawDetails(company);
  if (!ui.details.open) ui.details.showModal();
  ui.details.scrollTop = 0;
}

function openCompany(number) {
  if (ui.details.open) history.replaceState(history.state, '', address(number));
  else history.pushState({ popup: true }, '', address(number)); // so Back closes it
  remember();
  syncDetails();
}

let goingBack = false; // Back takes a moment, so a second Esc must not go back twice

function closeCompany() {
  if (goingBack) return;
  if (history.state?.popup) {
    goingBack = true;
    history.back();
  } else {
    history.replaceState(null, '', address());
    syncDetails();
  }
}

// ---------- Recent searches ----------

function remember() {
  if (search && ui.query.value.trim() && search(ui.query.value).kind !== 'none') recent.add(ui.query.value.trim());
}

function toggleRecent() {
  const items = recent.list();
  const show = document.activeElement === ui.query && !ui.query.value && items.length > 0;
  ui.recent.hidden = !show;
  if (!show) return;
  ui.recent.innerHTML = `<div class="recent-head"><span>Recent searches on this device</span><button type="button" class="link" data-clear-recent>Clear</button></div>
    <ul>${items.map((q) => `<li><button type="button" data-recent="${escape(q)}">${icon('clock')}<span>${escape(q)}</span></button></li>`).join('')}</ul>`;
}

// ---------- Events ----------

function closeGroups() {
  openGroups.clear();
  fullGroups.clear();
}

function setQuery(text) {
  ui.query.value = text;
  tooLong = false;
  closeGroups();
  update();
}

function reset() {
  ui.state.value = '';
  ui.status.value = '';
  setQuery('');
  ui.query.focus({ preventScroll: true });
  toggleRecent();
}

async function copy(button) {
  let copied = true;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
  } catch {
    copied = false;
  }
  const before = button.innerHTML;
  if (button.classList.contains('done')) return;
  button.innerHTML = copied ? `${icon('check')}Copied` : 'Select the number to copy it';
  button.classList.toggle('done', copied);
  ui.announce.textContent = copied ? 'Company number copied' : 'Could not copy';
  setTimeout(() => {
    button.innerHTML = before;
    button.classList.remove('done');
  }, 1600);
}

ui.query.addEventListener('input', () => {
  tooLong = ui.query.value.length > MAX_QUERY;
  if (tooLong) ui.query.value = ui.query.value.slice(0, MAX_QUERY);
  closeGroups();
  update();
  toggleRecent();
});
ui.query.addEventListener('focus', toggleRecent);
ui.query.addEventListener('click', toggleRecent);
ui.query.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') ui.recent.hidden = true;
});
$('searchbox').addEventListener('focusout', (e) => {
  if (!e.currentTarget.contains(e.relatedTarget)) ui.recent.hidden = true;
});
$('searchbox').addEventListener('mousedown', (e) => {
  if (e.target.closest('button')) e.preventDefault(); // keep focus in the box while a button is pressed
});
ui.form.addEventListener('submit', (e) => {
  e.preventDefault();
  remember();
  if (matchMedia('(pointer: coarse)').matches) ui.query.blur(); // puts the phone keyboard away
});
for (const select of [ui.state, ui.status]) {
  select.addEventListener('change', () => {
    closeGroups();
    update();
  });
}
window.addEventListener('popstate', () => {
  goingBack = false;
  const onScreen = () => [ui.query.value.trim(), ui.state.value, ui.status.value].join('|');
  const before = onScreen();
  readAddress();
  if (onScreen() !== before) update(); // redrawing would lose the keyboard position
  syncDetails();
});
ui.details.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeCompany();
});

ui.details.addEventListener('close', () => {
  // A second Esc closes the popup without asking, so bring the address back in line.
  if (new URLSearchParams(location.search).has('company')) closeCompany();
});

document.addEventListener('click', (e) => {
  const hit = (selector) => e.target.closest(selector);
  let el;
  if ((el = hit('[data-copy]'))) copy(el);
  else if (e.target === ui.details || hit('[data-close]')) closeCompany();
  else if ((el = hit('[data-company]'))) {
    if (!String(getSelection())) openCompany(el.dataset.company); // don't open while selecting text
  } else if ((el = hit('[data-more]'))) {
    fullGroups.add(el.dataset.more);
    update();
  } else if ((el = hit('[data-group]'))) {
    const title = el.dataset.group;
    if (!openGroups.delete(title)) openGroups.add(title);
    update();
    // The list was redrawn: put the keyboard back on the same heading.
    [...ui.results.querySelectorAll('[data-group]')].find((b) => b.dataset.group === title)?.focus({ preventScroll: true });
  } else if ((el = hit('[data-recent]'))) {
    setQuery(el.dataset.recent);
    ui.recent.hidden = true;
  } else if (hit('[data-clear-recent]')) {
    recent.clear();
    toggleRecent();
  } else if (hit('#clear-query')) {
    setQuery('');
    ui.query.focus();
    toggleRecent();
  } else if (hit('#reset, [data-reset]')) reset();
  else if (hit('[data-retry]')) load();
});

new ResizeObserver(() => {
  document.documentElement.style.setProperty('--toolbar-height', `${ui.toolbar.offsetHeight}px`);
}).observe(ui.toolbar);

// ---------- Start ----------

async function load() {
  ui.results.innerHTML = '<div class="skeleton"></div>'.repeat(8);
  ui.total.textContent = 'Loading the company list…';
  try {
    const response = await fetch('data/companies.csv');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    companies = parseCompanies(await response.text());
    search = createSearch(companies);
  } catch (error) {
    console.error(error);
    ui.total.textContent = '';
    ui.results.innerHTML = `<div class="message" role="alert"><h2>The company list didn’t load</h2>
      <p>This doesn’t mean the company is missing. Check your connection and try again.</p>
      <div class="actions"><button type="button" class="button" data-retry>Try again</button></div></div>`;
    return;
  }
  update();
  syncDetails();
}

drawFilters(null);
readAddress();
load();
