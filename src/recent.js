// The last 5 searches, kept only in this browser. If storage is blocked, the feature quietly does nothing.

const KEY = 'recent-searches';
const MAX = 5;

export function list() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((q) => typeof q === 'string').slice(0, MAX) : [];
  } catch {
    return [];
  }
}

export function add(query) {
  const others = list().filter((q) => q.toLowerCase() !== query.toLowerCase());
  try {
    localStorage.setItem(KEY, JSON.stringify([query, ...others].slice(0, MAX)));
  } catch {
    // Private browsing or full storage: searching still works.
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing was saved in the first place.
  }
}
