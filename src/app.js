// The page: reads the search box and filters, asks search.js, and draws what comes back.
// The page address (?q=…&state=…&status=…&company=…) is the single record of what's on screen,
// so refresh, Back and shared links all work the same way.

import { parseCompanies, STATE_CODES, STATUSES } from './data.js';
import { createSearch, ENDINGS, MAX_QUERY } from './search.js';
import { dateText, titleCase, toWords } from './text.js';
import * as recent from './recent.js';

const $ = (id) => document.getElementById(id);
const ui = Object.fromEntries(
  ['query', 'state', 'status', 'notes', 'total', 'reset', 'results', 'announce', 'details', 'recent', 'form', 'panel', 'searchbar'].map((id) => [id, $(id)]),
);
const GROUP_PREVIEW = 5;
const OPEN_GROUP_PREVIEW = 3; // shorter, so the headings below a group that starts open stay in view
const TITLE = document.title;
const wide = matchMedia('(min-width: 64rem)'); // room for the details beside the list; must match styles.css

let companies = [];
let search = null;
let tooLong = false;
const toggledGroups = new Set(); // groups the user has opened, or closed if they start open
const fullGroups = new Set(); // groups where the user also pressed "Show all"
let searchDone = false; // the search was used, so the next one gets its own step in Back

// ---------- Small helpers ----------

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const short = (text, max = 60) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);
const quote = (text) => `“${escape(short(text))}”`;
const andList = (items, word = 'and') => new Intl.ListFormat('en-IN', { type: word === 'or' ? 'disjunction' : 'conjunction' }).format(items);
const plural = (n) => `${n.toLocaleString('en-IN')} ${n === 1 ? 'company' : 'companies'}`;
const monthYear = (date) => `${date.slice(5, 7)}/${date.slice(0, 4)}`;
const applyButton = (label, change) =>
  ` <button type="button" class="link" data-apply="${escape(JSON.stringify(change))}">${escape(label)}</button>`;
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

function update({ fromHistory = false, newSearch = false } = {}) {
  $('clear-query').hidden = !ui.query.value;
  $('search-icon').toggleAttribute('hidden', Boolean(ui.query.value));
  fitQuery();
  if (!search) return;
  const result = search(ui.query.value, { state: ui.state.value, status: ui.status.value });
  if (result.filtersReset) {
    ui.state.value = '';
    ui.status.value = '';
  }
  drawFilters(result.counts, result.notes);
  drawSummary(result);
  drawResults(result);
  let company = new URLSearchParams(location.search).get('company');
  const left = newSearch && company && !result.companies.some((c) => c.number === company);
  if (left) company = null; // the open company isn't in the new list, so its details would mislead
  const next = address(company);
  if (searchDone && !fromHistory && next !== location.pathname + location.search) {
    history.pushState(null, '', next); // Back returns to the search that was used
    searchDone = false;
  } else {
    history.replaceState(left ? null : history.state, '', next);
  }
  if (left) syncDetails();
  else if (!company) nameTab();
  markOpen();
}

/** The search box grows with a long name, so the whole of it can be read. */
function fitQuery() {
  ui.query.style.height = 'auto';
  ui.query.style.height = `${ui.query.scrollHeight}px`;
}

/** Tells browser tabs, bookmarks and history entries apart. */
function nameTab(company) {
  const what = company?.name ?? ui.query.value.trim();
  document.title = what ? `${short(what)} | ${TITLE}` : TITLE;
}

function drawFilters(counts, notes = []) {
  const options = (all, names, tally) =>
    [`<option value="">${all}</option>`, ...names.map((n) => `<option value="${n}">${n}${tally ? ` (${tally[n]})` : ''}</option>`)].join('');
  for (const [select, all, names, key] of [
    [ui.state, 'All states', Object.keys(STATE_CODES), 'state'],
    [ui.status, 'All statuses', STATUSES, 'status'],
  ]) {
    const chosen = select.value;
    select.innerHTML = options(all, names, counts?.[key]);
    select.value = chosen;
    // A filter that lost to a typed word isn't in use, so it doesn't look switched on.
    select.classList.toggle('on', Boolean(chosen) && !notes.some((n) => n.type === 'conflict' && n.field === key));
  }
}

