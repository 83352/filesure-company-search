// Text helpers: cleaning up what people type, and measuring how close two words are.

/** Splits text into lower-case words, with "Pvt. Ltd." style endings written in full. */
export function toWords(text) {
  const words = text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^\s*m\/s\b\.?/, ' ') // "M/s Manthan Logistics" is common on Indian invoices
    .replace(/\bpvtltd\b/, 'pvt ltd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  return words.map((word, i) => {
    if (word === 'pvt') return 'private';
    if (word === 'ltd') return 'limited';
    if (word === 'p' && /^(ltd|limited)$/.test(words[i + 1] ?? '')) return 'private'; // "(P) Ltd"
    return word;
  });
}

/** Number of single-letter mistakes between two words. A swapped pair counts as one. */
export function editDistance(a, b) {
  let beforeLast = [];
  let last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (same ? 0 : 1));
      const swapped = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
      if (swapped) row[j] = Math.min(row[j], beforeLast[j - 2] + 1);
    }
    beforeLast = last;
    last = row;
  }
  return last[b.length];
}

/**
 * What differs between a typed company number and a real one: which characters to mark in each,
 * and how many mistakes of each kind there are.
 */
export function numberDifference(typed, actual) {
  const cost = Array.from({ length: typed.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= actual.length; j++) cost[0][j] = j;
  const swapped = (i, j) =>
    i > 1 && j > 1 && typed[i - 1] !== actual[j - 1] && typed[i - 1] === actual[j - 2] && typed[i - 2] === actual[j - 1];
  for (let i = 1; i <= typed.length; i++) {
    for (let j = 1; j <= actual.length; j++) {
      cost[i][j] = Math.min(cost[i - 1][j] + 1, cost[i][j - 1] + 1, cost[i - 1][j - 1] + (typed[i - 1] === actual[j - 1] ? 0 : 1));
      if (swapped(i, j)) cost[i][j] = Math.min(cost[i][j], cost[i - 2][j - 2] + 1);
    }
  }
  // Walk back through the cheapest path, noting each mistake.
  const result = { typed: [], actual: [], different: 0, missing: 0, extra: 0, swapped: 0 };
  let [i, j] = [typed.length, actual.length];
  while (i || j) {
    if (i && j && typed[i - 1] === actual[j - 1] && cost[i][j] === cost[i - 1][j - 1]) {
      i--;
      j--;
    } else if (swapped(i, j) && cost[i][j] === cost[i - 2][j - 2] + 1) {
      result.swapped++;
      result.typed.push(i - 1, i - 2);
      result.actual.push(j - 1, j - 2);
      i -= 2;
      j -= 2;
    } else if (i && j && cost[i][j] === cost[i - 1][j - 1] + 1) {
      result.different++;
      result.typed.push(--i);
      result.actual.push(--j);
    } else if (i && cost[i][j] === cost[i - 1][j] + 1) {
      result.extra++;
      result.typed.push(--i);
    } else {
      result.missing++;
      result.actual.push(--j);
    }
  }
  return result;
}

/** Rough "sounds like" form, so Zefirus meets Zephyrus and Wasundhra meets Vasundhra. */
export function soundOf(word) {
  return word
    .replace(/ph/g, 'f')
    .replace(/w/g, 'v')
    .replace(/y/g, 'i')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/([bcdgkpst])h/g, '$1')
    .replace(/(.)\1+/g, '$1');
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const YEAR = '((?:19|20)\\d\\d)';
const MONTH_NAME = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const [BEFORE, AFTER] = ['(?<![\\w/.-])', '(?![\\w/-])'];
const DATE_FORMS = [
  [`${BEFORE}(\\d{1,2})[/.-](\\d{1,2})[/.-]${YEAR}${AFTER}`, (d, m, y) => [y, m, d]], // 23/10/1997, the Indian order
  [`${BEFORE}${YEAR}[/.-](\\d\\d)(?:[/.-](\\d\\d))?${AFTER}`, (y, m, d) => [y, m, d]], // 1997-10-23 or 1997-10
  [`${BEFORE}(\\d{1,2})\\s*[/.-]\\s*${YEAR}${AFTER}`, (m, y) => [y, m]], // 10/1997
  [`${BEFORE}(?:(\\d{1,2})(?:st|nd|rd|th)?\\s+)?${MONTH_NAME}[\\s,.-]*${YEAR}${AFTER}`,
    (d, m, y) => [y, MONTHS.findIndex((name) => name.toLowerCase().startsWith(m.toLowerCase().slice(0, 3))) + 1, d]], // 23 Oct 1997
].map(([pattern, order]) => [new RegExp(pattern, 'gi'), order]);
const HALF_DATE = /(?<![\w/.-])\d{1,2}\/(?:\d{1,2}\/)?\d{0,3}(?![\w/])/g;

/**
 * Takes dates out of a search. They come back as the start of a yyyy-mm-dd date, so "10/1997" is
 * "1997-10". Years on their own are left in the text, and so is anything that isn't a real date.
 */
export function takeDates(text) {
  const dates = [];
  for (const [pattern, order] of DATE_FORMS) {
    text = text.replace(pattern, (found, ...parts) => {
      const [year, month, day] = order(...parts);
      if (month < 1 || month > 12 || (day && (day < 1 || day > 31))) return found;
      dates.push([year, month, day].filter(Boolean).map((n) => String(n).padStart(2, '0')).join('-'));
      return ' ';
    });
  }
  const rest = text.replace(HALF_DATE, ' '); // "10/19", on the way to "10/1997"
  return { dates, rest, half: rest !== text };
}

/** "1997-10-23" as "23 October 1997". The month and the day may be missing. */
export function dateText(date) {
  const [year, month, day] = date.split('-');
  return [day && Number(day), month && MONTHS[month - 1], year].filter(Boolean).join(' ');
}

export const titleCase = (word) => word.charAt(0).toUpperCase() + word.slice(1);
