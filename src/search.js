// The search itself. It knows nothing about the page: text and filters in, a result object out.
//
// Guiding rule: we don't guess the one company someone means. We show the companies they
// could be looking for, best name match first.
//
// Steps: 1. clean up the input  2. company number?  3. work out what each word means
//        4. find and rank matches  5. if nothing matches, build "Did you mean?" groups

import { STATE_CODES, STATUSES } from './data.js';
import { editDistance, soundOf, titleCase, toWords } from './text.js';

export const MAX_QUERY = 200;
export const MAX_NUMBER_MISTAKES = 4; // chosen by scripts/check-number-limit.mjs
const NEARLY_COMPLETE_NUMBER = 17; // of 21 characters; shorter means "still typing"

// Words in so many names that they never decide a match on their own.
export const ENDINGS = new Set(['private', 'limited', 'india']);
const SHORT_ENDINGS = { pvt: 'private', ltd: 'limited' };
const FILLER = new Set(['the', 'and', 'of', 'company', 'co']);

const FULL_NUMBER = /[A-Z]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}/;

export function createSearch(companies) {
  const entries = companies.map((company) => ({
    company,
    words: toWords(company.name),
    oldWords: toWords(company.oldName),
  }));
  const byNumber = new Map(companies.map((c) => [c.number, c]));
  const vocabulary = [...new Set(entries.flatMap((e) => [...e.words, ...e.oldWords]))];
  const firstWords = new Set(entries.flatMap((e) => [e.words[0], e.oldWords[0]]).filter(Boolean));
  const states = Object.keys(STATE_CODES);

  /**
   * @returns {{
   *   kind: 'list' | 'suggest' | 'none',
   *   companies: object[],                         every company shown, in order
   *   groups: { title: string, companies: object[] }[],
   *   message: { type: string, [detail: string]: any } | null,   why nothing matched
   *   notes: { type: string, [detail: string]: any }[],          things worth telling the user
   *   highlight: string[], counts: { state: object, status: object }, filtersReset: boolean
   * }}
   */
  return function search(rawQuery = '', filters = {}) {
    const tooLong = rawQuery.length > MAX_QUERY;
    const query = rawQuery.slice(0, MAX_QUERY).trim();
    const notes = tooLong ? [{ type: 'too-long' }] : [];
    const filter = { state: filters.state || '', status: filters.status || '' };

    if (!query) return browse(filter, notes);
    if (!/[a-z0-9]/i.test(query.normalize('NFKD'))) {
      return nothing({ type: /\p{L}/u.test(query) ? 'other-script' : 'no-letters' }, notes);
    }
    return searchNumber(query, filter, notes) ?? searchName(query, filter, notes);
  };

  // ---------- Browsing ----------

  function browse(filter, notes) {
    const matches = entries.map((entry) => ({ entry, rank: [0] }));
    const shown = matches.filter(({ entry }) => passes(entry.company, filter));
    // Alphabetical, then status, then newest first.
    shown.sort((a, b) => a.entry.company.name.localeCompare(b.entry.company.name) || compareCompanies(a, b));
    return list(shown, { notes, counts: countFilters(companies, filter) });
  }

  // ---------- Company numbers ----------

  function searchNumber(query, filter, notes) {
    const typed = query.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const digits = typed.replace(/\D/g, '').length;
    if (/^(19|20)\d\d$/.test(typed)) return null; // a year on its own
    if (!(digits >= 5 || /^([A-Z]\d|\d{3,}$)/.test(typed))) return null;

    const number = typed.match(FULL_NUMBER)?.[0] ?? readDigits(typed.replace(/^CIN/, ''));
    const exact = byNumber.get(number);
    if (exact) {
      return list([{ entry: { company: exact }, rank: [0] }], {
        notes,
        highlight: [number],
        counts: countFilters([exact], {}),
        filtersReset: !passes(exact, filter),
      });
    }

    const onlyDigits = /^\d+$/.test(number);
    let found = companies.filter((c) => (onlyDigits ? c.number.endsWith(number) : c.number.startsWith(number)));
    if (!found.length && number.length >= 4) found = companies.filter((c) => c.number.includes(number));
    if (found.length) {
      const shown = found.filter((c) => passes(c, filter));
      const counts = countFilters(found, filter);
      if (shown.length) return list(shown.map(asMatch), { notes, highlight: [number], counts });
      return suggest({ type: 'number-filtered', number: query }, [{ title: 'Without your filters', companies: found }], {
        notes,
        counts,
        highlight: [number],
      });
    }

    // Long text that merely contains digits is not a company number.
    if (typed.length > 25) return null;
    if (number.length >= NEARLY_COMPLETE_NUMBER) {
      const closest = closestNumbers(number);
      if (closest.length) {
        return suggest({ type: 'number-typo', number: query }, [{ title: 'Did you mean?', companies: closest }], {
          notes,
          counts: countFilters(closest, {}),
        });
      }
    }
    return nothing({ type: 'number', number: query }, notes);
  }

  function closestNumbers(number) {
    let best = MAX_NUMBER_MISTAKES;
    let closest = [];
    for (const company of companies) {
      const mistakes = editDistance(number, company.number);
      if (mistakes < best) closest = [];
      if (mistakes <= best) {
        best = mistakes;
        closest.push(company);
      }
    }
    return closest;
  }

  // ---------- Names ----------

  function searchName(query, filter, notes) {
    const meaning = understand(query);
    notes = [...notes];

    // A state or year typed in the search box narrows the results like a filter does.
    const wantedStates = [...new Set([...meaning.states, filter.state].filter(Boolean))];
    if (wantedStates.length > 1) notes.push({ type: 'two-states', states: wantedStates });
    const limits = {
      states: meaning.states.length ? meaning.states : wantedStates,
      status: filter.status,
      years: meaning.years,
    };
    const allowed = (company) =>
      (!limits.states.length || limits.states.includes(company.state)) &&
      (!limits.status || company.status === limits.status) &&
      (!limits.years.length || limits.years.includes(company.incorporated.slice(0, 4)));
    const countsFor = (list) => countFilters(list, { ...limits, state: '' }, limits.states);

    const known = meaning.words.filter((w) => w.options.length);
    const unknown = meaning.words.filter((w) => !w.options.length).map((w) => asTyped(query, w.typed));
    // Endings only affect the order. The "P" in "Harbourly Agro P" may be the start of "Private",
    // so it must not remove companies either, or results would vanish and return while typing.
    const main = known.filter((w) => !w.isEnding && !(w.maybeEnding && w !== meaning.words[0]));
    const required = main.length ? main : known;

    const onlyStateOrYear = !meaning.words.length;
    if (!onlyStateOrYear && (!required.length || (unknown.length && !main.length))) {
      return nothing({ type: 'name', query }, notes);
    }

    const corrected = known.filter((w) => w.corrected);
    if (corrected.length) notes.push({ type: 'corrected', text: correctedText(meaning.words) });
    const highlight = [...new Set(known.flatMap((w) => w.options.map((o) => o.word)))];

    // "Tata Steel": only the business type is known, so this isn't a real match.
    const hasFirstWord = main.some((w) => w.options.some((o) => firstWords.has(o.word)));
    const looseOnly = unknown.length > 0 && !hasFirstWord;

    const matches = looseOnly ? [] : rank(required, known);
    if (unknown.length && !looseOnly) notes.push({ type: 'ignored', words: unknown });

    const shown = matches.filter(({ entry }) => allowed(entry.company));
    if (shown.length) {
      const extra = { notes, highlight, counts: countsFor(matches.map((m) => m.entry.company)) };
      return list(shown, extra, groupByCorrection(shown, corrected));
    }

    // Nothing matched everything: offer the parts that do match, most useful first.
    // "Showing search results for ..." would contradict "No company called ...".
    notes = notes.filter((n) => n.type !== 'corrected');
    const groups = [];
    const name = onlyStateOrYear ? '' : required.map((w) => titleCase(w.options[0].word)).join(' ');
    if (matches.length) {
      groups.push({ title: outsideTitle(name, limits), companies: matches.map((m) => m.entry.company) });
    }
    if (required.length > 1 || !matches.length) {
      for (const word of required) {
        const all = rank([word], [word]).filter((m) => !m.old);
        const inside = all.filter(({ entry }) => allowed(entry.company));
        const label = titleCase(word.options[0].word);
        if (inside.length) {
          groups.push({ title: `${label} companies${insideText(limits)}`, companies: inside.map((m) => m.entry.company) });
        } else if (!matches.length && all.length) {
          groups.push({ title: `${label} companies`, companies: all.map((m) => m.entry.company) });
        }
      }
    }
    if (!groups.length) return nothing({ type: 'name', query }, notes);
    const pool = matches.length ? matches.map((m) => m.entry.company) : groups.flatMap((g) => g.companies);
    const message = { type: 'name', query: looseOnly ? query : name, where: matches.length ? insideText(limits) : '' };
    return suggest(message, groups, { notes, highlight, counts: countsFor([...new Set(pool)]) });
  }

  /** Works out what each typed word means: a state, a year, a known word, or nothing we know. */
  function understand(query) {
    const result = { states: [], years: [], words: [] };
    let text = query;
    for (const state of states) {
      const pattern = new RegExp(`\\b${state.replace(' ', '\\s+')}\\b`, 'gi');
      if (pattern.test(text)) {
        result.states.push(state);
        text = text.replace(pattern, ' ');
      }
    }
    const typedInCapitals = text === text.toUpperCase();
    const capitals = new Set(text.match(/\b[A-Z]{2}\b/g) ?? []);
    const words = toWords(text).filter((w) => !FILLER.has(w));

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      if (/^(19|20)\d\d$/.test(word)) {
        result.years.push(word);
        continue;
      }
      const next = words[i + 1];
      if (next && word.length > 1 && vocabulary.some((v) => v.startsWith(word + next)) && !startsWord(next)) {
        result.words.push(describe(word + next)); // "Blue Peak"
        i++;
        continue;
      }
      const code = states.find((s) => STATE_CODES[s].toLowerCase() === word);
      const isCode = code && words.length > 1 && (!startsWord(word) || (capitals.has(word.toUpperCase()) && !typedInCapitals));
      const state = isCode ? code : !startsWord(word) && nearState(word);
      if (state) {
        if (!result.states.includes(state)) result.states.push(state);
        continue;
      }
      const pair = splitJoined(word); // "ManthanLogistics"
      if (pair) result.words.push(...pair.map(describe));
      else result.words.push(describe(word));
    }
    return result;
  }

  function startsWord(text) {
    return vocabulary.some((v) => v.startsWith(text));
  }

  /** A half-typed or slightly misspelt state, unless it is closer to a company word. */
  function nearState(word) {
    if (word.length < 3) return null;
    const single = states.filter((s) => !s.includes(' '));
    const started = states.find((s) => s.toLowerCase().startsWith(word));
    if (started) return started;
    if (word.length < 5) return null;
    const allowed = word.length >= 8 ? 2 : 1;
    const near = single.find((s) => editDistance(word, s.toLowerCase()) <= allowed);
    return near && !correct(word).length ? near : null;
  }

  function splitJoined(word) {
    if (word.length < 8 || startsWord(word)) return null;
    for (let i = 4; i <= word.length - 3; i++) {
      const [left, right] = [word.slice(0, i), word.slice(i)];
      if (vocabulary.includes(left) && startsWord(right)) return [left, right];
    }
    return null;
  }

  function describe(typed) {
    const short = typed.length > 1 && Object.keys(SHORT_ENDINGS).find((s) => s.startsWith(typed)); // "Pv", "Lt"
    if (short && !startsWord(typed)) typed = SHORT_ENDINGS[short];
    let options = vocabulary.filter((v) => v.startsWith(typed)).map((word) => ({ word, cost: 0 }));
    const corrected = !options.length;
    if (corrected) options = correct(typed);
    const isEnding = options.length > 0 && options.every((o) => ENDINGS.has(o.word));
    const maybeEnding = !corrected && options.some((o) => ENDINGS.has(o.word));
    return { typed, options, corrected: corrected && options.length > 0, isEnding, maybeEnding };
  }

  /** The closest known words to a misspelt one. Ties are all kept, same first letter first. */
  function correct(typed) {
    if (typed.length < 4 || /\d/.test(typed)) return [];
    const allowed = typed.length >= 6 ? 2 : 1;
    const scored = [];
    for (const word of vocabulary) {
      const spelling = editDistance(typed, word);
      const sound = editDistance(soundOf(typed), soundOf(word)) + 0.5;
      // Someone may still be typing a misspelt word, so also compare with the start of it.
      const started = typed.length >= 5 && word.length > typed.length + 1
        ? editDistance(typed, word.slice(0, typed.length)) + 0.5
        : Infinity;
      const cost = Math.min(spelling, sound, started <= 1.5 ? started : Infinity);
      if (cost <= allowed) scored.push({ word, cost });
    }
    const best = Math.min(...scored.map((s) => s.cost));
    return scored
      .filter((s) => s.cost === best)
      .sort((a, b) => (b.word[0] === typed[0]) - (a.word[0] === typed[0]) || a.word.localeCompare(b.word));
  }

  function correctedText(words) {
    const alternatives = Math.max(...words.map((w) => (w.corrected ? w.options.length : 1)));
    return Array.from({ length: alternatives }, (_, i) =>
      words
        .filter((w) => w.options.length)
        .map((w) => titleCase(w.corrected ? (w.options[i] ?? w.options[0]).word : w.typed))
        .join(' '),
    );
  }

  // ---------- Ranking ----------

  /** Every company whose current (or else old) name has all required words, best first. */
  function rank(required, known) {
    const typedEndings = known.filter((w) => w.isEnding || !required.includes(w));
    const matches = [];
    for (const entry of entries) {
      const has = (names) => (w) => w.options.some((o) => names.includes(o.word));
      const isCurrent = required.every(has(entry.words));
      const isOld = !isCurrent && required.every(has(entry.oldWords));
      if (!isCurrent && !isOld) continue;
      const names = isCurrent ? entry.words : entry.oldWords;

      let endingMismatch = 0;
      if (typedEndings.length) {
        const missing = typedEndings.filter((w) => !has(names)(w)).length;
        const matched = new Set(typedEndings.flatMap((w) => w.options.map((o) => o.word)));
        const extra = names.filter((n) => ENDINGS.has(n) && !matched.has(n)).length;
        endingMismatch = missing * 10 + extra;
      }
      // Position among tied corrections: Manthan before Aarohan for "Maohan".
      const tie = Math.max(0, ...required.filter((w) => w.corrected).map((w) => w.options.findIndex((o) => names.includes(o.word))));
      // "H" means names that start with H before names with Healthcare in the middle.
      const startsName = required.some((w) => w.options.some((o) => o.word === names[0]));
      matches.push({ entry, old: isOld, rank: [isOld ? 1 : 0, tie, startsName ? 0 : 1, endingMismatch] });
    }
    return matches.sort(compareCompanies);
  }

  function groupByCorrection(shown, corrected) {
    const tied = corrected.find((w) => w.options.length > 1);
    if (!tied) return null;
    const groups = tied.options
      .map(({ word }) => ({
        title: titleCase(word),
        companies: shown
          .filter(({ entry, old }) => (old ? entry.oldWords : entry.words).includes(word))
          .map((m) => m.entry.company),
      }))
      .filter((g) => g.companies.length);
    return groups.length > 1 ? groups : null;
  }

  // ---------- Filters and wording ----------

  /** How many companies each filter choice would give, keeping the other filter as it is. */
  function countFilters(pool, filter, chosenStates = filter.state ? [filter.state] : []) {
    const years = filter.years ?? [];
    const inYear = pool.filter((c) => !years.length || years.includes(c.incorporated.slice(0, 4)));
    const count = (keys, field, others) =>
      Object.fromEntries(keys.map((k) => [k, others.filter((c) => c[field] === k).length]));
    return {
      state: count(states, 'state', inYear.filter((c) => !filter.status || c.status === filter.status)),
      status: count(STATUSES, 'status', inYear.filter((c) => !chosenStates.length || chosenStates.includes(c.state))),
    };
  }
}