const noteText = {
  'too-long': () => `Only the first ${MAX_QUERY} characters are used.`,
  corrected: ({ text }) => `Showing search results for <strong>${andList([...new Set(text)].map(escape), 'or')}</strong>`,
  'two-choices': ({ field, choices }) => `You typed more than one ${field}: ${andList(choices)}. Please keep only one.`,
  conflict: ({ field, typed, picked, query }) =>
    `You typed ${typed}, but the ${field} filter says ${picked}. Showing <strong>${typed}</strong>.${applyButton(`Show ${picked} instead`, { query })}`,
  'half-date': () => 'Finish the date as month and year, such as 10/1997, to search by it.',
  narrowed: ({ states, statuses, dates, except }) => {
    const parts = [
      states.length && `in <strong>${andList(states, 'or')}</strong>`,
      dates.length && `registered ${dates.some((d) => d.length > 7) ? 'on' : 'in'} <strong>${andList(dates.map(dateText), 'or')}</strong>`,
      statuses.length && `with status <strong>${andList(statuses, 'or')}</strong>`,
      except.length && `that are <strong>not ${except.map((e) => (e in STATE_CODES ? `in ${e}` : e)).join(' or ')}</strong>`,
    ].filter(Boolean);
    return `Showing only companies ${parts.join(', ')}`;
  },
  city: ({ city, state, inState, query }) => {
    const start = `This list has states, not cities, so we left out “${city}”.`;
    if (inState === null) return start;
    if (!inState) return `${start} It is in ${state}, and none of these companies are.`;
    return `${start} It is in ${state}.${applyButton(`Show ${inState} in ${state}`, { query, state })}`;
  },
  'number-extra': ({ number, length }) =>
    `You typed ${length} characters, but a company number has 21. Showing <strong>${escape(number)}</strong>.`,
  'number-letters': ({ number }) => `We read some letters as digits, such as O as 0. Showing <strong>${escape(number)}</strong>.`,
  ignored: ({ words }) => {
    const more = words.length > 3 ? ' and other words' : '';
    return `Nothing matches ${andList(words.slice(0, 3).map(quote), 'or')}${more}, so we left ${words.length > 1 ? 'them' : 'it'} out.`;
  },
};

function drawSummary(result) {
  const notes = result.notes.map((n) => noteText[n.type](n));
  if (tooLong && !result.notes.some((n) => n.type === 'too-long')) notes.unshift(noteText['too-long']());
  if (result.filtersReset) {
    notes.push(
      result.kind === 'suggest'
        ? 'The closest number is outside your filters, so we cleared them.'
        : 'Your filters hid a company with this number, so we cleared them.',
    );
  }
  const typedStatus = result.notes.find((n) => (n.type === 'conflict' && n.field === 'status') || n.statuses?.length === 1);
  const status = typedStatus ? (typedStatus.typed ?? typedStatus.statuses[0]) : ui.status.value;
  if (STATUS_MEANING[status] && !result.message) notes.push(`<strong>${status}:</strong> ${STATUS_MEANING[status]}`);
  ui.notes.innerHTML = notes.map((n) => `<p>${n}</p>`).join('');

  // When nothing matched, the message below says so and has its own reset button,
  // so this line would only be an empty gap.
  ui.total.textContent = result.message ? '' : plural(result.companies.length);
  ui.reset.hidden = Boolean(result.message) || !(ui.query.value || ui.state.value || ui.status.value);
  $('total-bar').hidden = Boolean(result.message);
  ui.notes.hidden = !notes.length;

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
  const html = parts.join('');
  if (html === drawResults.last) return; // "Private Lim" and "Private Limi" give the same rows
  drawResults.last = html;
  ui.results.innerHTML = html;
}

