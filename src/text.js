// Text helpers: cleaning up what people type, and measuring how close two words are.

/** Splits text into lower-case words, with "Pvt. Ltd." style endings written in full. */
export function toWords(text) {
  const words = text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^\s*m\/s\b\.?/, ' ') // "M/s Manthan Logistics" is common on Indian invoices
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

export const titleCase = (word) => word.charAt(0).toUpperCase() + word.slice(1);
