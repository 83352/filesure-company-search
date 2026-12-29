// Is a limit of 4 still safe when missing and extra characters count as mistakes too (edit distance)?
import { readFileSync } from 'node:fs';
const N = readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1).map(l => l.split(',')[0]);
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p.at(-1); };
let s = 7; const rnd = n => (s = (s * 48271) % 2147483647) % n;
const h = {}; for (let i = 0; i < 600; i++) for (let j = i + 1; j < 600; j++) { const d = lev(N[i], N[j]); h[d] = (h[d] || 0) + 1; }
console.log('real pairs by edit distance', JSON.stringify(h));
const near = q => { let m = 99, hit = []; for (const n of N) { const d = lev(q, n); if (d < m) { m = d; hit = [n]; } else if (d === m) hit.push(n); } return [m, hit]; };
const T = 2000, C = '0123456789';
for (let k = 1; k <= 5; k++) { let ok = 0, tie = 0, wrong = 0; for (let t = 0; t < T; t++) { const n = N[rnd(600)]; let a = [...n]; for (let e = 0; e < k; e++) { const i = rnd(a.length), o = rnd(3); if (o === 0) a[i] = C[rnd(10)]; else if (o === 1) a.splice(i, 1); else a.splice(i, 0, C[rnd(10)]); } const [, x] = near(a.join('')); !x.includes(n) ? wrong++ : x.length > 1 ? tie++ : ok++; } console.log(k, 'right', ok, 'tie', tie, 'wrong', wrong, 'of', T); }
const st = [...new Set(N.map(n => n.slice(6, 8)))], c = Array(22).fill(0);
for (let t = 0; t < T; t++) c[near('U' + (rnd(90000) + 10000) + st[rnd(10)] + (1985 + rnd(40)) + (rnd(6) ? 'PTC' : 'PLC') + (100000 + rnd(82000)))[0]]++;
let z = 0; console.log('unrelated number within k:', c.slice(0, 8).map((x, k) => k + '=' + (100 * (z += x) / T).toFixed(2) + '%').join(' '));
