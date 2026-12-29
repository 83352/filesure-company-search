// Each test is named after its case in TEST-CASES.md and runs on the real company list.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCompanies, STATUSES } from '../src/data.js';
import { createSearch, MAX_QUERY } from '../src/search.js';
import { toWords } from '../src/text.js';

const companies = parseCompanies(readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8'));
const search = createSearch(companies);
const names = (r) => r.companies.map((c) => c.name);
const numbers = (r) => r.companies.map((c) => c.number);
const note = (r, type) => r.notes.find((n) => n.type === type);
const D1 = 'U16488TG1997PTC100685';
const same = (a, b) => assert.deepEqual(numbers(search(a)), numbers(search(b)));
const { equal, ok, deepEqual } = assert;

test('A1 a full, unique name comes first', () => equal(names(search('Udayan Infra Limited'))[0], 'Udayan Infra Limited'));
test('A2 all 5 companies with the exact name lead', () => {
  const r = names(search('Manthan Logistics Private Limited'));
  ok(r.slice(0, 5).every((n) => n === 'Manthan Logistics Private Limited'));
  equal(r.length, 7);
});
test('A3 7 companies, best status first', () => {
  const r = search('Manthan Logistics');
  equal(r.companies.length, 7);
  deepEqual(r.companies.map((c) => c.status), [...Array(4).fill('Active'), ...Array(3).fill('Amalgamated')]);
});
test('A4 capitals do not matter', () => same('manthan LOGISTICS', 'Manthan Logistics'));
test('A5 Pvt. Ltd. means Private Limited', () => {
  same('Manthan Logistics Pvt. Ltd.', 'Manthan Logistics Private Limited');
  same('Manthan Logistics (P) Ltd', 'Manthan Logistics Private Limited');
  same('M/s Manthan Logistics', 'Manthan Logistics');
});
test('A6 the exact ending wins, the other 6 follow', () => {
  const r = names(search('Manthan Logistics Limited'));
  equal(r[0], 'Manthan Logistics Limited');
  equal(r.length, 7);
});
test('A7 brackets do not matter', () => {
  const r = names(search('Girnar Infra India'));
  equal(r[0], 'Girnar Infra (India) Limited');
  equal(r.length, 3);
});
test('A8 half-typed words work without a correction note', () => {
  const r = search('Manth');
  equal(r.companies.filter((c) => c.name.startsWith('Manthan')).length, 27);
  equal(note(r, 'corrected'), undefined);
});
test('A9 word order does not matter', () => same('Logistics Manthan', 'Manthan Logistics'));
test('A10 65 current names, then old names', () => {
  const r = names(search('chemicals'));
  ok(r.slice(0, 65).every((n) => n.includes('Chemicals')));
  ok(r.length > 65 && r.slice(65).every((n) => !n.includes('Chemicals')));
});
test('A11 Private Limited lists all 506', () => {
  const r = names(search('Private Limited'));
  equal(r.filter((n) => n.endsWith('Private Limited')).length, 506);
  equal(r.slice(0, 506).filter((n) => n.endsWith('Private Limited')).length, 506);
});
test('A12 one letter', () => ok(names(search('M')).slice(0, 27).every((n) => n.startsWith('Manthan'))));
test('A12 names starting with the letter come before names with it in the middle', () => {
  const r = search('H');
  const old = r.companies.findIndex((c) => !toWords(c.name).some((w) => w.startsWith('h')));
  const starts = r.companies.slice(0, old).map((c) => c.name.startsWith('H'));
  ok(starts[0] && starts.includes(false));
  equal(starts.lastIndexOf(true) + 1, starts.indexOf(false));
  for (const [q, first] of [['P', 'Parvatiya'], ['L', 'Lotusfield'], ['I', 'Indrayani']]) ok(names(search(q))[0].startsWith(first), q);
});
test('A15 typing the ending letter by letter never removes a company', () => {
  for (const name of ['Harbourly Agro', 'Aarohan Agro', 'Manthan Logistics']) {
    const all = numbers(search(name)).sort();
    for (const ending of [' Private Limited', ' Pvt Ltd', ' India Limited', ' Limited']) {
      for (let i = 1; i <= ending.length; i++) {
        const r = search(name + ending.slice(0, i));
        deepEqual(numbers(r).sort(), all, name + ending.slice(0, i));
        deepEqual(r.notes, [], name + ending.slice(0, i));
      }
    }
  }
});
test('A16 every matching word is highlighted, the ending too', () => {
  deepEqual(search('Kaveriya Trading Private Limited').highlight, ['kaveriya', 'trading', 'private', 'limited']);
  deepEqual(search('Kaveriya Trading Pvt Ltd').highlight, ['kaveriya', 'trading', 'private', 'limited']);
});
test('A13 a typed state filters', () => {
  for (const q of ['Manthan Logistics Karnataka', 'Manthan Logistics Karnatka', 'Manthan Logistics KA', 'Manthan Logistics karn']) {
    deepEqual(numbers(search(q)), ['U41667KA1994PTC104110'], q);
  }
  equal(search('Karnataka').companies.length, 62);
  equal(search('Tamil Nadu').companies.length, 52);
});
test('A14 a typed year filters', () => deepEqual(numbers(search('Manthan Logistics 1997')), [D1]));

for (const [id, typed, right] of [
  ['B1', 'Manthn Logistics', 'Manthan Logistics'],
  ['B2', 'Mantahn Logistics', 'Manthan Logistics'],
  ['B3', 'Manthhan Logistics', 'Manthan Logistics'],
  ['B4', 'Vasundhara Steels', 'Vasundhra Steels'],
  ['B5', 'Zefirus Electricals', 'Zephyrus Electricals'],
  ['B8', 'Manthn Logistcs', 'Manthan Logistics'],
]) {
  test(`${id} + B10 "${typed}" is corrected, and the page can say so`, () => {
    same(typed, right);
    deepEqual(note(search(typed), 'corrected').text, [right]);
  });
}
test('B6 a space too many', () => same('Blue Peak Infra', 'Bluepeak Infra'));
test('B7 a space missing', () => same('ManthanLogistics', 'Manthan Logistics'));
test('B9 a tie shows both, same first letter first', () => {
  deepEqual(search('Maohan').groups.map((g) => g.title), ['Manthan', 'Aarohan']);
});
test('B11 no such company: Chandika first, Foods second', () => {
  const r = search('Chandika Foods');
  equal(r.kind, 'suggest');
  deepEqual(r.groups.map((g) => [g.title, g.companies.length]), [['Chandika companies', 20], ['Foods companies', 41]]);
});

test('B10 no correction line when nothing matched', () => {
  for (const r of [search('Chandka Foods'), search('Kaveria Trading', { state: 'Delhi' })]) {
    equal(r.kind, 'suggest');
    equal(note(r, 'corrected'), undefined);
  }
  equal(search('Chandka Foods').message.query, 'Chandika Foods');
});

test('C1, C4, C5 an old name finds the renamed company', () => {
  for (const q of ['Everline Foods', 'Everlin Foods', 'Everline Foods Private Limited']) {
    deepEqual(names(search(q)), ['Quillon Agro India Private Limited'], q);
  }
});
test('C2 4 current names, then 3 old ones', () => {
  const r = names(search('Harbourly Electricals'));
  equal(r.length, 7);
  ok(r.slice(0, 4).every((n) => n.startsWith('Harbourly Electricals')));
});
test('C3 current name, then the 2 old ones', () => {
  const r = names(search('Lotusfield Healthcare Pvt Ltd'));
  equal(r.length, 3);
  ok(r[0].startsWith('Lotusfield Healthcare'));
});

test('D1, D2, D3, D5 an exact number gives only that company', () => {
  for (const q of [D1, D1.toLowerCase(), 'U16488 TG 1997 PTC 100685', 'U16488-TG-1997-PTC-100685', `CIN: ${D1}`, 'U16488TG1997PTC1OO685']) {
    deepEqual(numbers(search(q)), [D1], q);
  }
});
test('D4, D8 a near-miss asks "Did you mean?"', () => {
  for (const q of ['U16488TG1997PTC100686', 'L16488TG1997PTC100685', 'U16488TG197PTC100685', 'U16488TG1997PTC1100685', 'U99488TG1997PTC100677']) {
    const r = search(q);
    equal(r.kind, 'suggest', q);
    deepEqual(numbers(r), [D1], q);
  }
});
test('D4 every number is found with one wrong last digit', () => {
  for (const c of companies) {
    const wrong = c.number.slice(0, 20) + ((Number(c.number[20]) + 1) % 10);
    deepEqual(numbers(search(wrong)), [c.number]);
  }
});
test('D4 a number far from everything has no suggestion', () => equal(search('U00000XX1900PTC000000').kind, 'none'));
test('D6 the last 6 digits are enough', () => deepEqual(numbers(search('100685')), [D1]));
test('D7 a half-typed number', () => deepEqual(numbers(search('U16488TG')), [D1]));

test('D7 a few digits from the middle of a number', () => {
  const r = search('1006');
  ok(r.companies.length > 0 && numbers(r).every((n) => n.includes('1006')));
});

test('F1 filters work without a search', () => equal(search('', { state: 'Delhi', status: 'Amalgamated' }).companies.length, 4));
test('F2 right name, wrong state', () => {
  for (const r of [search('Kaveriya Trading', { state: 'Delhi' }), search('Kaveriya Trading Delhi')]) {
    equal(r.kind, 'suggest');
    deepEqual(r.groups.map((g) => [g.title, g.companies.length]), [
      ['Kaveriya Trading in other states', 6],
      ['Kaveriya companies in Delhi', 4],
      ['Trading companies in Delhi', 3],
    ]);
  }
});
test('F3 two states ask the user to keep one', () => {
  deepEqual(note(search('Manthan Logistics Karnataka Kerala'), 'two-states').states, ['Karnataka', 'Kerala']);
  ok(note(search('Manthan Logistics Karnataka', { state: 'Kerala' }), 'two-states'));
});
test('F5 an exact number beats the filters', () => {
  const r = search(D1, { state: 'Kerala' });
  deepEqual(numbers(r), [D1]);
  equal(r.filtersReset, true);
  equal(search(D1, { state: 'Telangana' }).filtersReset, false);
});
test('F7 counts follow the search and the other filter', () => {
  equal(search('').counts.state.Delhi, 70);
  equal(search('Manthan Logistics').counts.state.Telangana, 2);
  equal(search('', { status: 'Amalgamated' }).counts.state.Delhi, 4);
  for (const [state, n] of Object.entries(search('Kaveriya Trading').counts.state)) {
    if (n) equal(search('Kaveriya Trading', { state }).companies.length, n);
  }
});

test('G1, G2 empty input shows everything', () => {
  equal(search('').companies.length, 600);
  equal(search('   ').companies.length, 600);
});
test('G1 the full list is alphabetical, then by status, then newest first', () => {
  const order = search('').companies;
  for (let i = 1; i < order.length; i++) {
    const [a, b] = [order[i - 1], order[i]];
    const byStatus = STATUSES.indexOf(a.status) - STATUSES.indexOf(b.status);
    ok((a.name.localeCompare(b.name) || byStatus || b.incorporated.localeCompare(a.incorporated)) <= 0, `${a.number} ${b.number}`);
  }
});
test('G3, G4 unknown names and nonsense match nothing', () => {
  for (const q of ['Tata Motors', 'Tata Motors Limited', 'asdfghjkl', 'qwerty', 'Reliance Industries', 'Infosys', 'Wipro', 'Adani', 'Paytm', 'Zomato', 'xyz', 'hello world', 'zzzz zzzz']) {
    equal(search(q).kind, 'none', `${q} -> ${names(search(q)).slice(0, 2)}`);
  }
});
test('G3 a known business type is offered, not claimed as a match', () => equal(search('Tata Steel').kind, 'suggest'));
test('G5 symbols', () => {
  equal(search('???').message.type, 'no-letters');
  equal(search('🙂').message.type, 'no-letters');
});
test('G6 Hindi', () => equal(search('मंथन लॉजिस्टिक्स').message.type, 'other-script'));
test('G7 very long input is cut and stays fast', () => {
  const start = performance.now();
  const r = search('the quick brown company manthan '.repeat(200));
  ok(note(r, 'too-long'));
  equal(MAX_QUERY, 200);
  ok(performance.now() - start < 200);
});
test('G8 code is treated as text', () => equal(search('<script>alert(1)</script>').kind, 'none'));
test('G9 an unknown extra word is ignored, and the page can say so', () => {
  const r = search('Manthan Logistics Mumbai');
  equal(r.companies.length, 7);
  deepEqual(note(r, 'ignored').words, ['Mumbai']);
});

test('Every company is found by its own name and by its old name', () => {
  for (const c of companies) {
    ok(`${toWords(names(search(c.name))[0])}` === `${toWords(c.name)}` && numbers(search(c.name)).includes(c.number), c.name);
    if (c.oldName) ok(numbers(search(c.oldName)).includes(c.number), c.oldName);
  }
});
test('Every company survives a missing letter in its first word', () => {
  const missed = [];
  for (const c of companies) {
    const first = c.name.split(' ')[0];
    for (let i = 1; i < first.length; i++) {
      const typo = first.slice(0, i) + c.name.slice(i + 1);
      if (!numbers(search(typo)).includes(c.number)) missed.push(typo);
    }
  }
  deepEqual([...new Set(missed)], []);
});