/** The word with the capitals the user gave it, for messages. */
function asTyped(query, word) {
  const at = query.toLowerCase().indexOf(word);
  return at < 0 ? word : query.slice(at, at + word.length);
}

const asMatch = (company) => ({ entry: { company }, rank: [0] });

const passes = (company, filter) =>
  (!filter.state || company.state === filter.state) && (!filter.status || company.status === filter.status);

/** Name match first, then status, then name, then newest. */
function compareCompanies(a, b) {
  for (let i = 0; i < a.rank.length; i++) {
    if (a.rank[i] !== b.rank[i]) return a.rank[i] - b.rank[i];
  }
  const [x, y] = [a.entry.company, b.entry.company];
  return (
    STATUSES.indexOf(x.status) - STATUSES.indexOf(y.status) ||
    x.name.localeCompare(y.name) ||
    y.incorporated.localeCompare(x.incorporated)
  );
}

function insideText({ states, status, years }) {
  return [
    states.length && ` in ${states.join(' or ')}`,
    status && ` with status ${status}`,
    years.length && ` from ${years.join(' or ')}`,
  ]
    .filter(Boolean)
    .join('');
}

function outsideTitle(name, { states, status, years }) {
  const label = name || 'Companies';
  if (states.length && !status && !years.length) return `${label} in other states`;
  if (status && !states.length && !years.length) return `${label} with any status`;
  if (years.length && !states.length && !status) return `${label} from other years`;
  return `${label} without your filters`;
}

/** Reads letter O as zero, and I or L as one, wherever a company number must have a digit. */
function readDigits(number) {
  if (number.length !== 21) return number;
  return [...number]
    .map((c, i) => {
      const isDigit = (i >= 1 && i <= 5) || (i >= 8 && i <= 11) || i >= 15;
      return isDigit ? c.replace('O', '0').replace(/[IL]/, '1') : c;
    })
    .join('');
}

const base = { groups: [], notes: [], highlight: [], counts: null, filtersReset: false, message: null };

function list(matches, extra, groups) {
  const companies = matches.map((m) => m.entry.company);
  return { ...base, ...extra, kind: 'list', companies, groups: groups ?? [{ title: '', companies }] };
}

function suggest(message, groups, extra) {
  return { ...base, ...extra, kind: 'suggest', message, groups, companies: [...new Set(groups.flatMap((g) => g.companies))] };
}

function nothing(message, notes) {
  return { ...base, kind: 'none', message, notes, companies: [] };
}
