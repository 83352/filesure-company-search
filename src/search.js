// The search itself. It knows nothing about the page: text and filters in, a result object out.
//
// Guiding rule: we don't guess the one company someone means. We show the companies they
// could be looking for, best name match first.
//
// Steps: 1. clean up the input  2. company number?  3. work out what each word means
//        4. find and rank matches  5. if nothing matches, build "Did you mean?" groups

import { CITY_STATES, STATE_ALIASES, STATE_CODES, STATUSES } from './data.js';
import { dateText, editDistance, numberDifference, soundOf, takeDates, titleCase, toWords } from './text.js';

export const MAX_QUERY = 200;
export const MAX_NUMBER_MISTAKES = 4; // chosen by scripts/check-number-limit.mjs
const NEARLY_COMPLETE_NUMBER = 17; // of 21 characters; shorter means "still typing"

// Words in so many names that they never decide a match on their own.
export const ENDINGS = new Set(['private', 'limited', 'india']);
const SHORT_ENDINGS = { pvt: 'private', ltd: 'limited' };
const FILLER = new Set([
  'the', 'and', 'of', 'co', 'company', 'companies', 'all', 'with', 'at', 'is', 'are', 'that', 'which',
  'registered', 'incorporated', 'dated', 'state', 'status', 'number', 'no', 'cin',
  'formerly', 'old', 'name', 'named', 'called', 'messrs',
]);
const isCompanyWord = (word) => word.length >= 3 && ['company', 'companies'].some((c) => c.startsWith(word)); // "compani"
const PLACE_WORDS = new Set(['in', 'from']); // "companies in Kerala"
const NOT_WORDS = new Set(['not', 'non', 'except', 'excluding']);
const NOT = "(?:not|non|no\\s+longer|isn['’]?t|except|excluding)[\\s-]+";

// Ways of typing each status. The last word may be half typed, from its third letter.
const STATUS_WORDS = {
  Active: /\b(?:active?\b|acti?$)/i,
  'Under Liquidation': /\b(?:(?:(?:under|in)\s+)?(?:liquidat(?:i|io|ion|e|ed|ing)?\b|liq(?:u(?:i(?:d(?:a)?)?)?)?$)|und(?:e|er(?:\s+li?)?)?$)/i,
  Amalgamated: /\b(?:amalgamat(?:e|ed|ion)?\b|merged\b|ama(?:l(?:g(?:a(?:m(?:a)?)?)?)?)?$)/i,
  'Strike Off': /\b(?:(?:strike|struck|striked)(?:[\s-]*o(?:f|ff)?)?\b|str(?:ik?|uc?)?$)/i,
};