/** Plain text: escape it before drawing. */
function headline(m) {
  const quote = (text) => `“${short(text)}”`;
  return {
    name: () => `No company${m.query ? ` called ${quote(m.query)}` : ''}${m.where ?? ' in this list'}`,
    'name-number': () => `No company${m.name ? ` called ${quote(m.name)}` : ''}${m.where} has the number ${quote(m.number)}`,
    city: () => 'This list has states, not cities',
    place: () => `No companies in ${quote(m.place)} in this list`,
    number: () => `No company has the number ${quote(m.number)}`,
    'number-typo': () => `No company has the number ${quote(m.number)}`,
    'number-filtered': () => `No company number like ${quote(m.number)} with these filters`,
    'no-letters': () => 'Type some letters or numbers to search',
    'other-script': () => 'Please type the name in English letters',
  }[m.type]();
}

function message({ kind, message: m, companies: found, differences }) {
  const clear = '<button type="button" class="link" data-reset>Clear search and filters</button>';
  if (m.type === 'number-typo') {
    const typedMarks = Object.values(differences).flatMap((d) => d.typed);
    return `<div class="message"><div class="message-head"><div><h2>No company has this number</h2>
      <p class="typed-number">${markCharacters(m.number, typedMarks)}</p></div>${clear}</div>
      <p>Did you mean ${found.length === 1 ? 'this company' : 'one of these'}?</p></div>`;
  }
  const title = `<h2>${escape(headline(m))}</h2>`;
  if (kind === 'suggest') {
    return `<div class="message"><div class="message-head">${title}${clear}</div><p>Did you mean one of these?</p></div>`;
  }
  const tips = {
    name: ['Check the spelling, or type only the first word of the name.', 'Try the company’s old name, in case it was renamed.', 'Search by company number if you have it.'],
    number: ['Check each character against your document. A full number has 21.', 'Try the last 6 digits only.', 'Search by the company’s name instead.'],
    'other-script': ['Names in this list are written in English, for example Manthan Logistics.', 'You can also search by company number.'],
    'no-letters': ['For example, Manthan Logistics or U16488TG1997PTC100685.'],
    place: [`This list covers ${andList(Object.keys(STATE_CODES))}.`, 'Check the spelling, or choose a state from the list above.'],
    city: [`${m.city} is in ${m.state}.`, 'A company’s registered office can be in a different state from where it works.'],
  }[m.type];
  const showState = m.type === 'city'
    ? `<button type="button" class="button" data-apply="${escape(JSON.stringify({ query: '', state: m.state }))}">Show companies in ${m.state}</button>`
    : '';
  return `<div class="message">${title}
    <ul>${tips.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="actions">${showState}<button type="button" class="button${showState ? ' quiet' : ''}" data-reset>Clear search and filters</button></div></div>`;
}

function table({ kind, groups, highlight, differences }) {
  // Several groups start closed, so that all of them are visible at once. The exception is a
  // group that matches the full name: it is the likeliest answer, so its first rows show.
  const canClose = groups.length > 1 && !groups[0].fixed;
  const isOpen = (group) => !canClose || Boolean(group.open) !== toggledGroups.has(group.title);
  // Under "exactly this name" every word matches, so marking them all would mark nothing.
  const isExact = (group) => group.fixed && group === groups[0];
  const body = groups.map((group) => {
    const count = group.companies.length;
    const preview = canClose && group.open ? OPEN_GROUP_PREVIEW : GROUP_PREVIEW;
    const isFull = (kind !== 'suggest' && !canClose) || fullGroups.has(group.title) || count <= preview + 1;
    const shown = !isOpen(group) ? [] : isFull ? group.companies : group.companies.slice(0, preview);
    const label = `${escape(group.title)}${count > 1 && !group.fixed ? ` <span>${count}</span>` : ''}`;
    const title = canClose
      ? `<button type="button" data-group="${escape(group.title)}" aria-expanded="${isOpen(group)}">${icon('chevron')}<span class="label">${label}</span></button>`
      : label;
    const heading = group.title
      ? `<tr class="group${canClose ? ' can-close' : ''}" role="row"><th colspan="4" scope="colgroup" role="rowheader"><h2>${title}</h2></th></tr>`
      : '';
    const more = isFull || !isOpen(group)
      ? ''
      : `<tr class="more" role="row"><td colspan="4" role="cell"><button type="button" class="link" data-more="${escape(group.title)}">Show all ${group.companies.length}</button></td></tr>`;
    return `<tbody role="rowgroup">${heading}${shown.map((c) => row(c, isExact(group) ? [] : highlight, differences[c.number])).join('')}${more}</tbody>`;
  });
  // Roles are written out because the phone layout changes how the table is displayed.
  const columns = groups.some(isOpen) ? '' : ' class="sr-only"'; // no rows yet, so no column names
  return `<table role="table" aria-label="Companies">
    <thead role="rowgroup"${columns}><tr role="row"><th role="columnheader">Company</th><th role="columnheader" class="col-state">State</th>
    <th role="columnheader" class="col-date">Registered</th><th role="columnheader" class="col-status">Status</th></tr></thead>
    ${body.join('')}</table>`;
}

