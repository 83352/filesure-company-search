// How many wrong characters can a company number have before "Did you mean?" becomes unreliable?
import { readFileSync } from 'node:fs';
const N = readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1).map(l => l.split(',')[0]);
let s = 7; const rnd = n => (s = (s * 48271) % 2147483647) % n;   // fixed seed: same result every run
const D = '0123456789', L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const other = c => { const set = D.includes(c) ? D : L; let x; do x = set[rnd(set.length)]; while (x === c); return x; };
const dist = (a, b) => { let d = 0; for (let i = 0; i < 21; i++) d += a[i] !== b[i]; return d; };
const nearest = q => { let m = 99, hit = []; for (const n of N) { const d = dist(q, n); if (d < m) { m = d; hit = [n]; } else if (d === m) hit.push(n); } return [m, hit]; };
const T = 5000;
console.log('A) real number typed with k wrong characters');
for (let k = 1; k <= 8; k++) { let only = 0, tie = 0, wrong = 0;
  for (let t = 0; t < T; t++) { const n = N[rnd(600)], a = [...n], p = new Set(); while (p.size < k) p.add(rnd(21)); for (const i of p) a[i] = other(a[i]);
    const [, h] = nearest(a.join('')); if (!h.includes(n)) wrong++; else if (h.length > 1) tie++; else only++; }
  console.log(k, 'only right one', (100 * only / T).toFixed(2) + '%', 'tie', (100 * tie / T).toFixed(2) + '%', 'wrong company', (100 * wrong / T).toFixed(2) + '%'); }
console.log('B) valid-looking number of a company NOT in the list: chance something is within k');
const st = [...new Set(N.map(n => n.slice(6, 8)))], c = Array(22).fill(0);
for (let t = 0; t < T; t++) { const q = 'U' + String(rnd(90000) + 10000) + st[rnd(10)] + (1985 + rnd(40)) + (rnd(6) ? 'PTC' : 'PLC') + String(100000 + rnd(82000)); c[nearest(q)[0]]++; }
let sum = 0; for (let k = 0; k <= 8; k++) { sum += c[k]; console.log(k, (100 * sum / T).toFixed(2) + '%'); }