// Part of a company number beside other words, as in "Manthan Logistics 100685".
const NUMBER_PART = /^[a-z]?\d{3,}[a-z0-9]*$/;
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
   *   groups: { title: string, companies: object[], open?: boolean, fixed?: boolean }[],
   *                                                open: starts open; fixed: always open
   *   message: { type: string, [detail: string]: any } | null,   why nothing matched
   *   notes: { type: string, [detail: string]: any }[],          things worth telling the user
   *   highlight: string[], counts: { state: object, status: object }, filtersReset: boolean,
   *   differences: { [number: string]: object }    for a mistyped company number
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
    const shown = matches.filter(({ entry }) => passes(entry.company, filter)).sort(alphabetical);
    return list(shown, { notes, counts: countFilters(companies, filter) });
  }

  // ---------- Company numbers ----------

  function searchNumber(query, filter, notes) {
    const unlabelled = query.replace(/\b(?:cin|company|registration|number|no)\b/gi, ' ');
    const typed = unlabelled.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const digits = typed.replace(/\D/g, '').length;
    if (/^(?:(?:19|20)\d\d(?:[\s,&/-]|and|or)*)+$/i.test(unlabelled.trim())) return null; // only years
    if (!(digits >= 5 || /^([A-Z]\d|\d{3,}$)/.test(typed))) return null;

    const several = [...new Set(typed.match(new RegExp(FULL_NUMBER, 'g')))];
    const found = several.map((n) => byNumber.get(n)).filter(Boolean);
    if (several.length > 1 && found.length) {
      const missing = several.filter((n) => !byNumber.has(n));
      return list(found.map(asMatch), {
        notes: missing.length ? [...notes, { type: 'ignored', words: missing }] : notes,
        counts: countFilters(found, {}),
        filtersReset: !found.every((c) => passes(c, filter)),
      });
    }

    const number = several[0] ?? readDigits(typed.replace(/^CIN/, ''));
    const exact = byNumber.get(number);
    if (exact) {
      const reading = howNumberWasRead(query, typed, number);
      return list([asMatch(exact)], {
        notes: reading ? [...notes, reading] : notes,
        highlight: [number],
        counts: countFilters([exact], {}),
        filtersReset: !passes(exact, filter),
      });
    }

    // A date, or a word too long to be part of a number: "Manthan Logistics 100685" is a name search.
    const { dates, half } = takeDates(query);
    if (dates.length || half || /\b[a-z]{4,}\b/i.test(unlabelled)) return null;

    const onlyDigits = /^\d+$/.test(number);
    let partial = companies.filter((c) => (onlyDigits ? c.number.endsWith(number) : c.number.startsWith(number)));
    if (!partial.length && number.length >= 4) partial = companies.filter((c) => c.number.includes(number));
    if (partial.length) {
      const shown = partial.filter((c) => passes(c, filter));
      const counts = countFilters(partial, filter);
      if (shown.length) return list(shown.map(asMatch), { notes, highlight: [number], counts });
      return suggest({ type: 'number-filtered', number: query }, [{ title: 'Without your filters', companies: partial }], {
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
        // Compare with what was typed, not with our reading of it, so the marks match the screen.
        const shown = typed.replace(/^CIN/, '');
        return suggest({ type: 'number-typo', number: shown }, [{ title: '', companies: closest }], {
          notes,
          counts: countFilters(closest, {}),
          filtersReset: !closest.every((c) => passes(c, filter)),
          differences: Object.fromEntries(closest.map((c) => [c.number, numberDifference(shown, c.number)])),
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

    // A state, status or year typed in the search box narrows the results like a filter does.
    // Typed words win over the filter, and the page says so.
    const narrowed = { type: 'narrowed', states: [], statuses: [], dates: meaning.dates, except: [] };
    const except = { state: [], status: [] };
    if (meaning.halfDate) notes.push({ type: 'half-date' });
    const choose = (field, all, typed, picked) => {
      const excluded = meaning.except[field];
      if (excluded.length && !typed.length) {
        if (picked && !excluded.includes(picked)) return [picked]; // "not active" and the filter agree
        if (picked) {
          notes.push({ type: 'conflict', field, typed: `not ${excluded.join(' or ')}`, picked, query: without(query, meaning.said[field]) });
        } else narrowed.except.push(...excluded);
        except[field] = excluded;
        return all.filter((value) => !excluded.includes(value));
      }
      if (typed.length > 1) notes.push({ type: 'two-choices', field, choices: typed });
      else if (typed.length && picked && typed[0] !== picked) {
        notes.push({ type: 'conflict', field, typed: typed[0], picked, query: without(query, meaning.said[field]) });
      } else if (typed.length && !picked) narrowed[field === 'state' ? 'states' : 'statuses'] = typed;
      return typed.length ? typed : [picked].filter(Boolean);
    };
    const limits = {
      states: choose('state', states, meaning.states, filter.state),
      statuses: choose('status', STATUSES, meaning.statuses, filter.status),
      dates: meaning.dates,
      except,
    };
    const inLimits = (company) => isIn(company, limits) && isFrom(company, limits.dates);
    const hasNumber = (company) => meaning.numbers.every((n) => company.number.includes(n));
    const allowed = (company) => inLimits(company) && hasNumber(company);
    const countsFor = (list) => countFilters(list, limits);

    const known = meaning.words.filter((w) => w.options.length);
    const unknown = meaning.words.filter((w) => !w.options.length).map((w) => asTyped(query, w.typed));
    // Endings only affect the order. The "P" in "Harbourly Agro P" may be the start of "Private",
    // so it must not remove companies either, or results would vanish and return while typing.
    const main = known.filter((w) => !w.isEnding && !(w.maybeEnding && w !== meaning.words[0]));
    const required = main.length ? main : known;

    const noName = !meaning.words.length;
    const [city] = meaning.cities;
    if (city && noName && ![meaning.states, meaning.statuses, meaning.dates, meaning.numbers, ...Object.values(meaning.except)].some((l) => l.length)) {
      return nothing({ type: 'city', ...city }, notes);
    }
    if (!noName && (!required.length || (unknown.length && !main.length))) {
      const name = meaning.hasFiller ? meaning.words.map((w) => asTyped(query, w.typed)).join(' ') : query;
      if (meaning.numbers.length) return numberMismatch(meaning.numbers, unknown.join(' '), [], limits, notes, []);
      const isPlace = !known.length && new RegExp(`\\bin\\s+${meaning.words[0].typed}`, 'i').test(query);
      return nothing(isPlace ? { type: 'place', place: name } : { type: 'name', query: name }, notes);
    }

    const corrected = known.filter((w) => w.corrected);
    if (corrected.length) notes.push({ type: 'corrected', text: correctedText(meaning.words) });
    const highlight = [...new Set(known.flatMap((w) => w.options.map((o) => o.word))), ...meaning.numbers];

    // "Tata Steel": only the business type is known, so this isn't a real match.
    const hasFirstWord = main.some((w) => w.options.some((o) => firstWords.has(o.word)));
    const looseOnly = unknown.length > 0 && !hasFirstWord;

    const matches = looseOnly ? [] : rank(required, known);
    if (noName) matches.sort(alphabetical); // "companies in Kerala" looks the same as the Kerala filter
    if (unknown.length && !looseOnly) notes.push({ type: 'ignored', words: unknown });

    const shown = matches.filter(({ entry }) => allowed(entry.company));
    if (city) {
      // Offer the state rather than assume it: a company's office may be registered elsewhere.
      const inState = limits.states.length ? null : shown.filter(({ entry }) => entry.company.state === city.state).length;
      notes.push({ type: 'city', ...city, inState: shown.length ? inState : null, query: without(query, meaning.said.city) });
    }
    if (shown.length) {
      if (narrowed.states.length || narrowed.statuses.length || narrowed.dates.length || narrowed.except.length) notes.push(narrowed);
      const extra = { notes, highlight, counts: countsFor(matches.map((m) => m.entry.company).filter(hasNumber)) };
      return list(shown, extra, groupByCorrection(shown, corrected) ?? groupByExactName(shown, meaning.words));
    }

    // Nothing matched everything: offer the parts that do match, most useful first.
    // "Showing search results for ..." would contradict "No company called ...".
    notes = notes.filter((n) => n.type !== 'corrected');
    const groups = [];
    const name = noName ? '' : required.map((w) => titleCase(w.options[0].word)).join(' ');
    if (meaning.numbers.length) {
      return numberMismatch(meaning.numbers, name, matches.map((m) => m.entry.company).filter(inLimits), limits, notes, highlight);
    }
    // Wrong month but right year: that is the likeliest slip, so it comes first.
    const years = { ...limits, dates: limits.dates.map((d) => d.slice(0, 4)) };
    const sameYear = limits.dates.some((d) => d.length > 4)
      ? matches.map((m) => m.entry.company).filter((c) => isIn(c, limits) && isFrom(c, years.dates))
      : [];
    if (sameYear.length) groups.push({ title: `${name || 'Companies'}${insideText(years)}`, companies: sameYear, open: true });
    const others = matches.map((m) => m.entry.company).filter((c) => !sameYear.includes(c));
    if (others.length) groups.push({ title: outsideTitle(name, limits), companies: others, open: Boolean(name) && !sameYear.length });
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

  /** A name and a number that don't belong together: offer the company with that number, then the name. */
  function numberMismatch(typedNumbers, name, named, limits, notes, highlight) {
    const number = typedNumbers.join(' ');
    let numbered = companies.filter((c) => typedNumbers.every((n) => c.number.includes(n)));
    let title = numbered.length === 1 ? 'Company with this number' : 'Companies with this number';
    if (!numbered.length && number.length >= NEARLY_COMPLETE_NUMBER) {
      numbered = closestNumbers(number);
      title = 'Closest company number';
    }
    const groups = [
      { title, companies: numbered, open: true },
      { title: `${name} companies${insideText(limits)}`, companies: name ? named : [], open: !numbered.length },
    ].filter((g) => g.companies.length);
    if (!groups.length) return nothing({ type: 'number', number }, notes);
    const counts = countFilters([...new Set(groups.flatMap((g) => g.companies))], limits);
    return suggest({ type: 'name-number', name, number, where: insideText(limits) }, groups, { notes, highlight, counts });
  }

  /** Works out what each typed word means: a state, a status, a city, a date, part of a number, a known word, or nothing we know. */
  function understand(query) {
    // `said` keeps the words the user typed for each, so that a button can take them out again.
    const { dates, rest, half } = takeDates(query);
    const result = {
      states: [], statuses: [], cities: [], dates, halfDate: half, numbers: [], words: [], hasFiller: false,
      except: { state: [], status: [] }, // "not active", "not in Kerala"
      said: { state: [], status: [], city: [] },
    };
    let text = rest;
    const take = (pattern, field) => {
      const found = text.match(pattern)?.[0];
      if (!found || startsWord(found.toLowerCase().replace(/\s/g, ''))) return false;
      text = text.replace(new RegExp(pattern, 'gi'), ' ');
      result.said[field].push(found);
      return true;
    };
    const phrase = (words) => new RegExp(`\\b${words.replace(' ', '\\s*')}\\b`, 'i'); // "Tamil Nadu" or "Tamilnadu"
    for (const state of states) {
      const pattern = phrase(state === 'Delhi' ? '(?:New )?Delhi' : halfTyped(state));
      if (take(new RegExp(`\\b${NOT}(?:(?:in|from)\\s+)?${pattern.source}`, 'i'), 'state')) result.except.state.push(state);
      if (take(pattern, 'state')) result.states.push(state);
    }
    for (const status of STATUSES) {
      const pattern = STATUS_WORDS[status];
      // "inactive", and "not act" on the way to "not active"
      const opposite = status === 'Active' ? `|\\bin-?${pattern.source.slice(2)}|\\b${NOT}act?i?\\b` : '';
      if (take(new RegExp(`\\b${NOT}${pattern.source}${opposite}`, 'i'), 'status')) result.except.status.push(status);
      if (take(pattern, 'status')) result.statuses.push(status);
    }
    for (const [city, state] of Object.entries(CITY_STATES)) {
      if (take(phrase(city), 'city')) result.cities.push({ city: city.split(' ').map(titleCase).join(' '), state });
    }
    const typedInCapitals = text === text.toUpperCase();
    const capitals = new Set(text.match(/\b[A-Z]{2}\b/g) ?? []);
    const allWords = toWords(text);
    const places = new Set(); // positions of words that follow "in" or "from"
    const words = [];
    const lastTyped = toWords(query).at(-1);
    let afterPlaceWord = false;
    allWords.forEach((word, i) => {
      // "in" at the very end may be the start of Infra or India, unless it follows "companies".
      const isOr = word === 'or' && i > 0 && i < allWords.length - 1; // elsewhere it may start Orchidale
      const isPlaceWord = PLACE_WORDS.has(word) && (i < allWords.length - 1 || word !== lastTyped || allWords.some(isCompanyWord));
      if (isPlaceWord || isOr || FILLER.has(word) || (isCompanyWord(word) && !startsWord(word))) {
        result.hasFiller = true;
        afterPlaceWord = isPlaceWord;
        return;
      }
      if (afterPlaceWord) places.add(words.length);
      afterPlaceWord = false;
      words.push(word);
    });

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      // "Manthan 19" and "Manthan not": on the way to a year or "not active", so nothing to say yet.
      if (i > 0 && i === words.length - 1 && /^(?:1|19|2|20|not)$/.test(word)) continue;
      if (/^(19|20)\d\d$/.test(word)) {
        result.dates.push(word);
        continue;
      }
      if (NUMBER_PART.test(word) && !startsWord(word)) {
        result.numbers.push(word.toUpperCase());
        continue;
      }
      const next = words[i + 1];
      const addState = (state, typed) => {
        const isNot = NOT_WORDS.has(words[i - 1]);
        if (isNot) result.words.pop(); // the "not" itself
        const found = isNot ? result.except.state : result.states;
        if (!found.includes(state)) found.push(state);
        result.said.state.push(isNot ? `${words[i - 1]} ${typed}` : typed);
      };
      const twoWordState = next && (nearTwoWordState(word + next) // "Tamil Naadu"
        ?? (places.has(i) && states.find((s) => s.toLowerCase().startsWith(`${word} ${next}`)))); // "in West B", not Westbrooke
      if (twoWordState) {
        addState(twoWordState, `${word} ${next}`);
        i++;
        continue;
      }
      // "Blue Peak", or "Kaveri ya" with a stray space from a PDF.
      const isSplit = next && (vocabulary.includes(word + next) || (word.length > 1 && startsWord(word + next) && !startsWord(next)));
      if (isSplit) {
        result.words.push(describe(word + next));
        i++;
        continue;
      }
      const code = (Object.hasOwn(STATE_ALIASES, word) && STATE_ALIASES[word]) || states.find((s) => STATE_CODES[s].toLowerCase() === word);
      const isPlace = places.has(i);
      // "KA" could also be the start of Kaveriya, unless it follows "in" or stands out in capitals.
      const isCode = code && (isPlace || !startsWord(word) || (words.length > 1 && capitals.has(word.toUpperCase()) && !typedInCapitals));
      const state = isCode ? code : (isPlace || !startsWord(word)) && nearState(word);
      if (state) {
        addState(state, word);
        continue;
      }
      // "companies in k", on the way to Kerala or Karnataka: wait for more letters.
      if (isPlace && word.length < 3 && states.some((s) => s.toLowerCase().startsWith(word))) continue;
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
    const joined = (state) => state.toLowerCase().replace(' ', '');
    const started = states.find((s) => joined(s).startsWith(word));
    if (started) return started;
    if (word.length < 5) return null;
    const allowed = word.length >= 8 ? 2 : 1;
    const near = states.find((s) => editDistance(word, joined(s)) <= allowed);
    return near && !correct(word).length ? near : null;
  }

  function nearTwoWordState(joined) {
    return states.find((s) => s.includes(' ') && editDistance(joined, s.toLowerCase().replace(' ', '')) <= 2);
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

  /**
   * When a full name was typed, keeps the companies with exactly that name apart from the rest.
   * The three parts follow the ranking, so the order of companies stays the same.
   */
  function groupByExactName(shown, words) {
    const typed = words.map((w) => w.typed).join(' ');
    const isExact = ({ entry, old }) => !old && entry.words.join(' ') === typed;
    const exact = shown.filter(isExact);
    if (!exact.length || exact.length === shown.length) return null;
    const similar = shown.filter((m) => !m.old && !isExact(m));
    const old = shown.filter((m) => m.old);
    return [
      [exact, (n) => `${n === 1 ? '1 company' : `${n} companies`} with exactly this name`],
      [similar, (n) => `${n} with a similar name`],
      [old, (n) => `${n} that used to have this or a similar name`],
    ]
      .filter(([matches]) => matches.length)
      .map(([matches, title]) => ({ title: title(matches.length), companies: matches.map((m) => m.entry.company), fixed: true }));
  }

  // ---------- Filters and wording ----------

  /** How many companies each filter choice would give, keeping the other filter as it is. */
  function countFilters(pool, filter) {
    const chosenStates = filter.states ?? [filter.state].filter(Boolean);
    const chosenStatuses = filter.statuses ?? [filter.status].filter(Boolean);
    const dated = pool.filter((c) => isFrom(c, filter.dates ?? []));
    const count = (keys, field, others) =>
      Object.fromEntries(keys.map((k) => [k, others.filter((c) => c[field] === k).length]));
    return {
      state: count(states, 'state', dated.filter((c) => !chosenStatuses.length || chosenStatuses.includes(c.status))),
      status: count(STATUSES, 'status', dated.filter((c) => !chosenStates.length || chosenStates.includes(c.state))),
    };
  }
}

/** The word with the capitals the user gave it, for messages. */
function asTyped(query, word) {
  const at = query.toLowerCase().indexOf(word);
  return at < 0 ? word : query.slice(at, at + word.length);
}

/** The search without some of its words, for "show the other one instead" buttons. */
function without(query, words) {
  return words.reduce((text, word) => text.replace(new RegExp(`\\b(?:(?:in|from)\\s+)?${word.replace(/\s+/g, '\\s+(?:(?:in|from)\\s+)?')}\\b`, 'gi'), ' '), query).replace(/\s+/g, ' ').trim();
}

/** A note for when an exact match needed the typed number to be corrected first. */
function howNumberWasRead(query, typed, number) {
  const at = typed.indexOf(number);
  if (at < 0) return { type: 'number-letters', number };
  // Extra characters only count when they touch the number: "U16488TG1997PTC100685 dated 2020" is fine.
  const run = query.toUpperCase().split(/[^A-Z0-9]+/).find((part) => part.includes(number));
  const extra = run ? run.replace(/^(CIN|NO)+/, '').length - number.length : 0;
  return extra > 0 ? { type: 'number-extra', number, length: number.length + extra } : null;
}

const asMatch = (company) => ({ entry: { company }, rank: [0] });

const passes = (company, filter) =>
  (!filter.state || company.state === filter.state) && (!filter.status || company.status === filter.status);

/** Whether the company was registered on one of these dates, which may be only a year or a month. */
const isFrom = (company, dates) => !dates.length || dates.some((d) => company.incorporated.startsWith(d));

const isIn = (company, { states, statuses }) =>
  (!states.length || states.includes(company.state)) && (!statuses.length || statuses.includes(company.status));

/** Alphabetical, then status, then newest first. */
const alphabetical = (a, b) => a.entry.company.name.localeCompare(b.entry.company.name) || compareCompanies(a, b);

/** A pattern for a state whose second word may be half typed: "Tamil N". */
function halfTyped(state) {
  const [first, second] = state.split(' ');
  if (!second) return state;
  return `${first} ${[...second].reduceRight((rest, letter, i) => (i ? `(?:${letter}${rest})?` : `${letter}${rest}`), '')}`;
}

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

function insideText({ states, statuses, dates, except }) {
  return [
    except.state.length ? ` outside ${except.state.join(' and ')}` : states.length && ` in ${states.join(' or ')}`,
    except.status.length ? ` with any status except ${except.status.join(' and ')}` : statuses.length && ` with status ${statuses.join(' or ')}`,
    dates.length && ` from ${dates.map(dateText).join(' or ')}`,
  ]
    .filter(Boolean)
    .join('');
}

function outsideTitle(name, { states, statuses, dates }) {
  const status = statuses.length > 0;
  const label = name || 'Companies';
  if (states.length && !status && !dates.length) return `${label} in other states`;
  if (status && !states.length && !dates.length) return `${label} with any status`;
  if (dates.length && !states.length && !status) return `${label} from other ${dates.some((d) => d.length > 4) ? 'dates' : 'years'}`;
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

const base = { groups: [], notes: [], highlight: [], counts: null, filtersReset: false, differences: {}, message: null };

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
