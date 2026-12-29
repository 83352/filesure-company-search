// Tests product decisions (E4, F2) against the real data.
import { readFileSync } from 'node:fs';
const R = readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8').trim().split(/\r?\n/).slice(1).map(l => l.split(','));
const g = f => { const m = {}; for (const r of R) (m[f(r)] ??= []).push(r); return Object.values(m).filter(a => a.length > 1); };
const p = (t, a, n = 6) => { console.log(`\n${t}: ${a.length} groups`); a.slice(0, n).forEach(x => console.log(x.map(r => r.join(' | ')).join('\n') + '\n')); };
const ym = r => r[4].slice(0, 7);
p('same exact date', g(r => r[4]), 4);
p('same month', g(ym), 0);
p('same name + month', g(r => r[1] + ym(r)));
p('identical on name, old name, state, month, status', g(r => [r[1], r[2], r[3], ym(r), r[5]].join()));
p('identical on name, state, status (no date)', g(r => [r[1], r[3], r[5]].join()), 0);
const D = R.filter(r => r[3] === 'Delhi'); console.log('Delhi total', D.length);
for (const w of ['Kaveriya', 'Trading']) console.log(`Delhi current name has ${w}:`, D.filter(r => r[1].includes(w)).map(r => r[1] + ' ' + r[5]).join('; '), '| old:', D.filter(r => r[2].includes(w)).map(r => r[2] + ' -> ' + r[1]).join('; '));
