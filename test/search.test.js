// Each test is named after its case in TEST-CASES.md and runs on the real company list.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseCompanies, STATUSES } from '../src/data.js';
import { createSearch, MAX_QUERY } from '../src/search.js';
import { numberDifference, toWords } from '../src/text.js';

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
test('A13, A14 the page can say what a typed state or year did', () => {
  deepEqual(note(search('Manthan Logistics Karnatka 1994'), 'narrowed'), { type: 'narrowed', states: ['Karnataka'], statuses: [], dates: ['1994'], except: [] });
  equal(note(search('Manthan Logistics'), 'narrowed'), undefined);
});
test('A17 a typed status filters', () => {
  for (const [q, status] of [['Manthan active', 'Active'], ['Manthan strike off', 'Strike Off'], ['Manthan struck-off', 'Strike Off'], ['Manthan amalgamated', 'Amalgamated'], ['Manthan under liquidation', 'Under Liquidation']]) {
    deepEqual(numbers(search(q)), numbers(search('Manthan', { status })), q);
    deepEqual(note(search(q), 'narrowed').statuses, [status], q);
  }
  equal(search('Strike off').companies.length, companies.filter((c) => c.status === 'Strike Off').length);
});
test('A2, A6 a full name keeps exact and similar names apart', () => {
  const titles = (q) => search(q).groups.map((g) => g.title);
  deepEqual(titles('Manthan Logistics Private Limited'), ['5 companies with exactly this name', '2 with a similar name']);
  deepEqual(titles('Manthan Logistics Pvt Ltd Telangana'), ['']); // both are exact, so nothing to separate
  deepEqual(titles('Manthan Logistics Limited'), ['1 company with exactly this name', '6 with a similar name']);
  deepEqual(titles('Manthan Logistics'), ['']);
  for (const c of companies) {
    const r = search(c.name);
    deepEqual(r.groups.flatMap((g) => g.companies), r.companies, c.name);
  }
});
test('A18 "not active" means every other status', () => {
  const others = numbers(search('Manthan')).filter((n) => companies.find((c) => c.number === n).status !== 'Active');
  equal(others.length, 15);
  for (const q of ['Manthan not active', 'Manthan inactive', 'Manthan non-active', 'manthan NOT Active', 'Manthan no longer active', 'not active Manthan', 'Manthan not act']) {
    deepEqual(numbers(search(q)), others, q);
    deepEqual(note(search(q), 'narrowed').except, ['Active'], q);
    equal(note(search(q), 'ignored'), undefined, q);
  }
  ok(search('Manthan not struck off').companies.every((c) => c.status !== 'Strike Off'));
  equal(search('inactive').companies.length, companies.filter((c) => c.status !== 'Active').length);
  for (const q of ['Manthan not in Kerala', 'Manthan not Kerala', 'Manthan not KL', 'Manthan not in Kerela']) {
    const r = search(q);
    ok(r.companies.length > 20 && r.companies.every((c) => c.state !== 'Kerala'), q);
  }
});
test('A18 "not active" with a status filter', () => {
  ok(search('Manthan not active', { status: 'Strike Off' }).companies.every((c) => c.status === 'Strike Off'));
  const r = search('Manthan not active', { status: 'Active' });
  deepEqual(note(r, 'conflict'), { type: 'conflict', field: 'status', typed: 'not Active', picked: 'Active', query: 'Manthan' });
  ok(r.companies.length && r.companies.every((c) => c.status !== 'Active'));
});
test('A19 a name with a number, or part of one', () => {
  for (const q of ['Manthan Logistics 100685', '100685 Manthan Logistics', 'Manthn Logistics 100685', 'Manthan 100685', 'Harbourly 100685', 'Manthan Logistics U16488TG', 'company number 100685', `Manthan Logistics ${D1}`]) {
    deepEqual(numbers(search(q)), [D1], q);
  }
  for (const c of companies) deepEqual(numbers(search(`${c.name} ${c.number.slice(-6)}`)), [c.number]);
});
test('A19 a name and a number that do not belong together', () => {
  const groups = (q, f) => search(q, f).groups.map((g) => [g.title, g.companies.length]);
  deepEqual(groups('Everline 100685'), [['Company with this number', 1], ['Everline companies', 27]]);
  deepEqual(groups('Manthan Logistics 100686'), [['Manthan Logistics companies', 7]]);
  deepEqual(groups('Manthan Logistics U16488TG1997PTC100686'), [['Closest company number', 1], ['Manthan Logistics companies', 7]]);
  deepEqual(groups('Manthan Logistics 100685', { state: 'Kerala' })[0], ['Company with this number', 1]);
  deepEqual(numbers(search('Tata Motors 100685')), [D1]);
  equal(search('Tata Motors 100686').kind, 'none');
});
test('A20 a typed month or full date filters', () => {
  for (const q of ['10/1997', '10-1997', '10.1997', '1997-10', 'Oct 1997', 'october, 1997', '23/10/1997', '23-10-1997', '1997-10-23', '23 Oct 1997', '23rd October 1997']) {
    deepEqual(numbers(search(`Manthan Logistics ${q}`)), [D1], q);
  }
  equal(search('03/1997').companies.length, companies.filter((c) => c.incorporated.startsWith('1997-03')).length);
  equal(search('3/1997').companies.length, search('March 1997').companies.length);
  deepEqual(note(search('Manthan Logistics 13/1997'), 'ignored').words, ['13']);
  for (const q of ['Manthan Logistics 10/', 'Manthan Logistics 10/19']) {
    equal(search(q).companies.length, 7, q);
    ok(note(search(q), 'half-date'), q);
  }
});
test('A20 the wrong month offers the same year first', () => {
  const r = search('Manthan Logistics 03/1997');
  equal(r.kind, 'suggest');
  equal(r.message.where, ' from March 1997');
  deepEqual(r.groups.map((g) => [g.title, g.companies.length]), [['Manthan Logistics from 1997', 1], ['Manthan Logistics from other dates', 6]]);
  equal(r.companies[0].number, D1);
});
test('A21 "companies in" a state is the same as the state filter', () => {
  const forms = {
    Kerala: ['companies in kerala', 'Kerala companies', 'all companies in Kerala', 'companies registered in Kerala', 'companies in KL', 'companies in kerla'],
    'Tamil Nadu': ['companies in tamil nadu', 'companies in tamilnadu', 'companies in TN', 'companies in tn', 'TN', 'tamilnadu', 'companies in tamil naadu', 'Tamil Nadu'],
    Karnataka: ['companies in KA', 'companies in ka'],
    Telangana: ['companies in TS', 'companies in TG'],
    'West Bengal': ['companies in west b', 'westbengal', 'WB'],
  };
  for (const [state, queries] of Object.entries(forms)) {
    for (const q of queries) deepEqual(numbers(search(q)), numbers(search('', { state })), q);
  }
  equal(search('active companies in kerala').companies.length, search('', { state: 'Kerala', status: 'Active' }).companies.length);
  same('Manthan in TN', 'Manthan Tamil Nadu');
  ok(names(search('West b'))[0].startsWith('Westbrooke'));
  ok(names(search('Ka'))[0].startsWith('Kaveriya'));
});
test('A21 results never vanish while "companies in ..." is typed', () => {
  for (const state of ['Tamil Nadu', 'West Bengal', 'Uttar Pradesh', 'Kerala', 'Karnataka', 'Maharashtra', 'Delhi']) {
    for (let i = 1; i <= state.length; i++) {
      const r = search(`companies in ${state.slice(0, i)}`);
      equal(r.kind, 'list', state.slice(0, i));
      ok(r.companies.some((c) => c.state === state), state.slice(0, i));
    }
  }
  equal(search('companies in').companies.length, 600);
});
test('A21 a place that is not in the list', () => {
  deepEqual(search('companies in Punjab').message, { type: 'place', place: 'Punjab' });
  equal(search('companies in Mumbai').message.type, 'city');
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
test('B6 a space too many', () => {
  same('Blue Peak Infra', 'Bluepeak Infra');
  same('Kaveri ya Trading', 'Kaveriya Trading');
  same('Chandika Textile s', 'Chandika Textiles');
});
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
test('D4 the page can mark what is different', () => {
  const kinds = (typed) => {
    const { typed: inTyped, actual, ...counts } = search(typed).differences[D1];
    return [inTyped, actual, Object.entries(counts).filter(([, n]) => n).flat()];
  };
  deepEqual(kinds('U16488TG1997PTC100686'), [[20], [20], ['different', 1]]);
  deepEqual(kinds('U16488TG197PTC100685'), [[], [9], ['missing', 1]]);
  deepEqual(kinds('U16488TG1997PCT100685'), [[14, 13], [14, 13], ['swapped', 1]]);
  deepEqual(numberDifference('AB1', 'AB1'), { typed: [], actual: [], different: 0, missing: 0, extra: 0, swapped: 0 });
});
test('D5, D9 a corrected number is never silent', () => {
  equal(search(D1).notes.length + search(`CIN: ${D1}`).notes.length + search(`CIN No.${D1} dated 2020`).notes.length, 0);
  equal(search('U16488 TG 1997 PTC 100685').notes.length, 0);
  ok(note(search('U16488TG1997PTC1OO685'), 'number-letters'));
  deepEqual(note(search(`${D1}5`), 'number-extra'), { type: 'number-extra', number: D1, length: 22 });
});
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
  deepEqual(note(search('Manthan Logistics Karnataka Kerala'), 'two-choices').choices, ['Karnataka', 'Kerala']);
});
test('F3 a typed state or status beats the filter, and the other one is offered', () => {
  const state = search('Manthan Karnataka', { state: 'Kerala' });
  ok(state.companies.every((c) => c.state === 'Karnataka'));
  deepEqual(note(state, 'conflict'), { type: 'conflict', field: 'state', typed: 'Karnataka', picked: 'Kerala', query: 'Manthan' });
  equal(note(search('Manthan New Delhi', { state: 'Kerala' }), 'conflict').query, 'Manthan');
  equal(note(search('Manthan struck off', { status: 'Active' }), 'conflict').query, 'Manthan');
  equal(note(search('Manthan Karnataka', { state: 'Karnataka' }), 'conflict'), undefined);
});
test('F2 only the full name starts open', () => {
  deepEqual(search('Kaveriya Trading Delhi').groups.map((g) => Boolean(g.open)), [true, false, false]);
  ok(search('Chandika Foods').groups.every((g) => !g.open));
});
test('F5 a mistyped number outside the filters clears them', () => {
  equal(search('U16488TG1997PTC100686', { state: 'Kerala' }).filtersReset, true);
  equal(search('U16488TG1997PTC100686', { state: 'Telangana' }).filtersReset, false);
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
  deepEqual(note(search('Manthan Logistics Paris'), 'ignored').words, ['Paris']);
});
test('G10 a city is answered with its state', () => {
  const r = search('Manthan Logistics Mumbai');
  deepEqual(note(r, 'city'), { type: 'city', city: 'Mumbai', state: 'Maharashtra', inState: 1, query: 'Manthan Logistics' });
  equal(search('Manthan Logistics', { state: 'Maharashtra' }).companies.length, 1);
  equal(note(search('Manthan Logistics Mumbai', { state: 'Kerala' }), 'city').inState, null);
  equal(note(search('Manthan Logistics Navi Mumbai'), 'city').city, 'Navi Mumbai');
  deepEqual(search('Bangalore').message, { type: 'city', city: 'Bangalore', state: 'Karnataka' });
  equal(search('Mumbai Maharashtra').companies.length, search('Maharashtra').companies.length);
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

test('A22 a half-typed status, year or "companies" gives no false message', () => {
  for (const [half, full] of [['act', 'active'], ['str', 'strike off'], ['liq', 'liquidation'], ['under l', 'under liquidation'], ['ama', 'amalgamated'], ['inact', 'inactive']]) {
    same(`Manthan ${half}`, `Manthan ${full}`);
  }
  for (const half of ['Manthan 19', 'Manthan not']) equal(note(search(half), 'ignored'), undefined);
  same('active com', 'active companies');
});
test('A23 words around a name are skipped', () => {
  for (const [typed, name] of [['Formerly Everline Foods', 'Everline Foods'], ['Messrs Manthan Logistics', 'Manthan Logistics'], ['Manthan or Udayan', 'Manthan Udayan'], ['Manthan Logistics PvtLtd', 'Manthan Logistics Pvt Ltd']]) {
    same(typed, name);
    equal(note(search(typed), 'ignored'), undefined);
  }
  ok(names(search('or'))[0].startsWith('Orchidale'));
});
test('A24 more than one year', () => {
  for (const typed of ['1997 1998', '1997-1998', '1997 and 1998']) {
    const r = search(typed);
    ok(r.companies.length && r.companies.every((c) => /^199[78]/.test(c.incorporated)));
    deepEqual(note(r, 'narrowed').dates, ['1997', '1998']);
  }
});
test('D10 several numbers pasted together', () => {
  const other = 'U26441RJ1988PLC100137';
  deepEqual(numbers(search(`${D1}, ${other}`)), [D1, other]);
  equal(search(`${D1}, ${other}`, { state: 'Kerala' }).filtersReset, true);
  deepEqual(note(search(`${D1} U99999RJ1988PLC999999`), 'ignored').words, ['U99999RJ1988PLC999999']);
});
test('G11 words with a meaning in JavaScript are ordinary words', () => {
  for (const word of ['constructor', 'valueOf', 'hasOwnProperty']) equal(search(word).kind, 'none');
});