function row(c, highlight, difference) {
  const number = difference ? markCharacters(c.number, difference.actual) : highlightNumber(c.number, highlight);
  return `<tr class="row" role="row" data-company="${escape(c.number)}">
    <td role="cell"><button type="button" class="name" aria-haspopup="dialog">${marked(c.name, highlight)}</button>
      ${c.oldName ? `<div class="former">Formerly ${marked(c.oldName, highlight)}</div>` : ''}
      <div class="number"><span>${number}</span>${copyButton(c.number)}</div>
      ${difference ? `<div class="difference">${differenceText(difference)}</div>` : ''}</td>
    <td role="cell" class="state-cell">${escape(c.state)}</td>
    <td role="cell" class="date-cell">${monthYear(c.incorporated)}</td>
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

const markCharacters = (text, positions) =>
  [...text].map((c, i) => (positions.includes(i) ? `<mark>${escape(c)}</mark>` : escape(c))).join('');

function differenceText({ different, missing, extra, swapped }) {
  const parts = [
    different && `${different} ${different === 1 ? 'character is' : 'characters are'} different`,
    missing && `${missing} ${missing === 1 ? 'character was' : 'characters were'} missing`,
    extra && `${extra} extra ${extra === 1 ? 'character was' : 'characters were'} typed`,
    swapped && `${swapped * 2} characters were swapped`,
  ].filter(Boolean);
  return titleCase(andList(parts));
}

// ---------- Company popup ----------

function drawDetails(c) {
  const key = toWords(c.name).join(' ');
  const twins = companies.filter((o) => o !== c && toWords(o.name).join(' ') === key);
  const facts = [
    ['Company number', `<span class="number"><span data-number>${escape(c.number)}</span>${copyButton(c.number)}</span>`],
    ['Status', `${statusTag(c.status)} <small>${STATUS_MEANING[c.status]}</small>`],
    ['State', escape(c.state)],
    ['Registered on', longDate(c.incorporated)],
    ['Company type', c.number.slice(12, 15) === 'PLC' ? 'Public limited' : 'Private limited'],
    ['Paid-up capital', `${rupees(c.capital)} <small>Paid in by shareholders.</small>`],
  ];
  $('details-content').innerHTML = `
    <div class="details-head"><div>${history.state?.previous ? `<button type="button" class="link previous" data-previous>${icon('back')}Previous company</button>` : ''}
      <h2 id="details-name" tabindex="-1" autofocus>${escape(c.name)}</h2>
      ${c.oldName ? `<p class="former">Formerly ${escape(c.oldName)}</p>` : ''}</div>
      <button type="button" class="icon-button" data-close aria-label="Close">${icon('close')}</button></div>
    <div class="details-body"><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <button type="button" class="button copy-both" data-copy="${escape(`${c.name}, ${c.number}`)}" data-what="Name and number">${icon('copy')}Copy name and number</button>
      ${twins.length ? `<section class="twins"><h3>${twins.length === 1 ? 'Another company has' : `${twins.length} other companies have`} this name</h3><ul>${twins
        .map((t) => `<li><button type="button" data-company="${escape(t.number)}"><strong>${escape(t.state)}, ${monthYear(t.incorporated)}</strong>${statusTag(t.status)}${t.oldName ? `<small>Formerly ${escape(t.oldName)}</small>` : ''}<small>${escape(t.number)}</small></button></li>`)
        .join('')}</ul></section>` : ''}</div>`;
}

/** Shows or hides the details so that they match the page address: beside the list, or over it on a small screen. */
function syncDetails() {
  const number = new URLSearchParams(location.search).get('company');
  const company = companies.find((c) => c.number === number);
  const wasIn = ui.details.contains(document.activeElement);
  const last = ui.details.dataset.shown;
  if (!company) {
    if (ui.details.open) keepInPlace(last, () => ui.details.close());
    delete ui.details.dataset.shown;
    markOpen();
    if (wasIn) rowOf(last)?.querySelector('.name').focus({ preventScroll: true });
    nameTab();
    return;
  }
  drawDetails(company);
  ui.details.dataset.shown = company.number;
  nameTab(company);
  if (ui.details.open) $('details-name').focus({ preventScroll: true }); // the content was replaced, so say what it is now
  else keepInPlace(company.number, showDetails);
  markOpen();
  ui.details.scrollTop = 0;
}

function showDetails() {
  $('shell').classList.toggle('beside', wide.matches);
  if (wide.matches) ui.details.show();
  else ui.details.showModal();
}

const rowOf = (number) => ui.results.querySelector(`.row[data-company="${number}"]`);
const isOver = () => ui.details.matches(':modal');

/** The list gets narrower or wider, so its rows move. Keep the chosen one where it was on the screen. */
function keepInPlace(number, change) {
  const before = rowOf(number)?.getBoundingClientRect().top;
  change();
  if (!ui.details.open) $('shell').classList.remove('beside');
  if (before === undefined || before < 0 || before > innerHeight) return;
  window.scrollBy({ top: rowOf(number).getBoundingClientRect().top - before, behavior: 'instant' });
}

/** Marks the row whose details are open. */
function markOpen() {
  const number = ui.details.dataset.shown;
  for (const row of ui.results.querySelectorAll('.row')) {
    const isThis = row.dataset.company === number;
    row.classList.toggle('open', isThis);
    if (isThis) row.querySelector('.name').setAttribute('aria-current', 'true');
    else row.querySelector('.name').removeAttribute('aria-current');
  }
}

function openCompany(number, fromDetails) {
  if (number === ui.details.dataset.shown) return;
  if (ui.details.open && !fromDetails) {
    // Going down the list with the details beside it: one step, so Back closes them.
    history.replaceState(history.state && { ...history.state, previous: false }, '', address(number));
  } else {
    // Back returns to the previous company if there was one, and otherwise closes the details.
    // `popup` counts the steps, so that closing can undo them all at once.
    history.pushState({ popup: (history.state?.popup ?? 0) + 1, previous: ui.details.open }, '', address(number));
  }
  remember();
  syncDetails();
}

let goingBack = false; // Back takes a moment, so a second Esc must not go back twice

function closeCompany() {
  if (goingBack) return;
  if (history.state?.popup) {
    goingBack = true;
    history.go(-history.state.popup);
  } else {
    history.replaceState(null, '', address());
    syncDetails();
  }
}

// ---------- Recent searches ----------

function remember() {
  searchDone = true;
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
  toggledGroups.clear();
  fullGroups.clear();
}

function setQuery(text) {
  ui.query.value = text;
  tooLong = false;
  searchAgain();
}

/** Draws a new search. The page stays where it was, so offer a way up when the best matches are out of view. */
function searchAgain() {
  closeGroups();
  update({ newSearch: true });
  const found = ui.results.querySelector('.row, .group');
  $('to-best').lastElementChild.textContent = ui.results.querySelector('.message') ? 'Suggestions above' : 'Best matches above';
  $('to-best').hidden = !found || !resultsStartHidden();
}

const resultsStartHidden = () => ui.results.getBoundingClientRect().top < stickyHeight() - 1;

function showBest() {
  $('to-best').hidden = true;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ui.results.focus({ preventScroll: true });
  window.scrollTo({ top: scrollY + ui.results.getBoundingClientRect().top - stickyHeight(), behavior: calm ? 'auto' : 'smooth' });
}

/** For buttons that change part of the search, such as "Show Kerala instead". */
function apply({ query, state }) {
  if (state !== undefined) ui.state.value = state;
  setQuery(query);
  ui.results.focus({ preventScroll: true });
}

function reset() {
  ui.state.value = '';
  ui.status.value = '';
  setQuery('');
  ui.query.focus({ preventScroll: true });
  toggleRecent();
}

async function copy(button) {
  if (button.dataset.busy) return;
  const text = button.dataset.copy;
  let copied = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    copied = copyTheOldWay(text, button);
  }
  if (!isOver()) remember();

  const before = button.innerHTML;
  const label = button.getAttribute('aria-label');
  button.dataset.busy = 'true';
  button.removeAttribute('aria-label'); // so the button is called "Copied" while it says so
  button.innerHTML = copied ? `${icon('check')}Copied` : 'Couldn’t copy';
  button.classList.toggle('done', copied);
  if (!copied) selectNumber(button);
  announce(copied ? `${button.dataset.what ?? 'Company number'} copied` : 'Couldn’t copy. The company number is selected, so you can copy it yourself.');

  const restore = () => {
    button.innerHTML = before;
    if (label) button.setAttribute('aria-label', label);
    button.classList.remove('done');
    delete button.dataset.busy;
  };
  // A failure stays until the user does something else, because there is something to do about it.
  if (copied) setTimeout(restore, 1600);
  else setTimeout(() => document.addEventListener('pointerdown', restore, { once: true }));
}

/** For browsers that block the clipboard. */
function copyTheOldWay(text, button) {
  const box = document.createElement('textarea');
  box.value = text;
  box.className = 'sr-only';
  (button.closest('dialog') ?? document.body).append(box);
  box.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    // Reported by the caller.
  }
  box.remove();
  button.focus({ preventScroll: true });
  return copied;
}

function selectNumber(button) {
  const number = button.closest('.number, .details-body')?.querySelector('[data-number], span');
  if (number) getSelection().selectAllChildren(number);
}

/** Text outside an open popup is hidden from screen readers, so the popup has its own line. */
function announce(text) {
  const line = isOver() ? $('details-announce') : ui.announce;
  line.textContent = '';
  setTimeout(() => (line.textContent = text), 50);
}

ui.query.addEventListener('input', () => {
  if (/[\r\n]/.test(ui.query.value)) ui.query.value = ui.query.value.replace(/\s*[\r\n]+\s*/g, ' '); // pasted over several lines
  tooLong = ui.query.value.length > MAX_QUERY;
  if (tooLong) ui.query.value = ui.query.value.slice(0, MAX_QUERY);
  searchAgain();
  toggleRecent();
});
ui.query.addEventListener('focus', toggleRecent);
ui.query.addEventListener('click', toggleRecent);
ui.query.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !ui.recent.hidden) {
    ui.recent.hidden = true;
    e.stopPropagation(); // the first Esc is for the list of searches, not the details
  }
  if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault(); // the box can wrap, but a search is one line
    ui.form.requestSubmit();
  }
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
  select.addEventListener('change', searchAgain);
}
window.addEventListener('popstate', () => {
  // The popup may have been opened from a link, leaving no step without a company to go back to.
  if (goingBack && new URLSearchParams(location.search).has('company')) history.replaceState(null, '', address());
  goingBack = false;
  const onScreen = () => [ui.query.value.trim(), ui.state.value, ui.status.value].join('|');
  const before = onScreen();
  readAddress();
  if (onScreen() !== before) {
    closeGroups();
    update({ fromHistory: true }); // only when needed: redrawing loses the keyboard position
  }
  $('to-best').hidden = true;
  searchDone = true;
  syncDetails();
});
ui.details.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeCompany();
});

ui.details.addEventListener('close', () => {
  // A second Esc closes the popup without asking, so bring the address back in line.
  if (!ui.details.open && new URLSearchParams(location.search).has('company')) closeCompany();
});

// The window was resized or the tablet turned: move the open details beside or over the list.
function fitDetails() {
  if (!ui.details.open || isOver() !== wide.matches) return;
  ui.details.close();
  showDetails();
}

document.addEventListener('click', (e) => {
  const hit = (selector) => e.target.closest(selector);
  let el;
  if ((el = hit('[data-copy]'))) copy(el);
  else if ((e.target === ui.details && isOver()) || hit('[data-close]')) closeCompany();
  else if ((el = hit('[data-company]'))) {
    if (!String(getSelection())) openCompany(el.dataset.company, ui.details.contains(el)); // don't open while selecting text
  } else if ((el = hit('[data-more]'))) {
    const at = [...ui.results.querySelectorAll('.name, [data-more]')].indexOf(el);
    fullGroups.add(el.dataset.more);
    update();
    ui.results.querySelectorAll('.name, [data-more]')[at]?.focus({ preventScroll: true }); // the first new company
  } else if ((el = hit('[data-group]'))) {
    const title = el.dataset.group;
    if (!toggledGroups.delete(title)) toggledGroups.add(title);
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
  } else if ((el = hit('[data-apply]'))) apply(JSON.parse(el.dataset.apply));
  else if (hit('#to-best')) showBest();
  else if (hit('[data-previous]')) history.back();
  else if (hit('#reset, [data-reset]')) reset();
  else if (hit('[data-retry]')) load();
});

// Up and Down move through the results or recent searches, and / jumps to the search box.
document.addEventListener('keydown', (e) => {
  if (isOver() || e.ctrlKey || e.metaKey || e.altKey) return;
  const at = document.activeElement;
  if (e.key === 'Escape' && ui.details.open) closeCompany();
  if (e.key === '/' && !at.matches('input, select, textarea')) {
    e.preventDefault();
    ui.query.focus({ preventScroll: true });
    ui.query.select();
  }
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  // In a long search that wraps, Up and Down first move within the box.
  if (at === ui.query && ui.query.value && e.key === 'ArrowDown' && ui.query.selectionEnd < ui.query.value.length) return;
  // With details open beside the list, Up and Down go on from the company they belong to.
  const inDetails = at.id === 'details-name' && rowOf(ui.details.dataset.shown);
  const inResults = ui.results.contains(at) || inDetails;
  if (at !== ui.query && !inResults && !ui.recent.contains(at)) return;
  const stops = ui.recent.hidden
    ? [...ui.results.querySelectorAll('.name, [data-group], [data-more]')]
    : [...ui.recent.querySelectorAll('[data-recent]')];
  const row = inDetails || at.closest('.row');
  const current = stops.indexOf(row?.querySelector('.name') ?? at);
  if (current < 0 && e.key === 'ArrowUp') return;
  e.preventDefault();
  if (e.key === 'ArrowDown') stops[current + 1]?.focus();
  else if (current > 0) stops[current - 1].focus();
  else ui.query.focus({ preventScroll: true });
});

// ---------- What stays in view while scrolling ----------

// A tablet or small laptop keeps the blue bar, a phone only the search box and the count. On a wide
// screen the blue panel is beside the list, so it covers nothing. A very short screen keeps nothing.
const stickyParts = [ui.panel, ui.searchbar, $('total-bar')];
function stickyHeight() {
  const band = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--band')) || 0; // the blue edge along the top
  return stickyParts.reduce((sum, part) => {
    const { position, top } = getComputedStyle(part);
    if (position !== 'sticky' || part.offsetWidth < innerWidth / 2) return sum;
    return sum + part.offsetHeight + Math.min(0, parseFloat(top)); // part of the bar scrolls away
  }, band);
}

const measure = new ResizeObserver(() => {
  fitQuery();
  fitDetails();
  document.documentElement.style.setProperty('--sticky-height', `${stickyHeight()}px`);
  document.documentElement.style.setProperty('--searchbar-height', `${ui.searchbar.offsetHeight}px`);
});
for (const part of [...stickyParts, document.documentElement]) measure.observe(part);

window.addEventListener('scroll', () => {
  if (!$('to-best').hidden && !resultsStartHidden()) $('to-best').hidden = true;
}, { passive: true });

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
