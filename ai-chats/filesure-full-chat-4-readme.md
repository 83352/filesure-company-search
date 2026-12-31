## User (2026-12-29T12:43:49.675Z)

Go through the entire codebase and create a clean, readable, simple readme that clearly explains the problem, the features, tech stack, the why we did what we did. Make it visually appealing without going overboard, add screenshots, diagrams and any other relevant visuals. Keep it concise, avoid extra fluff, emojis, or ai generated mistakes.

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:43:53.762Z)

```json
{
  "intro": "I'll read the whole codebase, capture real screenshots, then write and check the README.",
  "scope": "first_task",
  "items": [
    {
      "content": "Read the codebase and docs",
      "status": "in_progress"
    },
    {
      "content": "Run the page and tests",
      "status": "pending"
    },
    {
      "content": "Capture screenshots",
      "status": "pending"
    },
    {
      "content": "Write README with diagrams",
      "status": "pending"
    },
    {
      "content": "Check claims, links and rendering",
      "status": "pending"
    },
    {
      "content": "Update HANDOFF.md",
      "status": "pending"
    }
  ]
}
```

## Tool result (2026-12-29T12:43:53.884Z)

```
Plan shown (6 steps). If a plan the user agreed has steps left, end your answer on whether to go on with it.
```

## Tool call: Bash (2026-12-29T12:43:54.442Z)

```json
{
  "command": "git ls-files | xargs wc -c; git log --format='%h %ad %s' --date=short; ls -la; git remote -v; cat package.json PRODUCT.md; cat README.md HANDOFF.md 2>/dev/null",
  "description": "List files, history and read top-level docs"
}
```

## Tool result (2026-12-29T12:43:55.356Z)

```
    60 .gitignore
   744 CLAUDE.md
 11578 DESIGN.md
  3796 PRODUCT.md
  2011 README.md
 15623 TEST-CASES.md
  4456 assets/hind/hind-400-latin-ext.woff2
  8632 assets/hind/hind-400-latin.woff2
  4540 assets/hind/hind-600-latin-ext.woff2
  8728 assets/hind/hind-600-latin.woff2
   246 assets/icon.svg
 61117 data/companies.csv
  4129 index.html
   150 package.json
  1188 scripts/check-decisions.mjs
  1836 scripts/check-number-limit.mjs
  4296 scripts/find-examples.mjs
  3417 scripts/profile-data.mjs
  1880 scripts/simulate-number-typos.mjs
 34895 src/app.js
  2826 src/data.js
   797 src/recent.js
 33784 src/search.js
 22120 src/styles.css
  5781 src/text.js
 24077 test/search.test.js
262707 total
2fb46c5 2026-12-29 Fix search edge cases found in the final audit
3a58a82 2026-12-29 Show paid-up capital once in company details
7753e54 2026-12-29 Redesign the page for phone, tablet, laptop and wide screens
26b5db2 2026-12-29 Remove sample-data wording and use the full width of company details
73088f0 2026-12-29 Understand status, number, date and state in searches; design fixes
24d649e 2026-12-29 Add live link to README
2506f26 2026-12-29 Add company search page
total 102
drwxr-xr-x 1 tmanc 197609     0 Dec 29 18:07 .
drwxr-xr-x 1 tmanc 197609     0 Dec 28 19:50 ..
drwxr-xr-x 1 tmanc 197609     0 Dec 29 18:13 .git
-rw-r--r-- 1 tmanc 197609    60 Dec 29 08:55 .gitignore
drwxr-xr-x 1 tmanc 197609     0 Dec 29 12:15 .impeccable
-rw-r--r-- 1 tmanc 197609   744 Dec 29 11:32 CLAUDE.md
-rw-r--r-- 1 tmanc 197609 11578 Dec 29 12:59 DESIGN.md
-rw-r--r-- 1 tmanc 197609  3958 Dec 29 18:07 HANDOFF.md
-rw-r--r-- 1 tmanc 197609  3796 Dec 29 12:59 PRODUCT.md
-rw-r--r-- 1 tmanc 197609  2011 Dec 29 08:58 README.md
-rw-r--r-- 1 tmanc 197609 15623 Dec 29 17:50 TEST-CASES.md
drwxr-xr-x 1 tmanc 197609     0 Dec 29 12:59 assets
drwxr-xr-x 1 tmanc 197609     0 Dec 28 16:06 data
-rw-r--r-- 1 tmanc 197609  4129 Dec 29 12:59 index.html
-rw-r--r-- 1 tmanc 197609   150 Dec 28 18:40 package.json
drwxr-xr-x 1 tmanc 197609     0 Dec 28 18:35 scripts
drwxr-xr-x 1 tmanc 197609     0 Dec 29 13:10 src
drwxr-xr-x 1 tmanc 197609     0 Dec 29 11:32 test
origin	https://github.com/83352/filesure-company-search.git (fetch)
origin	https://github.com/83352/filesure-company-search.git (push)
{
  "name": "company-search",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test",
    "start": "npx --yes serve ."
  }
}
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Chartered accountants (CAs), lawyers and business owners in India who need to find one particular company. All three matter equally: no group wins when needs conflict, so each choice must work for both frequent and first-time users.

They may have a full name, half a name, an old name, a misspelling, or a company number copied from a document.

## Product Purpose

Company search finds the right company in a list, even when the name is misspelt, out of date or half typed. It succeeds when people can recognise their company among similar ones, and are never led to the wrong one.

## Positioning

It doesn't guess the one company someone means. It shows the companies they could be looking for, with enough detail to recognise the right one.

## Operating Context

- People search by name, old name or company number, and can filter by one state and one status.
- Several companies can share the same name. Company number, state, registration date, status and old name tell them apart.
- CAs and lawyers copy company numbers into forms, and may paste numbers from PDFs with spaces or dashes.
- Used on laptops and phones.

## Capabilities and Constraints

Current behaviour is recorded in `TEST-CASES.md`; cases marked DRAFT there are not yet confirmed.

- Results update while typing. With nothing typed, the full list can be browsed and filtered.
- Selecting a company opens its full details, beside the list on a laptop and over it on a tablet or phone, buttons to copy its number or its name and number, and any companies with the same name.
- The page address holds the search, so refresh, Back and shared links keep it. The last 5 searches stay on the device and can be cleared.
- Typed states, statuses, years and cities are understood. The page says when it corrected or narrowed a search.
- Search runs in the browser on 600 rows. The full MCA register would need a search server.
- Today it is a static page with no build step and no dependencies.

**Open to change:** the owner has set no fixed limits on future design work. Current behaviour, technology and screen-size support describe today's product; they are not permanent commitments. When behaviour changes, update the test cases, tests and code together.

**Terms:** company number, old name ("Formerly"), registered, paid-up capital. Statuses: Active, Under Liquidation, Amalgamated, Strike Off.

## Brand Commitments

- Voice: plain English for CAs, lawyers and business owners.
- The page currently carries the FileSure name. The name, colours, icon and look are not binding.

## Evidence on Hand

- `data/companies.csv`: 600 made-up companies. The README says so; the page does not, to keep it uncluttered. Do not claim on the page that this is the real register.
- `TEST-CASES.md`: worked examples from the list, covered by `test/search.test.js` where they concern searching.
- `scripts/`: data checks behind the search decisions.
- There are no testimonials, usage figures, customer names or user research. Do not invent any.

## Product Principles

1. Show the possible companies; don't guess one.
2. Give enough detail to tell companies with the same name apart.
3. Say plainly when something was corrected, left out or not found.
4. Never show unrelated companies just to fill an empty result.
5. Serve frequent and first-time users equally.

## Accessibility & Inclusion

No formal standard has been chosen. The test cases currently cover keyboard use, announced result counts, status written in words as well as colour, focus kept in place, control edges at 3:1 contrast, and a 360 px phone layout. It has not been tested on a real phone or with a real screen reader.
# Company search

Finds the right company in a list of 600 made-up companies, even when the name is misspelt, out of date or half typed.

**Live page:** https://filesure-company-search-seven-ivory.vercel.app

**Guiding rule:** we don't guess the one company someone means. We show the companies they could be looking for, with enough detail to recognise the right one.

## Run it

It is a plain web page: no build step and nothing to install. It needs a local server because browsers don't load the CSV from a file path.

    python -m http.server 4173    # then open http://127.0.0.1:4173
    npm test                      # needs Node 20 or newer

## How the parts connect

    data/companies.csv -> src/data.js -> src/search.js -> src/app.js -> the page
                          reads rows     finds, ranks     draws results
                                         src/text.js      src/recent.js
                                         spelling, sound  last 5 searches

`search.js` knows nothing about the page: text and filters go in, a result comes out. That is why every case in [TEST-CASES.md](TEST-CASES.md) that concerns searching can be an automatic test on the real list.

Example, `Manthn Logistics`:
1. `text.js` splits it into `manthn` and `logistics`.
2. No known word starts with `manthn`, so `search.js` takes the closest one: `manthan`, one letter away.
3. Seven companies have both words. Name match decides the order, then status, Active first.
4. `app.js` draws them under "Showing search results for Manthan Logistics".

## Decisions

- **Search runs in the browser.** 600 rows is a small file, so results appear while typing. The full MCA register would need a search server instead.
- **Company numbers may have up to 4 mistakes.** `scripts/check-number-limit.mjs` shows this is safe for this list. A larger list would need a lower limit.
- **The page address holds the search**, so refresh, Back and shared links keep it.
- **Recent searches stay on the device** and can be cleared.
# Handoff (29 Dec 2026)

**Done:** decisions in TEST-CASES.md, search, working page.

**Feedback round 1 (29 Dec), all done:** names starting with the typed letter come first (A12); a half-typed ending never removes results (A15); endings are highlighted (A16); typing keeps the scroll position (H11); suggestion sections start closed (B9, B11, F2); one message for a wrong number (D4); Reset sits beside the "No company…" headline, so no empty row above it; no correction line when nothing matched (B10); default order confirmed and tested (G1).

**State:** pushed to https://github.com/83352/filesure-company-search (public, branch main). Live: https://filesure-company-search-seven-ivory.vercel.app (Vercel; every push to main deploys). filesure-company-search.vercel.app without "-seven-ivory" is someone else's site. HANDOFF.md and .impeccable/ are kept out of git. Teja is trying the prototype.

**Design setup (29 Dec):** PRODUCT.md written from the repo and Teja's answers: all three user groups equal, FileSure look not binding, no fixed limits on design work. No formal accessibility standard.

**Design critique (29 Dec):** 28/40, 32 findings. All 32 addressed and published. 63 tests pass; checked in a browser at 1280, 360 and 740x360. Teja's choices: H11 stays, with a "Best matches above" button; exact and similar names under two open headings (A2); first full-name suggestion group starts open (F2); full state names on phones (E4).

**Typed searches (29 Dec):** `Manthan not active`, `Manthan Logistics 100685`, `Manthan Logistics 10/1997` and `companies in TN` all work (A18 to A21). Published in 73088f0 (main); `critique-fixes` is fully merged. 72 tests pass; checked in a browser at 360 and laptop width. Known limits: "not 1997" and "after 1997" show 1997, with a note that the extra word was left out; "not active or struck off" shows Strike Off.

**Decluttered (29 Dec):** sample/made-up wording removed from the page (README still says it); popup facts sit two to a row, on phones the number and status take a full row. Published in 26b5db2 (main).

**Redesign (29 Dec):** "Railway blue", chosen by Teja. Published in 7753e54 (main). Blue holds the controls, yellow marks only matches and differences. Four layouts: phone, tablet from 768px, laptop from 1024px, wide from 1344px. Details open beside the list from 1024px, slide in on tablets, fill the screen on phones. Independent design review asked for 5 fixes; all done, not re-reviewed. 72 tests pass; checked in a browser from 320 to 1920px. DESIGN.md records the rules. Hind font replaces Geist.

**Capital (29 Dec):** the details show one amount, in lakh or crore; the repeated full figure is gone, and so is the capital line on same-name companies. Published in 3a58a82 (main).

**Final audit (29 Dec):** fixed `constructor` listing all companies, stray spaces inside words, several pasted numbers, half-typed statuses and "companies", several years, "Formerly ..."/"Messrs"/"or", identical lists no longer redrawn. New cases A22 to A24, D10, G11 (DRAFT). 77 tests pass. Published in 2fb46c5 (main).

**Open**
- "after 1997" and "before 2000" are not understood. Drawing all 600 rows takes about 90 ms on this laptop.
- Known limits of typed searches, above, are not fixed.
- Cases marked DRAFT in TEST-CASES.md stay that way until Teja confirms them.
- Submit the "-seven-ivory" link, not the shorter one.
- Teja tried the live page on a phone (29 Dec): works. Not tested with a real screen reader.

**Next**
1. Optional: rerun `/impeccable critique` for a new score.
2. Chat export: the design chat is in `Downloads/filesure-company-search-chat.md` (29 Dec, messages only). Still to do: Teja checks it, export the project's other chats, copy them into `ai-chats/`.
3. Teja records the video himself (about 5 minutes, no script) and submits.

**Key files:** src/search.js, src/app.js, src/styles.css, test/search.test.js, TEST-CASES.md, README.md, PRODUCT.md, DESIGN.md
```

## Tool call: Bash (2026-12-29T12:43:57.386Z)

```json
{
  "command": "cat TEST-CASES.md; cat DESIGN.md | head -120",
  "description": "Read the test cases and design rules"
}
```

## Tool call: Bash (2026-12-29T12:43:57.494Z)

```json
{
  "command": "cat src/search.js",
  "description": "Read the search logic"
}
```

## Tool call: Bash (2026-12-29T12:43:58.221Z)

```json
{
  "command": "cat src/text.js src/data.js src/recent.js index.html .gitignore; head -4 data/companies.csv",
  "description": "Read helpers, data loader and HTML"
}
```

## Tool call: Bash (2026-12-29T12:43:58.797Z)

```json
{
  "command": "cat src/app.js",
  "description": "Read the page code"
}
```

## Tool call: Bash (2026-12-29T12:43:59.696Z)

```json
{
  "command": "cat scripts/*.mjs; for f in scripts/*.mjs; do echo \"=== $f\"; node $f | head -60; done; npm test 2>&1 | tail -12; node --version; grep -n \"@media\\|^:root\" -A3 src/styles.css | head -60",
  "description": "Read and run the data checks and the tests"
}
```

## Tool result (2026-12-29T12:44:00.283Z)

```
<persisted-output>
Output too large (34.1KB). Full output saved to: C:\Users\tmanc\.claude\projects\C--Users-tmanc-Desktop-filesure-company-search\99bca5bf-7fcb-459e-8f13-103ea2f701d9\tool-results\b9d5eskqm.txt

Preview (first 2KB):
// The page: reads the search box and filters, asks search.js, and draws what comes back.
// The page address (?q=…&state=…&status=…&company=…) is the single record of what's on screen,
// so refresh, Back and shared links all work the same way.

import { parseCompanies, STATE_CODES, STATUSES } from './data.js';
import { createSearch, ENDINGS, MAX_QUERY } from './search.js';
import { dateText, titleCase, toWords } from './text.js';
import * as recent from './recent.js';

const $ = (id) => document.getElementById(id);
const ui = Object.fromEntries(
  ['query', 'state', 'status', 'notes', 'total', 'reset', 'results', 'announce', 'details', 'recent', 'form', 'panel', 'searchbar'].map((id) => [id, $(id)]),
);
const GROUP_PREVIEW = 5;
const OPEN_GROUP_PREVIEW = 3; // shorter, so the headings below a group that starts open stay in view
const TITLE = document.title;
const wide = matchMedia('(min-width: 64rem)'); // room for the details beside the list; must match styles.css

let companies = [];
let search = null;
let tooLong = false;
const toggledGroups = new Set(); // groups the user has opened, or closed if they start open
const fullGroups = new Set(); // groups where the user also pressed "Show all"
let searchDone = false; // the search was used, so the next one gets its own step in Back

// ---------- Small helpers ----------

const escape = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const short = (text, max = 60) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);
const quote = (text) => `“${escape(short(text))}”`;
const andList = (items, word = 'and') => new Intl.ListFormat('en-IN', { type: word === 'or' ? 'disjunction' : 'conjunction' }).format(items);
const plural = (n) => `${n.toLocaleString('en-IN')} ${n === 1 ? 'company' : 'companies'}`;
const monthYear = (date) => `${date.slice(5, 7)}/${date.slice(0, 4)}`;
...
</persisted-output>
```

## Tool result (2026-12-29T12:44:00.293Z)

```
<persisted-output>
Output too large (33KB). Full output saved to: C:\Users\tmanc\.claude\projects\C--Users-tmanc-Desktop-filesure-company-search\99bca5bf-7fcb-459e-8f13-103ea2f701d9\tool-results\bl7oy7feb.txt

Preview (first 2KB):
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
...
</persisted-output>
```

## Tool result (2026-12-29T12:44:00.373Z)

```
# Test cases: company search

Every example uses the real company list, unless it says otherwise.
Expected answers marked DRAFT were proposed by the AI and are waiting for review. PENDING means still being discussed.
★ = a real product choice. The rest have a conventional answer.

**Guiding rule:** we don't guess the one company the user means. We show the companies they could be looking for, with enough detail to recognise the right one.

## A. Finding by name

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| A1 | `Udayan Infra Limited` | Full exact name, only one such company | DRAFT: That company first |
| A2 ★ | `Manthan Logistics Private Limited` | Exact name of 5 companies | All 5 shown under "5 companies with exactly this name", then "2 with a similar name". Both parts stay open |
| A3 ★ | `Manthan Logistics` | 7 companies: Private Limited, Limited and India versions | DRAFT: All 7, Active first |
| A4 | `manthan LOGISTICS` | Mixed capitals | DRAFT: Same as A3 |
| A5 | `Manthan Logistics Pvt. Ltd.` | Short form and full stops; the list says Private Limited | DRAFT: Same as A2 |
| A6 ★ | `Manthan Logistics Limited` | Exact name of 1 company, but 6 others differ only in the ending | DRAFT: "1 company with exactly this name", then "6 with a similar name" |
| A7 | `Girnar Infra India` | Registered as `Girnar Infra (India) Limited`; 2 other Girnar Infra companies have no India | DRAFT: Girnar Infra (India) Limited first, then the 2 others |
| A8 | `Manth` | Still typing, half a word | DRAFT: All names with a word starting "Manth" |
| A9 | `Logistics Manthan` | Words in the wrong order | DRAFT: Same as A3 |
| A10 ★ | `chemicals` | Business type only, 65 companies | DRAFT: All 65, then companies with Chemicals in an old name |
| A11 ★ | `Private Limited` | Matches 506 companies, so it tells us nothing | List the 506 Private Limited companies |
| A12 ★ | `M` | One letter | Names starting with M first, then names with another word starting with M. `H` gives Harbourly before Healthcare |
| A13 ★ | `Manthan Logistics Karnataka` | State typed in the search box | Karnataka is treated as the state: Manthan Logistics in Karnataka. The page says "Showing only companies in Karnataka" |
| A14 ★ | `Manthan Logistics 1997` | Year typed in the search box | DRAFT: 1997 is treated as the year: Manthan Logistics created in 1997. The page says "registered in 1997" |
| A15 ★ | `Harbourly Agro P`, then `Pr` | P could be Private, Packaging or Parvatiya | The same 3 companies all the way through "Private Limited": an ending, even half typed, changes the order but never removes a company |
| A16 | `Kaveriya Trading Private Limited` | The ending decides only the order, so is it highlighted? | Every typed word that matches is highlighted, including Private Limited. A name where only the ending matches is not. Under "exactly this name" nothing is, as every word would be |
| A17 | `Manthan active`, `Manthan struck off` | Status typed in the search box | DRAFT: Treated as the status, like a typed state, and the page says so |
| A18 ★ | `Manthan not active`, `Manthan inactive` | Reading only "active" would show the opposite | Manthan companies with any other status, and the page says "not Active". Works for every status, and for states: `Manthan not in Kerala` |
| A19 ★ | `Manthan Logistics 100685` | A name and part of a company number together | Only the company that has both. If the two don't belong together, say so, then show the company with that number and the companies with that name |
| A20 ★ | `Manthan Logistics 10/1997` | A month, or a full date, in many styles: `10/1997`, `Oct 1997`, `23/10/1997`, `1997-10-23` | Only companies registered then. Day comes before month. If the month is wrong (`03/1997`), say so and offer the same year first |
| A21 ★ | `companies in kerala`, `companies in tamilnadu`, `TN` | A sentence, a missing space, a short code | The same list as choosing that state in the filter. `KA` alone could start Kaveriya, so it is a state only after "in", or in capitals beside other words. A place not in the list (`companies in Punjab`) says which states are |
| A22 | `Manthan act`, `Manthan 19`, `active com` | Still typing a status, a year or "companies" | DRAFT: A status counts from its third letter. No "nothing matches" message for the start of a year, "not" or "companies" |
| A23 | `Formerly Everline Foods`, `Messrs Manthan Logistics`, `Manthan or Udayan` | Words around the name, some copied from this page | DRAFT: Those words are skipped |
| A24 | `1997 and 1998` | More than one year | DRAFT: Companies registered in either year, and the page says so |

## B. Spelling mistakes

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| B1 | `Manthn Logistics` | Missing letter | DRAFT: Manthan Logistics results, with the B10 line |
| B2 | `Mantahn Logistics` | Two letters swapped | DRAFT: Same as B1 |
| B3 | `Manthhan Logistics` | Extra letter | DRAFT: Same as B1 |
| B4 | `Vasundhara Steels` | Common real-life spelling; the list says Vasundhra | DRAFT: Vasundhra Steels results, with the B10 line |
| B5 | `Zefirus Electricals` | Spelled by sound; the list says Zephyrus | DRAFT: Zephyrus Electricals results, with the B10 line |
| B6 | `Blue Peak Infra`, `Kaveri ya Trading` | Space added anywhere in a word, often from a PDF | DRAFT: Bluepeak Infra and Kaveriya Trading results |
| B7 | `ManthanLogistics` | Space missing | DRAFT: Manthan Logistics results |
| B8 | `Manthn Logistcs` | A mistake in both words | DRAFT: Same as B1 |
| B9 ★ | `Maohan` | Equally close to Manthan and Aarohan | Both groups, Manthan first: on a tie, the name sharing the typed first letter wins. Both start closed, as neither is likelier |
| B10 ★ | `Manthn Logistics` | Should the page say it corrected the spelling? | "Showing search results for {correct spelling}" under the search bar, only when something was corrected, not for half-typed words. Left out when no company matches (`Chandka Foods`), where the page says "No company called Chandika Foods" |
| B11 ★ | `Chandika Foods` | Both words are real, but no company has this name | Say no company has this name, then Chandika companies first and Foods second. Both start closed so neither is missed; opening one shows 5 plus "Show all" |

## C. Old names

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| C1 ★ | `Everline Foods` | Only an old name; the company is now Quillon Agro India | DRAFT: Quillon Agro India, marked "Formerly Everline Foods Pvt Ltd" |
| C2 ★ | `Harbourly Electricals` | Current name of 4 companies and old name of 3 others | 4 current-name companies first, then the 3 old-name ones |
| C3 ★ | `Lotusfield Healthcare Pvt Ltd` | Old name of 2 companies and current name of a third | DRAFT: The current-name company first, then the 2 old-name ones marked "Formerly" |
| C4 | `Everlin Foods` | Old name with a spelling mistake | DRAFT: Same as C1, with the B10 line |
| C5 | `Everline Foods Private Limited` | The list has the old name as Pvt Ltd | DRAFT: Same as C1 |

## D. Company number

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| D1 | `U16488TG1997PTC100685` | Full exact number | DRAFT: Only that company |
| D2 | `u16488tg1997ptc100685` | Lower case | DRAFT: Same as D1 |
| D3 | `U16488 TG 1997 PTC 100685` | Spaces or dashes, often from a PDF | DRAFT: Same as D1 |
| D4 ★ | `U16488TG1997PTC100686` | Last digit wrong, so no such company | Say once that no company has this number, then "Did you mean this company?" with the closest number, up to 4 mistakes away. If two tie, show both. The characters that differ are marked in both numbers, with "1 character is different" |
| D5 | `U16488TG1997PTC1OO685` | Letter O instead of zero | DRAFT: Same as D1; letter O is read as zero where a digit belongs. The page says it read letters as digits |
| D6 ★ | `100685` | Last 6 digits only; these are unique in this list | DRAFT: The one company whose number ends in 100685 |
| D7 | `U16488TG` | Number half typed | DRAFT: All numbers starting this way |
| D8 ★ | `L16488TG1997PTC100685` | L means listed; the list only has U | DRAFT: Same as D4: one character off, so suggest the U number |
| D9 | `U16488TG1997PTC1006855` | One character too many | DRAFT: That company, and the page says 22 characters were typed instead of 21 |
| D10 | Two or more full numbers pasted together | Showing only the first would hide the others | DRAFT: Every company with one of those numbers. A number not in the list is named in a note |

## E. Telling similar companies apart

| # | Situation | Why it is tricky | Expected |
|---|---|---|---|
| E1 ★ | 2 × `Manthan Logistics Private Limited`, both Telangana, both Active | Only year, capital, number and old name differ | DRAFT: Both shown; date, number and old name separate them |
| E2 ★ | 2 × `Everline Agro Private Limited`, both Gujarat, both 1987 | Even the year is the same; status and full date differ | DRAFT: Both shown; status, month and number separate them |
| E3 ★ | An active and a struck-off company share a name | Which comes first? | Best name match always comes first. Between equal matches: Active, Under Liquidation, Amalgamated, Strike Off |
| E4 ★ | Which details show on every result? | Too few is risky, too many is cluttered | Name, company number, old name if any, state in full, mm/yyyy, status |
| E5 ★ | What happens when a result is clicked? | The brief doesn't ask for a details page | All details with capital (one amount, in lakh or crore), buttons to copy the number or the name and number, and same-name companies with their state, date, status, number and old name. On a laptop they open beside the list, which stays where it was with the row marked; clicking another row swaps them. On a tablet they slide over the list, on a phone they fill the screen. Back closes them. After opening a same-name company, Back or "Previous company" returns to the one before. A new search closes them only if that company is no longer in the list |

## F. Filters

| # | Situation | Why it is tricky | Expected |
|---|---|---|---|
| F1 ★ | Filters set, search box empty | Is browsing without a search allowed? | Yes, the full table can be browsed and filtered without a search |
| F2 ★ | `Kaveriya Trading` + Delhi | The name exists, but not in Delhi | Say nothing matched, then "Did you mean?": 1) Kaveriya Trading in other states 2) Kaveriya in Delhi 3) Trading in Delhi. The first starts open with 3 companies and "Show all", because it matches the full name; the others start closed |
| F3 ★ | Choosing more than one state or status | One choice only, or several? | One state and one status at a time. Two states typed in the search box: ask the user to keep one. Karnataka typed while the filter says Kerala: show Karnataka, say so, and offer "Show Kerala instead" |
| F4 | New search while filters are on | People forget filters and think the company is missing | DRAFT: Active filters stay visible, with a "Clear search and filters" button. A chosen status is explained in one line |
| F5 ★ | Number D1 + state Kerala | An exact number is hidden by a filter | Filters reset and the page says so; that company is shown. The same happens when the closest number to a mistyped one is hidden by a filter |
| F6 | Clearing filters | One at a time, all at once, or both? | DRAFT: Each filter can be cleared alone, plus "Clear search and filters" |
| F7 ★ | Counts beside each filter, e.g. `Delhi (4)` | Useful, but adds clutter | Show counts beside each state and status, updated for the current search |

## G. Empty, wrong or very long input

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| G1 ★ | Nothing | First thing every visitor sees | Full table of companies with the search bar on top: alphabetical, then status (E3 order), then newest first |
| G2 | Spaces only | Looks empty but isn't | DRAFT: Same as G1 |
| G3 ★ | `Tata Motors` | Real company, but not in our made-up list | DRAFT: Say nothing matched, with tips: check spelling, try an old name or the company number. It says "in this list", as the company may exist in real life |
| G4 ★ | `asdfghjkl` | Nonsense; must not show random companies | DRAFT: Same as G3; no random companies |
| G5 | `???` or an emoji | No letters or numbers | DRAFT: Ask for letters or numbers |
| G6 ★ | `मंथन लॉजिस्टिक्स` | Hindi script; the list is in English | DRAFT: Ask the user to type the name in English letters |
| G7 ★ | A 5,000-character pasted paragraph | Must not freeze or break the layout | DRAFT: Input stops at 200 characters and the page says so |
| G8 | `<script>alert(1)</script>` | Must appear as plain text and never run | DRAFT: Shown as plain text, never run; then same as G3 |
| G9 ★ | `Manthan Logistics` + a wrong extra word: `Manthan Logistics Paris` | Part matches, part doesn't | DRAFT: Manthan Logistics results, with a note that "Paris" matched nothing |
| G10 | `Manthan Logistics Mumbai`, or only `Mumbai` | The list has states, not cities | DRAFT: Say Mumbai is in Maharashtra and offer to show only that state, but don't assume it |
| G11 | `constructor` | A word with a special meaning in the page's code | DRAFT: Same as G3 |

## H. Using the page

| # | Situation | Why it is tricky | Expected |
|---|---|---|---|
| H1 ★ | Results while typing, or after pressing Enter | Speed against flicker | Table updates while typing |
| H2 | Small phone, 360 px wide | Long names, 21-character numbers, filters | DRAFT: Cards instead of columns, also on a laptop when the list has little room. No sideways scrolling. A long search wraps, so all of it can be read. State names in full. Only the search box and the count stay in view while scrolling; on a phone held sideways, nothing does |
| H3 | Keyboard only | Must reach everything, with visible focus | DRAFT: Everything reachable by keyboard; Esc closes the details. Up and Down move through results, also from a company opened beside the list, `/` jumps to the search box |
| H4 | Screen reader | Must announce the number of results | DRAFT: Result count is announced after typing pauses |
| H5 ★ | Refresh, Back button, or sharing a link | Are the search and filters kept? | Search and filters stay in the page link, with a "Clear search and filters" button. Last 5 searches shown on clicking the search box, saved on that device only, with "Clear". Back returns to the last search that was used (Enter, copy or opening a company). The browser tab is named after the search or company |
| H6 ★ | 65 results | Show all, pages, or "show more"? | Show all, the user scrolls |
| H7 | Company list fails to load | Must not look like "no company found" | DRAFT: Say the list could not load, with a "Try again" button |
| H8 | Slow connection | What shows while the list loads? | DRAFT: Placeholder rows; the search box works straight away |
| H9 | Status shown by colour alone | Colour-blind users can't tell | DRAFT: Status always written in words as well as colour |
| H10 ★ | Copying a company number | CAs and lawyers paste it into forms | DRAFT: Copy button beside the number, with a "Copied" message. If copying is blocked, the number is selected instead |
| H11 ★ | Typing while scrolled down the list | Should the page jump to the first result? | No, the page stays where the user scrolled to. If the new list is shorter than that, it stops at the end of the list. If the best matches are then out of view, a "Best matches above" button goes to them |
---
name: FileSure Company search
description: "Railway blue: a list you find a name on, with the controls in one blue place."
colors:
  blue: "#123a6b"
  blue-deep: "#0c2a50"
  on-blue: "#ffffff"
  on-blue-soft: "#cfdcf0"
  ink: "#13233a"
  text: "#3f4f67"
  link: "#1a56a5"
  line: "#dbe3ee"
  line-strong: "#7587a1"
  surface: "#ffffff"
  pale: "#f1f5fa"
  chosen: "#e2ebf8"
  marker: "#ffdc7c"
  yellow: "#f6bd3d"
  good: "#17693f"
  warn: "#8a4b08"
  merged: "#35517a"
  bad: "#a52a2a"
typography:
  display:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.4
  number:
    fontFamily: "Hind, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.015em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  pill: "999px"
spacing:
  gutter: "1rem"
  gutter-tablet: "1.5rem"
  gutter-wide: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.md}"
    padding: "0.375rem 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.blue-deep}"
  button-quiet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.blue}"
    rounded: "{rounded.md}"
  button-quiet-hover:
    backgroundColor: "{colors.chosen}"
  icon-button:
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    size: "2.75rem"
  search-box:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    height: "3.25rem"
  filter:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.md}"
  filter-on:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
  row-hover:
    backgroundColor: "{colors.pale}"
  row-open:
    backgroundColor: "{colors.chosen}"
  mark:
    backgroundColor: "{colors.marker}"
    textColor: "{colors.ink}"
---

# Design System: FileSure Company search

## Overview

**Creative North Star: "Railway blue"**

The page is a list you find a name on. Everything you control sits in one coach-blue place, the list is plain white, and a company's details sit on pale blue beside it or over it. It looks like a public information board: large clear names, thin rules between rows, and colour used only where it tells you something.

The blue is a solid field, not an accent sprinkled on a white page. On a laptop the answer stays next to the list, so you can open one company and compare the next without losing your place.

**Key Characteristics:**
```

## Tool result (2026-12-29T12:44:00.381Z)

```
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
// Turns the company CSV into plain objects.

export const STATE_CODES = {
  Delhi: 'DL',
  Gujarat: 'GJ',
  Karnataka: 'KA',
  Kerala: 'KL',
  Maharashtra: 'MH',
  Rajasthan: 'RJ',
  'Tamil Nadu': 'TN',
  Telangana: 'TG',
  'Uttar Pradesh': 'UP',
  'West Bengal': 'WB',
};

// Other short forms people use.
export const STATE_ALIASES = { ts: 'Telangana', bengal: 'West Bengal' };

// Best first: this is also the order used between equally good name matches.
export const STATUSES = ['Active', 'Under Liquidation', 'Amalgamated', 'Strike Off'];

// The list has no cities, so a typed city is answered with its state.
export const CITY_STATES = {
  'navi mumbai': 'Maharashtra', mumbai: 'Maharashtra', bombay: 'Maharashtra', pune: 'Maharashtra', nagpur: 'Maharashtra',
  thane: 'Maharashtra', nashik: 'Maharashtra', aurangabad: 'Maharashtra',
  bengaluru: 'Karnataka', bangalore: 'Karnataka', mysuru: 'Karnataka', mysore: 'Karnataka', mangaluru: 'Karnataka',
  mangalore: 'Karnataka', hubballi: 'Karnataka', hubli: 'Karnataka',
  chennai: 'Tamil Nadu', madras: 'Tamil Nadu', coimbatore: 'Tamil Nadu', madurai: 'Tamil Nadu', salem: 'Tamil Nadu',
  tiruppur: 'Tamil Nadu', tiruchirappalli: 'Tamil Nadu',
  hyderabad: 'Telangana', secunderabad: 'Telangana', warangal: 'Telangana',
  kochi: 'Kerala', cochin: 'Kerala', thiruvananthapuram: 'Kerala', trivandrum: 'Kerala', kozhikode: 'Kerala',
  calicut: 'Kerala', thrissur: 'Kerala',
  ahmedabad: 'Gujarat', surat: 'Gujarat', vadodara: 'Gujarat', baroda: 'Gujarat', rajkot: 'Gujarat', gandhinagar: 'Gujarat',
  jaipur: 'Rajasthan', jodhpur: 'Rajasthan', udaipur: 'Rajasthan', kota: 'Rajasthan', ajmer: 'Rajasthan',
  lucknow: 'Uttar Pradesh', kanpur: 'Uttar Pradesh', 'greater noida': 'Uttar Pradesh', noida: 'Uttar Pradesh',
  ghaziabad: 'Uttar Pradesh', agra: 'Uttar Pradesh', varanasi: 'Uttar Pradesh', prayagraj: 'Uttar Pradesh', meerut: 'Uttar Pradesh',
  kolkata: 'West Bengal', calcutta: 'West Bengal', howrah: 'West Bengal', siliguri: 'West Bengal', durgapur: 'West Bengal',
};

const COLUMNS = 'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr';

/** The list has no quoted cells, so splitting on commas is safe. Anything unexpected throws. */
export function parseCompanies(csv) {
  const [header, ...lines] = csv.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  if (header !== COLUMNS) throw new Error('The company list has unexpected columns.');
  return lines.map((line, i) => {
    const cells = line.split(',');
    if (cells.length !== 7) throw new Error(`Row ${i + 2} of the company list is malformed.`);
    const [number, name, oldName, state, incorporated, status, capital] = cells;
    return { number, name, oldName, state, incorporated, status, capital: Number(capital) };
  });
}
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
<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Company search | FileSure</title>
  <meta name="description" content="Find a company by name, old name or company number, even with a spelling mistake.">
  <meta name="theme-color" content="#123a6b">
  <link rel="icon" href="assets/icon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/hind/hind-400-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="src/styles.css">
  <script type="module" src="src/app.js"></script>
  <link rel="modulepreload" href="src/search.js">
  <link rel="modulepreload" href="src/data.js">
  <link rel="modulepreload" href="src/text.js">
  <link rel="modulepreload" href="src/recent.js">
</head>
<body>
  <svg hidden>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
    <symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4V4h11v1"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/></symbol>
    <symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></symbol>
    <symbol id="i-back" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></symbol>
  </svg>

  <a class="skip" href="#results">Skip to results</a>

  <div class="shell" id="shell">
    <header class="panel" id="panel">
      <div class="title"><span class="brand">FileSure</span><h1>Company search</h1></div>
      <form class="controls" id="form" role="search">
        <div class="searchbar" id="searchbar">
          <label for="query">Name, old name or company number</label>
          <div class="searchbox" id="searchbox">
            <textarea id="query" rows="1" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false"
              aria-describedby="notes" aria-keyshortcuts="/" placeholder="Name or number"></textarea>
            <button type="button" class="icon-button" id="clear-query" aria-label="Clear the search box" hidden><svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>
            <svg class="icon" id="search-icon" aria-hidden="true"><use href="#i-search"/></svg>
            <div class="recent" id="recent" hidden></div>
          </div>
        </div>
        <div class="filter">
          <label for="state">State</label>
          <div class="select"><select id="state"><option value="">All states</option></select><svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></div>
        </div>
        <div class="filter">
          <label for="status">Status</label>
          <div class="select"><select id="status"><option value="">All statuses</option></select><svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></div>
        </div>
      </form>
      <div class="total" id="total-bar"><span id="total"></span><button type="button" class="link" id="reset" hidden>Clear search and filters</button></div>
    </header>

    <main>
      <button type="button" class="to-best" id="to-best" hidden><svg class="icon" aria-hidden="true"><use href="#i-up"/></svg><span></span></button>
      <div class="notes" id="notes"></div>
      <section id="results" tabindex="-1" aria-label="Results"></section>
      <p class="sr-only" id="announce" role="status"></p>
      <noscript><p class="notes">This page needs JavaScript to search the company list.</p></noscript>
    </main>

    <dialog id="details" aria-labelledby="details-name">
      <div id="details-content"></div>
      <p class="sr-only" id="details-announce" role="status"></p>
    </dialog>
  </div>
</body>
</html>
# Local working files
.impeccable/
HANDOFF.md
node_modules/
company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
U63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000
```

## Tool result (2026-12-29T12:45:34.787Z)

```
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
// Finds real rows in data/companies.csv that illustrate each search edge case.
import { readFileSync } from 'node:fs';
const [h, ...l] = readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8').trim().split(/\r?\n/).map(x => x.split(','));
const R = l.map(r => Object.fromEntries(h.map((k, i) => [k, r[i]])));
const core = s => s.toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\b(private|pvt|limited|ltd|india)\b/g, '').replace(/\s+/g, ' ').trim();
const line = r => `${r.name} [old: ${r.old_name || '-'}] ${r.state} ${r.incorporated} ${r.status} ${r.paid_up_capital_inr} ${r.company_number}`;
const grp = f => { const m = {}; for (const r of R) (m[f(r)] ??= []).push(r); return Object.values(m).filter(a => a.length > 1).sort((a, b) => b.length - a.length); };
const show = (t, a, n = 4) => { console.log(`\n## ${t}: ${a.length}`); for (const x of a.slice(0, n)) console.log(Array.isArray(x) ? x.map(line).join('\n') + '\n' : typeof x === 'string' ? x : line(x)); };
const Y = r => r.incorporated.slice(0, 4);
show('largest identical-name groups', grp(r => r.name), 2);
console.log('rows in identical groups', grp(r => r.name).flat().length);
show('same name+state', grp(r => r.name + r.state), 2);
show('same name+state+status', grp(r => r.name + r.state + r.status), 3);
show('same name+state+year', grp(r => r.name + r.state + Y(r)), 3);
show('same name+year', grp(r => r.name + Y(r)), 3);
show('largest core-name group', grp(r => core(r.name)), 1);
const O = R.filter(r => r.old_name), cur = new Set(R.map(r => core(r.name)));
const og = {}; for (const r of O) (og[core(r.old_name)] ??= []).push(r);
show('one old name, several companies', Object.values(og).filter(a => a.length > 1), 3);
show('old name matches a current name', O.filter(r => cur.has(core(r.old_name))), 2);
const on = O.filter(r => !cur.has(core(r.old_name))); show('old name matches no current name', on, 4);
show('own old name same core as new', O.filter(r => core(r.old_name) === core(r.name)));
show('(India) names', R.filter(r => /\(/.test(r.name + r.old_name)), 3);
show('unique core names', R.filter(r => R.filter(q => core(q.name) === core(r.name)).length === 1 && !og[core(r.name)]), 4);
const F = [...new Set(R.map(r => r.name.split(' ')[0]))], B = [...new Set(R.map(r => core(r.name).split(' ')[1]))];
const all = new Set(R.flatMap(r => [core(r.name), core(r.old_name)]));
show('word pairs with no company, current or old', F.flatMap(f => B.map(b => f + ' ' + b)).filter(x => !all.has(x.toLowerCase())), 6);
const S = [...new Set(R.map(r => r.state))], T = [...new Set(R.map(r => r.status))];
console.log('\nmin state+status', S.flatMap(s => T.map(t => [R.filter(r => r.state === s && r.status === t).length, s, t])).sort((a, b) => a[0] - b[0]).slice(0, 3).join(' ; '));
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p.at(-1); };
const W = [...F, ...B].map(x => x.toLowerCase()); console.log('closest words', W.flatMap((a, i) => W.slice(i + 1).map(b => [lev(a, b), a, b])).sort((a, b) => a[0] - b[0]).slice(0, 5).join(' ; '));
let m = [99]; for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const a = R[i].company_number, b = R[j].company_number; let d = 0; for (let k = 0; k < 21; k++) d += a[k] !== b[k]; if (d < m[0]) m = [d, a, b]; } console.log('closest numbers', m.join(' '));
const tail = {}; for (const r of R) (tail[r.company_number.slice(-6)] ??= []).push(r); console.log('last-6 unique:', Object.values(tail).every(a => a.length === 1));
const five = {}; for (const r of R) (five[r.company_number.slice(1, 6)] ??= []).push(r); console.log('shared industry codes:', Object.values(five).filter(a => a.length > 1).length);
console.log('first letters', [...new Set(R.map(r => r.company_number[0]))].join(), '| same capital twins', grp(r => r.name + r.paid_up_capital_inr).length);
console.log('current-name counts', ['kaveriya', 'manthan logistics', 'chemicals', 'harbourly electricals'].map(q => q + '=' + R.filter(r => r.name.toLowerCase().includes(q)).length).join(', '));
console.log('state code vs year in range; words shared with states:', S.join(', '));
// Prints the facts about data/companies.csv that the search design depends on.
import { readFileSync } from 'node:fs';
const raw = readFileSync(new URL('../data/companies.csv', import.meta.url), 'utf8').trim().split(/\r?\n/);
const head = raw[0].split(',');
const rows = raw.slice(1).map(l => l.split(','));
const bad = rows.filter(r => r.length !== head.length);
const R = rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
const count = f => { const m = {}; for (const r of R) { const k = f(r); m[k] = (m[k] || 0) + 1; } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const show = (t, x) => console.log('\n## ' + t + '\n' + (typeof x === 'string' ? x : JSON.stringify(x)));
show('rows / malformed / quotes', `${R.length} / ${bad.length} / ${raw.filter(l => l.includes('"')).length}`);
show('blank cells', head.map(h => [h, R.filter(r => !r[h].trim()).length]));
show('untrimmed or double-spaced', R.filter(r => head.some(h => r[h] !== r[h].trim() || /  /.test(r[h]))).length + '');
show('status', count(r => r.status)); show('state', count(r => r.state));
show('number length', count(r => r.company_number.length));
show('duplicate numbers', count(r => r.company_number).filter(x => x[1] > 1));
show('number pattern failures', R.filter(r => !/^[A-Z]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(r.company_number)).slice(0, 8).map(r => [r.company_number, r.name]));
show('year in number differs from date', R.filter(r => r.company_number.slice(8, 12) !== r.incorporated.slice(0, 4)).length + '');
show('state codes', count(r => r.company_number.slice(6, 8) + '=' + r.state));
show('type codes', count(r => r.company_number.slice(12, 15)));
const dup = (t, f) => { const m = {}; for (const r of R) (m[f(r)] ??= []).push(r); const g = Object.values(m).filter(a => a.length > 1); show(t + ': groups ' + g.length, g.slice(0, 7).map(a => a.map(r => [r.name, r.state, r.incorporated, r.status, r.company_number].join(' | '))).map(a => '\n' + a.join('\n')).join('\n')); };
const SUF = /\b(private|pvt|limited|ltd|llp|india)\b/g;
const core = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(SUF, '').replace(/\s+/g, ' ').trim();
dup('identical names', r => r.name.toLowerCase()); dup('same name ignoring suffix/India', r => core(r.name));
const first = count(r => r.name.split(' ')[0]);
show('distinct first words ' + first.length, first.slice(0, 200).map(x => x.join(':')).join(' '));
show('other words', count(r => core(r.name).split(' ').slice(1).join(' ')).map(x => x.join(':')).join(', '));
show('name endings', count(r => (r.name.match(/((private|pvt\.?) )?(limited|ltd\.?)$|llp$/i) || ['other'])[0]));
show('old-name endings', count(r => r.old_name && (r.old_name.match(/((private|pvt\.?) )?(limited|ltd\.?)$|llp$/i) || ['other'])[0]));
const names = new Set(R.map(r => core(r.name)));
show('old names equal to another current name', R.filter(r => r.old_name && names.has(core(r.old_name))).map(r => r.old_name + ' -> ' + r.name).slice(0, 12));
show('dates range / invalid', [R.map(r => r.incorporated).sort().at(0), R.map(r => r.incorporated).sort().at(-1), R.filter(r => isNaN(Date.parse(r.incorporated))).length]);
const caps = R.map(r => +r.paid_up_capital_inr).sort((a, b) => a - b); show('capital min/median/max/NaN', [caps[0], caps[300], caps.at(-1), caps.filter(isNaN).length]);
show('non-letter chars in names', count(r => (r.name + r.old_name).replace(/[A-Za-z ]/g, '')));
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
=== scripts/check-decisions.mjs

same exact date: 16 groups
U63241UP2023PTC100000 | Chandika Textiles Private Limited |  | Uttar Pradesh | 2023-07-22 | Strike Off | 14200000
U94351WB2023PLC151512 | Vasundhra Software Limited |  | West Bengal | 2023-07-22 | Strike Off | 23900000

U16488TG1997PTC100685 | Manthan Logistics Private Limited | Harbourly Electricals Private Limited | Telangana | 1997-10-23 | Active | 42900000
U21607TG1997PTC132743 | Parvatiya Packaging Private Limited |  | Telangana | 1997-10-23 | Under Liquidation | 47700000

U17981RJ2009PTC100822 | Sahyadriya Healthcare Private Limited |  | Rajasthan | 2009-04-28 | Amalgamated | 34000000
U73577KL2009PTC120961 | Tarangini Chemicals (India) Private Limited |  | Kerala | 2009-04-28 | Active | 19800000

U86586MH2014PLC102740 | Vasundhra Packaging Limited | Udayan Healthcare Limited | Maharashtra | 2014-05-09 | Under Liquidation | 19400000
U51131TN2014PTC120550 | Devgiri Infra India Private Limited |  | Tamil Nadu | 2014-05-09 | Under Liquidation | 37800000


same month: 175 groups

same name + month: 0 groups

identical on name, old name, state, month, status: 0 groups

identical on name, state, status (no date): 8 groups
Delhi total 70
Delhi current name has Kaveriya: Kaveriya Infra India Private Limited Active; Kaveriya Packaging India Private Limited Under Liquidation; Kaveriya Chemicals India Private Limited Under Liquidation; Kaveriya Electricals Private Limited Under Liquidation | old: 
Delhi current name has Trading: Devgiri Trading Limited Active; Lotusfield Trading India Limited Active; Chandika Trading Private Limited Active | old: 
=== scripts/check-number-limit.mjs
real pairs by edit distance {"5":1,"6":12,"7":102,"8":562,"9":2254,"10":6898,"11":16342,"12":28836,"13":36971,"14":35475,"15":29735,"16":18461,"17":4051}
1 right 2000 tie 0 wrong 0 of 2000
2 right 2000 tie 0 wrong 0 of 2000
3 right 2000 tie 0 wrong 0 of 2000
4 right 2000 tie 0 wrong 0 of 2000
5 right 1999 tie 1 wrong 0 of 2000
unrelated number within k: 0=0.00% 1=0.00% 2=0.00% 3=0.00% 4=0.05% 5=0.45% 6=5.90% 7=34.45%
=== scripts/find-examples.mjs

## largest identical-name groups: 132
Manthan Logistics Private Limited [old: Harbourly Electricals Private Limited] Telangana 1997-10-23 Active 42900000 U16488TG1997PTC100685
Manthan Logistics Private Limited [old: -] Karnataka 1994-04-25 Active 600000 U41667KA1994PTC104110
Manthan Logistics Private Limited [old: -] Maharashtra 2012-01-07 Amalgamated 12900000 U36240MH2012PTC125756
Manthan Logistics Private Limited [old: -] Rajasthan 2006-11-19 Active 14600000 U10578RJ2006PTC147813
Manthan Logistics Private Limited [old: Harbourly Trading Pvt Ltd] Telangana 2000-12-05 Active 32800000 U98736TG2000PTC157129

Kaveriya Trading Private Limited [old: -] Maharashtra 2019-05-11 Strike Off 8500000 U34950MH2019PTC101370
Kaveriya Trading Private Limited [old: -] Karnataka 1985-04-04 Strike Off 14300000 U50182KA1985PTC129592
Kaveriya Trading Private Limited [old: Rangoliya Steels Pvt Ltd] Uttar Pradesh 1993-05-02 Active 48000000 U36548UP1993PTC155348
Kaveriya Trading Private Limited [old: -] Maharashtra 2011-08-08 Under Liquidation 36500000 U66002MH2011PTC161650
Kaveriya Trading Private Limited [old: -] Karnataka 2024-10-02 Active 36700000 U80190KA2024PTC165760

rows in identical groups 308

## same name+state: 28
Indrayani Chemicals Private Limited [old: -] Rajasthan 1991-04-06 Active 11100000 U56674RJ1991PTC160417
Indrayani Chemicals Private Limited [old: -] Rajasthan 2014-12-16 Active 31100000 U28295RJ2014PTC169596
Indrayani Chemicals Private Limited [old: Lotusfield Steels Pvt Ltd] Rajasthan 2004-08-10 Amalgamated 22200000 U92391RJ2004PTC176994

Parvatiya Trading Private Limited [old: -] Karnataka 1992-08-08 Active 46700000 U77625KA1992PTC100548
Parvatiya Trading Private Limited [old: -] Karnataka 1993-05-17 Strike Off 4000000 U32060KA1993PTC130414


## same name+state+status: 8
Manthan Logistics Private Limited [old: Harbourly Electricals Private Limited] Telangana 1997-10-23 Active 42900000 U16488TG1997PTC100685
Manthan Logistics Private Limited [old: Harbourly Trading Pvt Ltd] Telangana 2000-12-05 Active 32800000 U98736TG2000PTC157129

Yashodeep Agro Private Limited [old: -] Rajasthan 2000-10-02 Active 4900000 U80156RJ2000PTC102055
Yashodeep Agro Private Limited [old: -] Rajasthan 1997-07-24 Active 16600000 U88446RJ1997PTC180419

Falconry Healthcare India Private Limited [old: -] Karnataka 2023-02-20 Active 29300000 U53131KA2023PTC103014
Falconry Healthcare India Private Limited [old: -] Karnataka 1989-12-20 Active 8000000 U86183KA1989PTC120002


## same name+state+year: 1
Everline Agro Private Limited [old: Manthan Agro Pvt Ltd] Gujarat 1987-11-18 Strike Off 30400000 U55060GJ1987PTC151649
Everline Agro Private Limited [old: -] Gujarat 1987-05-27 Under Liquidation 29500000 U97818GJ1987PTC174665


## same name+year: 6
Zephyrus Electricals Private Limited [old: -] Gujarat 2011-11-11 Active 47000000 U98362GJ2011PTC102877
Zephyrus Electricals Private Limited [old: -] Delhi 2011-07-23 Strike Off 15000000 U52013DL2011PTC154526

Rangoliya Logistics Private Limited [old: -] Delhi 1993-10-02 Active 37400000 U62781DL1993PTC127400
Rangoliya Logistics Private Limited [old: -] Karnataka 1993-01-09 Under Liquidation 17000000 U98761KA1993PTC136579

Sahyadriya Foods Private Limited [old: Kaveriya Chemicals Private Limited] Telangana 1987-03-08 Strike Off 33500000 U58638TG1987PTC139867
Sahyadriya Foods Private Limited [old: -] West Bengal 1987-06-18 Strike Off 2500000 U61927WB1987PTC143703


## largest core-name group: 177
Manthan Logistics Private Limited [old: Harbourly Electricals Private Limited] Telangana 1997-10-23 Active 42900000 U16488TG1997PTC100685
Manthan Logistics Private Limited [old: -] Karnataka 1994-04-25 Active 600000 U41667KA1994PTC104110
Manthan Logistics Private Limited [old: -] Maharashtra 2012-01-07 Amalgamated 12900000 U36240MH2012PTC125756
Manthan Logistics Limited [old: -] Kerala 2018-02-17 Amalgamated 30300000 U10105KL2018PLC137675
Manthan Logistics Private Limited [old: -] Rajasthan 2006-11-19 Active 14600000 U10578RJ2006PTC147813
Manthan Logistics Private Limited [old: Harbourly Trading Pvt Ltd] Telangana 2000-12-05 Active 32800000 U98736TG2000PTC157129
Manthan Logistics India Private Limited [old: -] Rajasthan 2008-06-11 Amalgamated 11800000 U42931RJ2008PTC175761
=== scripts/profile-data.mjs

## rows / malformed / quotes
600 / 0 / 0

## blank cells
[["company_number",0],["name",0],["old_name",510],["state",0],["incorporated",0],["status",0],["paid_up_capital_inr",0]]

## untrimmed or double-spaced
0

## status
[["Active",339],["Amalgamated",91],["Strike Off",85],["Under Liquidation",85]]

## state
[["Uttar Pradesh",70],["Delhi",70],["Gujarat",67],["Rajasthan",65],["Karnataka",62],["Maharashtra",60],["West Bengal",57],["Tamil Nadu",52],["Kerala",52],["Telangana",45]]

## number length
[["21",600]]

## duplicate numbers
[]

## number pattern failures
[]

## year in number differs from date
0

## state codes
[["UP=Uttar Pradesh",70],["DL=Delhi",70],["GJ=Gujarat",67],["RJ=Rajasthan",65],["KA=Karnataka",62],["MH=Maharashtra",60],["WB=West Bengal",57],["TN=Tamil Nadu",52],["KL=Kerala",52],["TG=Telangana",45]]

## type codes
[["PTC",506],["PLC",94]]

## identical names: groups 132

Chandika Textiles Private Limited | Uttar Pradesh | 2023-07-22 | Strike Off | U63241UP2023PTC100000
Chandika Textiles Private Limited | West Bengal | 1998-01-04 | Active | U64234WB1998PTC181515
Chandika Textiles Private Limited | Karnataka | 2018-11-04 | Active | U48131KA2018PTC181652

Quillon Agro India Private Limited | West Bengal | 1991-10-04 | Active | U91543WB1991PTC100411
Quillon Agro India Private Limited | Delhi | 2023-01-04 | Under Liquidation | U63545DL2023PTC158499

Parvatiya Trading Private Limited | Karnataka | 1992-08-08 | Active | U77625KA1992PTC100548
Parvatiya Trading Private Limited | Gujarat | 1987-11-17 | Active | U42326GJ1987PTC107946
Parvatiya Trading Private Limited | Karnataka | 1993-05-17 | Strike Off | U32060KA1993PTC130414
Parvatiya Trading Private Limited | Kerala | 2011-10-19 | Amalgamated | U77445KL2011PTC134935

Manthan Logistics Private Limited | Telangana | 1997-10-23 | Active | U16488TG1997PTC100685
Manthan Logistics Private Limited | Karnataka | 1994-04-25 | Active | U41667KA1994PTC104110
Manthan Logistics Private Limited | Maharashtra | 2012-01-07 | Amalgamated | U36240MH2012PTC125756
Manthan Logistics Private Limited | Rajasthan | 2006-11-19 | Active | U10578RJ2006PTC147813
Manthan Logistics Private Limited | Telangana | 2000-12-05 | Active | U98736TG2000PTC157129

Sahyadriya Healthcare Private Limited | Rajasthan | 2009-04-28 | Amalgamated | U17981RJ2009PTC100822
Sahyadriya Healthcare Private Limited | Rajasthan | 1998-09-09 | Under Liquidation | U29020RJ1998PTC111234
Sahyadriya Healthcare Private Limited | Telangana | 2017-06-06 | Active | U77904TG2017PTC148772

Bluepeak Trading Private Limited | West Bengal | 1993-10-15 | Amalgamated | U15116WB1993PTC101096
Bluepeak Trading Private Limited | West Bengal | 2000-01-10 | Under Liquidation | U97771WB2000PTC128496
=== scripts/simulate-number-typos.mjs
A) real number typed with k wrong characters
1 only right one 100.00% tie 0.00% wrong company 0.00%
2 only right one 100.00% tie 0.00% wrong company 0.00%
3 only right one 100.00% tie 0.00% wrong company 0.00%
4 only right one 100.00% tie 0.00% wrong company 0.00%
5 only right one 99.96% tie 0.04% wrong company 0.00%
6 only right one 99.96% tie 0.04% wrong company 0.00%
7 only right one 99.46% tie 0.50% wrong company 0.04%
8 only right one 97.92% tie 1.84% wrong company 0.24%
B) valid-looking number of a company NOT in the list: chance something is within k
0 0.00%
1 0.00%
2 0.00%
3 0.00%
4 0.00%
5 0.42%
6 3.80%
7 26.36%
8 80.60%
✔ A23 words around a name are skipped (3.2858ms)
✔ A24 more than one year (2.7436ms)
✔ D10 several numbers pasted together (0.1997ms)
✔ G11 words with a meaning in JavaScript are ordinary words (1.1474ms)
ℹ tests 77
ℹ suites 0
ℹ pass 77
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 5353.0884
v26.13.1
14::root {
15-  color-scheme: light;
16-  --blue: #123a6b;
17-  --blue-deep: #0c2a50;
--
141:@media (hover: hover) {
142-  .row:hover { background: var(--pale); }
143-  .row:hover .name { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
144-}
--
257:@media (min-width: 48rem) {
258-  :root { --gutter: 1.5rem; }
259-  .shell { grid-template-columns: minmax(0, 1fr); }
260-  .panel { position: sticky; top: -3.25rem; z-index: 12; display: grid; grid-template-columns: minmax(0, 1fr) 11rem 10rem; gap: 0 0.75rem; padding: 0 var(--gutter); background: var(--blue); }
--
278:@media (min-width: 64rem) {
279-  .panel { top: 0; grid-template-columns: auto minmax(0, 1fr) 11.5rem 10rem; padding-top: 0.875rem; column-gap: 1rem; }
280-  .title { grid-column: auto; height: 3.25rem; align-self: start; flex-direction: column; align-items: flex-start; justify-content: center; gap: 0; padding-right: 0.5rem; }
281-  .title h1 { order: 0; font-size: 1.375rem; }
--
297:@media (min-width: 84rem) {
298-  :root { --gutter: 1.75rem; --band: 18px; } /* the blue runs along the top too, framing the list and details */
299-  .shell::before { content: ""; position: fixed; z-index: 7; inset: 0 0 auto; height: var(--band); background: var(--blue); }
300-  .shell { min-height: 100dvh; background: var(--blue); grid-template-columns: 20rem minmax(0, 1fr); } /* the panel never changes width, so opening details doesn't move the list */
--
319:@media (max-height: 30rem) and (max-width: 63.99rem) {
320-  .panel, .searchbar, .total, .to-best { position: static; }
321-  .searchbar { position: relative; }
322-  .to-best { margin: 0.5rem auto; }
--
327:@media (forced-colors: active) {
328-  .row.open { outline: 2px solid; outline-offset: -2px; }
329-}
330-
331:@media (prefers-reduced-motion: reduce) {
332-  *, ::before, ::after { animation: none !important; transition: none !important; }
333-}
```

## Claude (2026-12-29T12:45:37.273Z)

The outputs of `search.js` and `app.js` were cut short, so I'm reading the rest now and checking what can take screenshots.

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:45:37.894Z)

```json
{
  "advance": true
}
```

## Tool result (2026-12-29T12:45:38.007Z)

```
Plan updated: step 2 of 6 is in progress.
```

## Tool call: Bash (2026-12-29T12:45:38.040Z)

```json
{
  "command": "sed -n 35,330p src/search.js",
  "description": "Read search logic, first half"
}
```

## Tool call: Bash (2026-12-29T12:45:38.563Z)

```json
{
  "command": "sed -n 331,700p src/search.js",
  "description": "Read search logic, second half"
}
```

## Tool call: Bash (2026-12-29T12:45:39.084Z)

```json
{
  "command": "sed -n 36,330p src/app.js",
  "description": "Read page code, first half"
}
```

## Tool call: Bash (2026-12-29T12:45:39.570Z)

```json
{
  "command": "sed -n 331,800p src/app.js",
  "description": "Read page code, second half"
}
```

## Tool call: Bash (2026-12-29T12:45:42.201Z)

```json
{
  "command": "ls \"/c/Program Files/Google/Chrome/Application/chrome.exe\" \"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe\" 2>&1; npm ls -g 2>/dev/null | grep -i -E \"playwright|puppeteer\"; python -c \"import playwright; print('py playwright')\"; python -c \"import PIL; print('PIL')\"; curl -sI https://filesure-company-search-seven-ivory.vercel.app | head -1; curl -s https://filesure-company-search-seven-ivory.vercel.app/src/search.js | tr -d '\\r' | cmp - <(tr -d '\\r' < src/search.js) && echo live-matches; (python -m http.server 4173 --bind 127.0.0.1 >/dev/null 2>&1 & echo $! ; sleep 1; curl -sI http://127.0.0.1:4173 | head -1; kill $!)",
  "description": "Check browsers, screenshot libraries, live site and local server"
}
```

## Tool result (2026-12-29T12:45:42.397Z)

```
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
```

## Tool result (2026-12-29T12:45:42.410Z)

```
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
```

## Tool result (2026-12-29T12:45:42.464Z)

```
  ` <button type="button" class="link" data-apply="${escape(JSON.stringify(change))}">${escape(label)}</button>`;
const longDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const statusTag = (status) => `<span class="status ${status.toLowerCase().replace(' ', '-')}">${escape(status)}</span>`;
const copyButton = (number) =>
  `<button type="button" class="copy" data-copy="${escape(number)}" aria-label="Copy company number ${escape(number)}">${icon('copy')}</button>`;

function rupees(amount) {
  const [size, unit] = amount >= 1e7 ? [1e7, 'crore'] : [1e5, 'lakh'];
  return `₹${(amount / size).toLocaleString('en-IN', { maximumFractionDigits: 2 })} ${unit}`;
}

const STATUS_MEANING = {
  Active: 'On the register as a live company.',
  'Under Liquidation': 'Being closed, with its assets sold to pay what it owes.',
  Amalgamated: 'Merged into another company.',
  'Strike Off': 'Removed from the official register.',
};

// ---------- Page address ----------

function readAddress() {
  const params = new URLSearchParams(location.search);
  ui.query.value = (params.get('q') ?? '').slice(0, MAX_QUERY);
  ui.state.value = params.get('state') in STATE_CODES ? params.get('state') : '';
  ui.status.value = STATUSES.includes(params.get('status')) ? params.get('status') : '';
}

function address(company) {
  const params = new URLSearchParams();
  if (ui.query.value.trim()) params.set('q', ui.query.value.trim());
  if (ui.state.value) params.set('state', ui.state.value);
  if (ui.status.value) params.set('status', ui.status.value);
  if (company) params.set('company', company);
  return `${location.pathname}${params.size ? `?${params}` : ''}`;
}

// ---------- Drawing the results ----------

function update({ fromHistory = false, newSearch = false } = {}) {
  $('clear-query').hidden = !ui.query.value;
  $('search-icon').toggleAttribute('hidden', Boolean(ui.query.value));
  fitQuery();
  if (!search) return;
  const result = search(ui.query.value, { state: ui.state.value, status: ui.status.value });
  if (result.filtersReset) {
    ui.state.value = '';
    ui.status.value = '';
  }
  drawFilters(result.counts, result.notes);
  drawSummary(result);
  drawResults(result);
  let company = new URLSearchParams(location.search).get('company');
  const left = newSearch && company && !result.companies.some((c) => c.number === company);
  if (left) company = null; // the open company isn't in the new list, so its details would mislead
  const next = address(company);
  if (searchDone && !fromHistory && next !== location.pathname + location.search) {
    history.pushState(null, '', next); // Back returns to the search that was used
    searchDone = false;
  } else {
    history.replaceState(left ? null : history.state, '', next);
  }
  if (left) syncDetails();
  else if (!company) nameTab();
  markOpen();
}

/** The search box grows with a long name, so the whole of it can be read. */
function fitQuery() {
  ui.query.style.height = 'auto';
  ui.query.style.height = `${ui.query.scrollHeight}px`;
}

/** Tells browser tabs, bookmarks and history entries apart. */
function nameTab(company) {
  const what = company?.name ?? ui.query.value.trim();
  document.title = what ? `${short(what)} | ${TITLE}` : TITLE;
}

function drawFilters(counts, notes = []) {
  const options = (all, names, tally) =>
    [`<option value="">${all}</option>`, ...names.map((n) => `<option value="${n}">${n}${tally ? ` (${tally[n]})` : ''}</option>`)].join('');
  for (const [select, all, names, key] of [
    [ui.state, 'All states', Object.keys(STATE_CODES), 'state'],
    [ui.status, 'All statuses', STATUSES, 'status'],
  ]) {
    const chosen = select.value;
    select.innerHTML = options(all, names, counts?.[key]);
    select.value = chosen;
    // A filter that lost to a typed word isn't in use, so it doesn't look switched on.
    select.classList.toggle('on', Boolean(chosen) && !notes.some((n) => n.type === 'conflict' && n.field === key));
  }
}

const noteText = {
  'too-long': () => `Only the first ${MAX_QUERY} characters are used.`,
  corrected: ({ text }) => `Showing search results for <strong>${andList([...new Set(text)].map(escape), 'or')}</strong>`,
  'two-choices': ({ field, choices }) => `You typed more than one ${field}: ${andList(choices)}. Please keep only one.`,
  conflict: ({ field, typed, picked, query }) =>
    `You typed ${typed}, but the ${field} filter says ${picked}. Showing <strong>${typed}</strong>.${applyButton(`Show ${picked} instead`, { query })}`,
  'half-date': () => 'Finish the date as month and year, such as 10/1997, to search by it.',
  narrowed: ({ states, statuses, dates, except }) => {
    const parts = [
      states.length && `in <strong>${andList(states, 'or')}</strong>`,
      dates.length && `registered ${dates.some((d) => d.length > 7) ? 'on' : 'in'} <strong>${andList(dates.map(dateText), 'or')}</strong>`,
      statuses.length && `with status <strong>${andList(statuses, 'or')}</strong>`,
      except.length && `that are <strong>not ${except.map((e) => (e in STATE_CODES ? `in ${e}` : e)).join(' or ')}</strong>`,
    ].filter(Boolean);
    return `Showing only companies ${parts.join(', ')}`;
  },
  city: ({ city, state, inState, query }) => {
    const start = `This list has states, not cities, so we left out “${city}”.`;
    if (inState === null) return start;
    if (!inState) return `${start} It is in ${state}, and none of these companies are.`;
    return `${start} It is in ${state}.${applyButton(`Show ${inState} in ${state}`, { query, state })}`;
  },
  'number-extra': ({ number, length }) =>
    `You typed ${length} characters, but a company number has 21. Showing <strong>${escape(number)}</strong>.`,
  'number-letters': ({ number }) => `We read some letters as digits, such as O as 0. Showing <strong>${escape(number)}</strong>.`,
  ignored: ({ words }) => {
    const more = words.length > 3 ? ' and other words' : '';
    return `Nothing matches ${andList(words.slice(0, 3).map(quote), 'or')}${more}, so we left ${words.length > 1 ? 'them' : 'it'} out.`;
  },
};

function drawSummary(result) {
  const notes = result.notes.map((n) => noteText[n.type](n));
  if (tooLong && !result.notes.some((n) => n.type === 'too-long')) notes.unshift(noteText['too-long']());
  if (result.filtersReset) {
    notes.push(
      result.kind === 'suggest'
        ? 'The closest number is outside your filters, so we cleared them.'
        : 'Your filters hid a company with this number, so we cleared them.',
    );
  }
  const typedStatus = result.notes.find((n) => (n.type === 'conflict' && n.field === 'status') || n.statuses?.length === 1);
  const status = typedStatus ? (typedStatus.typed ?? typedStatus.statuses[0]) : ui.status.value;
  if (STATUS_MEANING[status] && !result.message) notes.push(`<strong>${status}:</strong> ${STATUS_MEANING[status]}`);
  ui.notes.innerHTML = notes.map((n) => `<p>${n}</p>`).join('');

  // When nothing matched, the message below says so and has its own reset button,
  // so this line would only be an empty gap.
  ui.total.textContent = result.message ? '' : plural(result.companies.length);
  ui.reset.hidden = Boolean(result.message) || !(ui.query.value || ui.state.value || ui.status.value);
  $('total-bar').hidden = Boolean(result.message);
  ui.notes.hidden = !notes.length;

  // Wait for a pause in typing before a screen reader announces the count.
  clearTimeout(drawSummary.timer);
  const suggested = result.kind === 'suggest' ? ' Suggestions are listed.' : '';
  const spoken = result.message ? `${headline(result.message)}.${suggested}` : ui.total.textContent;
  drawSummary.timer = setTimeout(() => (ui.announce.textContent = [...ui.notes.children].map((p) => p.textContent).concat(spoken).join(' ')), 700);
}

function drawResults(result) {
  const parts = [];
  if (result.message) parts.push(message(result));
  if (result.companies.length) parts.push(table(result));
  const html = parts.join('');
  if (html === drawResults.last) return; // "Private Lim" and "Private Limi" give the same rows
  drawResults.last = html;
  ui.results.innerHTML = html;
}

/** Plain text: escape it before drawing. */
function headline(m) {
  const quote = (text) => `“${short(text)}”`;
  return {
    name: () => `No company${m.query ? ` called ${quote(m.query)}` : ''}${m.where ?? ' in this list'}`,
    'name-number': () => `No company${m.name ? ` called ${quote(m.name)}` : ''}${m.where} has the number ${quote(m.number)}`,
    city: () => 'This list has states, not cities',
    place: () => `No companies in ${quote(m.place)} in this list`,
    number: () => `No company has the number ${quote(m.number)}`,
    'number-typo': () => `No company has the number ${quote(m.number)}`,
    'number-filtered': () => `No company number like ${quote(m.number)} with these filters`,
    'no-letters': () => 'Type some letters or numbers to search',
    'other-script': () => 'Please type the name in English letters',
  }[m.type]();
}

function message({ kind, message: m, companies: found, differences }) {
  const clear = '<button type="button" class="link" data-reset>Clear search and filters</button>';
  if (m.type === 'number-typo') {
    const typedMarks = Object.values(differences).flatMap((d) => d.typed);
    return `<div class="message"><div class="message-head"><div><h2>No company has this number</h2>
      <p class="typed-number">${markCharacters(m.number, typedMarks)}</p></div>${clear}</div>
      <p>Did you mean ${found.length === 1 ? 'this company' : 'one of these'}?</p></div>`;
  }
  const title = `<h2>${escape(headline(m))}</h2>`;
  if (kind === 'suggest') {
    return `<div class="message"><div class="message-head">${title}${clear}</div><p>Did you mean one of these?</p></div>`;
  }
  const tips = {
    name: ['Check the spelling, or type only the first word of the name.', 'Try the company’s old name, in case it was renamed.', 'Search by company number if you have it.'],
    number: ['Check each character against your document. A full number has 21.', 'Try the last 6 digits only.', 'Search by the company’s name instead.'],
    'other-script': ['Names in this list are written in English, for example Manthan Logistics.', 'You can also search by company number.'],
    'no-letters': ['For example, Manthan Logistics or U16488TG1997PTC100685.'],
    place: [`This list covers ${andList(Object.keys(STATE_CODES))}.`, 'Check the spelling, or choose a state from the list above.'],
    city: [`${m.city} is in ${m.state}.`, 'A company’s registered office can be in a different state from where it works.'],
  }[m.type];
  const showState = m.type === 'city'
    ? `<button type="button" class="button" data-apply="${escape(JSON.stringify({ query: '', state: m.state }))}">Show companies in ${m.state}</button>`
    : '';
  return `<div class="message">${title}
    <ul>${tips.map((t) => `<li>${t}</li>`).join('')}</ul>
    <div class="actions">${showState}<button type="button" class="button${showState ? ' quiet' : ''}" data-reset>Clear search and filters</button></div></div>`;
}

function table({ kind, groups, highlight, differences }) {
  // Several groups start closed, so that all of them are visible at once. The exception is a
  // group that matches the full name: it is the likeliest answer, so its first rows show.
  const canClose = groups.length > 1 && !groups[0].fixed;
  const isOpen = (group) => !canClose || Boolean(group.open) !== toggledGroups.has(group.title);
  // Under "exactly this name" every word matches, so marking them all would mark nothing.
  const isExact = (group) => group.fixed && group === groups[0];
  const body = groups.map((group) => {
    const count = group.companies.length;
    const preview = canClose && group.open ? OPEN_GROUP_PREVIEW : GROUP_PREVIEW;
    const isFull = (kind !== 'suggest' && !canClose) || fullGroups.has(group.title) || count <= preview + 1;
    const shown = !isOpen(group) ? [] : isFull ? group.companies : group.companies.slice(0, preview);
    const label = `${escape(group.title)}${count > 1 && !group.fixed ? ` <span>${count}</span>` : ''}`;
    const title = canClose
      ? `<button type="button" data-group="${escape(group.title)}" aria-expanded="${isOpen(group)}">${icon('chevron')}<span class="label">${label}</span></button>`
      : label;
    const heading = group.title
      ? `<tr class="group${canClose ? ' can-close' : ''}" role="row"><th colspan="4" scope="colgroup" role="rowheader"><h2>${title}</h2></th></tr>`
      : '';
    const more = isFull || !isOpen(group)
      ? ''
      : `<tr class="more" role="row"><td colspan="4" role="cell"><button type="button" class="link" data-more="${escape(group.title)}">Show all ${group.companies.length}</button></td></tr>`;
    return `<tbody role="rowgroup">${heading}${shown.map((c) => row(c, isExact(group) ? [] : highlight, differences[c.number])).join('')}${more}</tbody>`;
  });
  // Roles are written out because the phone layout changes how the table is displayed.
  const columns = groups.some(isOpen) ? '' : ' class="sr-only"'; // no rows yet, so no column names
  return `<table role="table" aria-label="Companies">
    <thead role="rowgroup"${columns}><tr role="row"><th role="columnheader">Company</th><th role="columnheader" class="col-state">State</th>
    <th role="columnheader" class="col-date">Registered</th><th role="columnheader" class="col-status">Status</th></tr></thead>
    ${body.join('')}</table>`;
}

function row(c, highlight, difference) {
  const number = difference ? markCharacters(c.number, difference.actual) : highlightNumber(c.number, highlight);
  return `<tr class="row" role="row" data-company="${escape(c.number)}">
    <td role="cell"><button type="button" class="name" aria-haspopup="dialog">${marked(c.name, highlight)}</button>
      ${c.oldName ? `<div class="former">Formerly ${marked(c.oldName, highlight)}</div>` : ''}
      <div class="number"><span>${number}</span>${copyButton(c.number)}</div>
      ${difference ? `<div class="difference">${differenceText(difference)}</div>` : ''}</td>
    <td role="cell" class="state-cell">${escape(c.state)}</td>
    <td role="cell" class="date-cell">${monthYear(c.incorporated)}</td>
    <td role="cell" class="status-cell">${statusTag(c.status)}</td></tr>`;
}

function marked(name, highlight) {
  // "Private Limited" alone is no reason to mark a name when the search had real words too.
  const isEnding = (word) => ENDINGS.has(word);
  const matched = toWords(name).filter((w) => highlight.includes(w));
  if (matched.every(isEnding) && !highlight.every(isEnding)) return escape(name);
  return name
    .split(' ')
    .map((word) => (toWords(word).some((w) => highlight.includes(w)) ? `<mark>${escape(word)}</mark>` : escape(word)))
    .join(' ');
}

function highlightNumber(number, highlight) {
  const part = highlight.find((h) => number.includes(h) && h.length < number.length);
  return part ? escape(number).replace(part, `<mark>${escape(part)}</mark>`) : escape(number);
}

const markCharacters = (text, positions) =>
  [...text].map((c, i) => (positions.includes(i) ? `<mark>${escape(c)}</mark>` : escape(c))).join('');

function differenceText({ different, missing, extra, swapped }) {
  const parts = [
    different && `${different} ${different === 1 ? 'character is' : 'characters are'} different`,
    missing && `${missing} ${missing === 1 ? 'character was' : 'characters were'} missing`,
    extra && `${extra} extra ${extra === 1 ? 'character was' : 'characters were'} typed`,
    swapped && `${swapped * 2} characters were swapped`,
  ].filter(Boolean);
  return titleCase(andList(parts));
}

// ---------- Company popup ----------

function drawDetails(c) {
  const key = toWords(c.name).join(' ');
  const twins = companies.filter((o) => o !== c && toWords(o.name).join(' ') === key);
  const facts = [
    ['Company number', `<span class="number"><span data-number>${escape(c.number)}</span>${copyButton(c.number)}</span>`],
    ['Status', `${statusTag(c.status)} <small>${STATUS_MEANING[c.status]}</small>`],
    ['State', escape(c.state)],
    ['Registered on', longDate(c.incorporated)],
    ['Company type', c.number.slice(12, 15) === 'PLC' ? 'Public limited' : 'Private limited'],
    ['Paid-up capital', `${rupees(c.capital)} <small>Paid in by shareholders.</small>`],
  ];
  $('details-content').innerHTML = `
```

## Tool result (2026-12-29T12:45:42.469Z)

```
    <div class="details-head"><div>${history.state?.previous ? `<button type="button" class="link previous" data-previous>${icon('back')}Previous company</button>` : ''}
      <h2 id="details-name" tabindex="-1" autofocus>${escape(c.name)}</h2>
      ${c.oldName ? `<p class="former">Formerly ${escape(c.oldName)}</p>` : ''}</div>
      <button type="button" class="icon-button" data-close aria-label="Close">${icon('close')}</button></div>
    <div class="details-body"><dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <button type="button" class="button copy-both" data-copy="${escape(`${c.name}, ${c.number}`)}" data-what="Name and number">${icon('copy')}Copy name and number</button>
      ${twins.length ? `<section class="twins"><h3>${twins.length === 1 ? 'Another company has' : `${twins.length} other companies have`} this name</h3><ul>${twins
        .map((t) => `<li><button type="button" data-company="${escape(t.number)}"><strong>${escape(t.state)}, ${monthYear(t.incorporated)}</strong>${statusTag(t.status)}${t.oldName ? `<small>Formerly ${escape(t.oldName)}</small>` : ''}<small>${escape(t.number)}</small></button></li>`)
        .join('')}</ul></section>` : ''}</div>`;
}

/** Shows or hides the details so that they match the page address: beside the list, or over it on a small screen. */
function syncDetails() {
  const number = new URLSearchParams(location.search).get('company');
  const company = companies.find((c) => c.number === number);
  const wasIn = ui.details.contains(document.activeElement);
  const last = ui.details.dataset.shown;
  if (!company) {
    if (ui.details.open) keepInPlace(last, () => ui.details.close());
    delete ui.details.dataset.shown;
    markOpen();
    if (wasIn) rowOf(last)?.querySelector('.name').focus({ preventScroll: true });
    nameTab();
    return;
  }
  drawDetails(company);
  ui.details.dataset.shown = company.number;
  nameTab(company);
  if (ui.details.open) $('details-name').focus({ preventScroll: true }); // the content was replaced, so say what it is now
  else keepInPlace(company.number, showDetails);
  markOpen();
  ui.details.scrollTop = 0;
}

function showDetails() {
  $('shell').classList.toggle('beside', wide.matches);
  if (wide.matches) ui.details.show();
  else ui.details.showModal();
}

const rowOf = (number) => ui.results.querySelector(`.row[data-company="${number}"]`);
const isOver = () => ui.details.matches(':modal');

/** The list gets narrower or wider, so its rows move. Keep the chosen one where it was on the screen. */
function keepInPlace(number, change) {
  const before = rowOf(number)?.getBoundingClientRect().top;
  change();
  if (!ui.details.open) $('shell').classList.remove('beside');
  if (before === undefined || before < 0 || before > innerHeight) return;
  window.scrollBy({ top: rowOf(number).getBoundingClientRect().top - before, behavior: 'instant' });
}

/** Marks the row whose details are open. */
function markOpen() {
  const number = ui.details.dataset.shown;
  for (const row of ui.results.querySelectorAll('.row')) {
    const isThis = row.dataset.company === number;
    row.classList.toggle('open', isThis);
    if (isThis) row.querySelector('.name').setAttribute('aria-current', 'true');
    else row.querySelector('.name').removeAttribute('aria-current');
  }
}

function openCompany(number, fromDetails) {
  if (number === ui.details.dataset.shown) return;
  if (ui.details.open && !fromDetails) {
    // Going down the list with the details beside it: one step, so Back closes them.
    history.replaceState(history.state && { ...history.state, previous: false }, '', address(number));
  } else {
    // Back returns to the previous company if there was one, and otherwise closes the details.
    // `popup` counts the steps, so that closing can undo them all at once.
    history.pushState({ popup: (history.state?.popup ?? 0) + 1, previous: ui.details.open }, '', address(number));
  }
  remember();
  syncDetails();
}

let goingBack = false; // Back takes a moment, so a second Esc must not go back twice

function closeCompany() {
  if (goingBack) return;
  if (history.state?.popup) {
    goingBack = true;
    history.go(-history.state.popup);
  } else {
    history.replaceState(null, '', address());
    syncDetails();
  }
}

// ---------- Recent searches ----------

function remember() {
  searchDone = true;
  if (search && ui.query.value.trim() && search(ui.query.value).kind !== 'none') recent.add(ui.query.value.trim());
}

function toggleRecent() {
  const items = recent.list();
  const show = document.activeElement === ui.query && !ui.query.value && items.length > 0;
  ui.recent.hidden = !show;
  if (!show) return;
  ui.recent.innerHTML = `<div class="recent-head"><span>Recent searches on this device</span><button type="button" class="link" data-clear-recent>Clear</button></div>
    <ul>${items.map((q) => `<li><button type="button" data-recent="${escape(q)}">${icon('clock')}<span>${escape(q)}</span></button></li>`).join('')}</ul>`;
}

// ---------- Events ----------

function closeGroups() {
  toggledGroups.clear();
  fullGroups.clear();
}

function setQuery(text) {
  ui.query.value = text;
  tooLong = false;
  searchAgain();
}

/** Draws a new search. The page stays where it was, so offer a way up when the best matches are out of view. */
function searchAgain() {
  closeGroups();
  update({ newSearch: true });
  const found = ui.results.querySelector('.row, .group');
  $('to-best').lastElementChild.textContent = ui.results.querySelector('.message') ? 'Suggestions above' : 'Best matches above';
  $('to-best').hidden = !found || !resultsStartHidden();
}

const resultsStartHidden = () => ui.results.getBoundingClientRect().top < stickyHeight() - 1;

function showBest() {
  $('to-best').hidden = true;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ui.results.focus({ preventScroll: true });
  window.scrollTo({ top: scrollY + ui.results.getBoundingClientRect().top - stickyHeight(), behavior: calm ? 'auto' : 'smooth' });
}

/** For buttons that change part of the search, such as "Show Kerala instead". */
function apply({ query, state }) {
  if (state !== undefined) ui.state.value = state;
  setQuery(query);
  ui.results.focus({ preventScroll: true });
}

function reset() {
  ui.state.value = '';
  ui.status.value = '';
  setQuery('');
  ui.query.focus({ preventScroll: true });
  toggleRecent();
}

async function copy(button) {
  if (button.dataset.busy) return;
  const text = button.dataset.copy;
  let copied = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    copied = copyTheOldWay(text, button);
  }
  if (!isOver()) remember();

  const before = button.innerHTML;
  const label = button.getAttribute('aria-label');
  button.dataset.busy = 'true';
  button.removeAttribute('aria-label'); // so the button is called "Copied" while it says so
  button.innerHTML = copied ? `${icon('check')}Copied` : 'Couldn’t copy';
  button.classList.toggle('done', copied);
  if (!copied) selectNumber(button);
  announce(copied ? `${button.dataset.what ?? 'Company number'} copied` : 'Couldn’t copy. The company number is selected, so you can copy it yourself.');

  const restore = () => {
    button.innerHTML = before;
    if (label) button.setAttribute('aria-label', label);
    button.classList.remove('done');
    delete button.dataset.busy;
  };
  // A failure stays until the user does something else, because there is something to do about it.
  if (copied) setTimeout(restore, 1600);
  else setTimeout(() => document.addEventListener('pointerdown', restore, { once: true }));
}

/** For browsers that block the clipboard. */
function copyTheOldWay(text, button) {
  const box = document.createElement('textarea');
  box.value = text;
  box.className = 'sr-only';
  (button.closest('dialog') ?? document.body).append(box);
  box.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    // Reported by the caller.
  }
  box.remove();
  button.focus({ preventScroll: true });
  return copied;
}

function selectNumber(button) {
  const number = button.closest('.number, .details-body')?.querySelector('[data-number], span');
  if (number) getSelection().selectAllChildren(number);
}

/** Text outside an open popup is hidden from screen readers, so the popup has its own line. */
function announce(text) {
  const line = isOver() ? $('details-announce') : ui.announce;
  line.textContent = '';
  setTimeout(() => (line.textContent = text), 50);
}

ui.query.addEventListener('input', () => {
  if (/[\r\n]/.test(ui.query.value)) ui.query.value = ui.query.value.replace(/\s*[\r\n]+\s*/g, ' '); // pasted over several lines
  tooLong = ui.query.value.length > MAX_QUERY;
  if (tooLong) ui.query.value = ui.query.value.slice(0, MAX_QUERY);
  searchAgain();
  toggleRecent();
});
ui.query.addEventListener('focus', toggleRecent);
ui.query.addEventListener('click', toggleRecent);
ui.query.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !ui.recent.hidden) {
    ui.recent.hidden = true;
    e.stopPropagation(); // the first Esc is for the list of searches, not the details
  }
  if (e.key === 'Enter' && !e.isComposing) {
    e.preventDefault(); // the box can wrap, but a search is one line
    ui.form.requestSubmit();
  }
});
$('searchbox').addEventListener('focusout', (e) => {
  if (!e.currentTarget.contains(e.relatedTarget)) ui.recent.hidden = true;
});
$('searchbox').addEventListener('mousedown', (e) => {
  if (e.target.closest('button')) e.preventDefault(); // keep focus in the box while a button is pressed
});
ui.form.addEventListener('submit', (e) => {
  e.preventDefault();
  remember();
  if (matchMedia('(pointer: coarse)').matches) ui.query.blur(); // puts the phone keyboard away
});
for (const select of [ui.state, ui.status]) {
  select.addEventListener('change', searchAgain);
}
window.addEventListener('popstate', () => {
  // The popup may have been opened from a link, leaving no step without a company to go back to.
  if (goingBack && new URLSearchParams(location.search).has('company')) history.replaceState(null, '', address());
  goingBack = false;
  const onScreen = () => [ui.query.value.trim(), ui.state.value, ui.status.value].join('|');
  const before = onScreen();
  readAddress();
  if (onScreen() !== before) {
    closeGroups();
    update({ fromHistory: true }); // only when needed: redrawing loses the keyboard position
  }
  $('to-best').hidden = true;
  searchDone = true;
  syncDetails();
});
ui.details.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeCompany();
});

ui.details.addEventListener('close', () => {
  // A second Esc closes the popup without asking, so bring the address back in line.
  if (!ui.details.open && new URLSearchParams(location.search).has('company')) closeCompany();
});

// The window was resized or the tablet turned: move the open details beside or over the list.
function fitDetails() {
  if (!ui.details.open || isOver() !== wide.matches) return;
  ui.details.close();
  showDetails();
}

document.addEventListener('click', (e) => {
  const hit = (selector) => e.target.closest(selector);
  let el;
  if ((el = hit('[data-copy]'))) copy(el);
  else if ((e.target === ui.details && isOver()) || hit('[data-close]')) closeCompany();
  else if ((el = hit('[data-company]'))) {
    if (!String(getSelection())) openCompany(el.dataset.company, ui.details.contains(el)); // don't open while selecting text
  } else if ((el = hit('[data-more]'))) {
    const at = [...ui.results.querySelectorAll('.name, [data-more]')].indexOf(el);
    fullGroups.add(el.dataset.more);
    update();
    ui.results.querySelectorAll('.name, [data-more]')[at]?.focus({ preventScroll: true }); // the first new company
  } else if ((el = hit('[data-group]'))) {
    const title = el.dataset.group;
    if (!toggledGroups.delete(title)) toggledGroups.add(title);
    update();
    // The list was redrawn: put the keyboard back on the same heading.
    [...ui.results.querySelectorAll('[data-group]')].find((b) => b.dataset.group === title)?.focus({ preventScroll: true });
  } else if ((el = hit('[data-recent]'))) {
    setQuery(el.dataset.recent);
    ui.recent.hidden = true;
  } else if (hit('[data-clear-recent]')) {
    recent.clear();
    toggleRecent();
  } else if (hit('#clear-query')) {
    setQuery('');
    ui.query.focus();
    toggleRecent();
  } else if ((el = hit('[data-apply]'))) apply(JSON.parse(el.dataset.apply));
  else if (hit('#to-best')) showBest();
  else if (hit('[data-previous]')) history.back();
  else if (hit('#reset, [data-reset]')) reset();
  else if (hit('[data-retry]')) load();
});

// Up and Down move through the results or recent searches, and / jumps to the search box.
document.addEventListener('keydown', (e) => {
  if (isOver() || e.ctrlKey || e.metaKey || e.altKey) return;
  const at = document.activeElement;
  if (e.key === 'Escape' && ui.details.open) closeCompany();
  if (e.key === '/' && !at.matches('input, select, textarea')) {
    e.preventDefault();
    ui.query.focus({ preventScroll: true });
    ui.query.select();
  }
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  // In a long search that wraps, Up and Down first move within the box.
  if (at === ui.query && ui.query.value && e.key === 'ArrowDown' && ui.query.selectionEnd < ui.query.value.length) return;
  // With details open beside the list, Up and Down go on from the company they belong to.
  const inDetails = at.id === 'details-name' && rowOf(ui.details.dataset.shown);
  const inResults = ui.results.contains(at) || inDetails;
  if (at !== ui.query && !inResults && !ui.recent.contains(at)) return;
  const stops = ui.recent.hidden
    ? [...ui.results.querySelectorAll('.name, [data-group], [data-more]')]
    : [...ui.recent.querySelectorAll('[data-recent]')];
  const row = inDetails || at.closest('.row');
  const current = stops.indexOf(row?.querySelector('.name') ?? at);
  if (current < 0 && e.key === 'ArrowUp') return;
  e.preventDefault();
  if (e.key === 'ArrowDown') stops[current + 1]?.focus();
  else if (current > 0) stops[current - 1].focus();
  else ui.query.focus({ preventScroll: true });
});

// ---------- What stays in view while scrolling ----------

// A tablet or small laptop keeps the blue bar, a phone only the search box and the count. On a wide
// screen the blue panel is beside the list, so it covers nothing. A very short screen keeps nothing.
const stickyParts = [ui.panel, ui.searchbar, $('total-bar')];
function stickyHeight() {
  const band = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--band')) || 0; // the blue edge along the top
  return stickyParts.reduce((sum, part) => {
    const { position, top } = getComputedStyle(part);
    if (position !== 'sticky' || part.offsetWidth < innerWidth / 2) return sum;
    return sum + part.offsetHeight + Math.min(0, parseFloat(top)); // part of the bar scrolls away
  }, band);
}

const measure = new ResizeObserver(() => {
  fitQuery();
  fitDetails();
  document.documentElement.style.setProperty('--sticky-height', `${stickyHeight()}px`);
  document.documentElement.style.setProperty('--searchbar-height', `${ui.searchbar.offsetHeight}px`);
});
for (const part of [...stickyParts, document.documentElement]) measure.observe(part);

window.addEventListener('scroll', () => {
  if (!$('to-best').hidden && !resultsStartHidden()) $('to-best').hidden = true;
}, { passive: true });

// ---------- Start ----------

async function load() {
  ui.results.innerHTML = '<div class="skeleton"></div>'.repeat(8);
  ui.total.textContent = 'Loading the company list…';
  try {
    const response = await fetch('data/companies.csv');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    companies = parseCompanies(await response.text());
    search = createSearch(companies);
  } catch (error) {
    console.error(error);
    ui.total.textContent = '';
    ui.results.innerHTML = `<div class="message" role="alert"><h2>The company list didn’t load</h2>
      <p>This doesn’t mean the company is missing. Check your connection and try again.</p>
      <div class="actions"><button type="button" class="button" data-retry>Try again</button></div></div>`;
    return;
  }
  update();
  syncDetails();
}

drawFilters(null);
readAddress();
load();
```

## Tool result (2026-12-29T12:45:52.391Z)

```
/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe
/c/Program Files/Google/Chrome/Application/chrome.exe
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ModuleNotFoundError: No module named 'playwright'
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ModuleNotFoundError: No module named 'PIL'
HTTP/1.1 200 OK
live-matches
11148
HTTP/1.0 200 OK
```

## Claude (2026-12-29T12:45:58.657Z)

Chrome is installed and the tests pass (77/77), so I'll drive headless Chrome directly, with no new dependencies. I'm also checking the numbers I plan to quote.

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:45:58.663Z)

```json
{
  "advance": true
}
```

## Tool result (2026-12-29T12:45:58.737Z)

```
Plan updated: step 3 of 6 is in progress.
```

## Tool call: Bash (2026-12-29T12:46:07.147Z)

```json
{
  "command": "S=\"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad\"; mkdir -p docs\ncat > \"$S/shots.mjs\" <<'E'\nimport { spawn } from 'node:child_process';\nimport { writeFileSync } from 'node:fs';\nconst [out, profile] = process.argv.slice(2);\nconst srv = spawn('python', ['-m','http.server','4179','--bind','127.0.0.1'], {stdio:'ignore'});\nconst chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new','--remote-debugging-port=9333','--no-first-run','--hide-scrollbars',`--user-data-dir=${profile}`,'about:blank'], {stdio:'ignore'});\nconst sleep = ms => new Promise(r => setTimeout(r, ms));\nlet t; for (let i=0;i<40&&!t;i++){ await sleep(250); try { t=(await (await fetch('http://127.0.0.1:9333/json')).json()).find(x=>x.type==='page'); } catch {} }\nconst ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);\nlet id=0; const wait=new Map(); ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id) wait.get(m.id)(m.result??m.error)};\nconst cmd=(method,params={})=>new Promise(r=>{wait.set(++id,r); ws.send(JSON.stringify({id,method,params}))});\nconst N='U16488TG1997PTC100685';\nconst shots=[\n ['overview',1280,760,1.5,`q=Manthan+Logistics+Private+Limited&company=${N}`],\n ['misspelt',800,520,1.5,'q=Manthn+Logistics'],\n ['wrong-number',800,520,1.5,'q=U16488TG1997PTC100686'],\n ['old-name',800,520,1.5,'q=Everline+Foods'],\n ['not-in-state',800,520,1.5,'q=Kaveriya+Trading&state=Delhi'],\n ['phone-list',390,760,2,'q=Manthan+Logistics'],\n ['phone-details',390,760,2,`q=Manthan+Logistics&company=${N}`],\n];\nfor (const [name,width,height,scale,q] of shots){\n await cmd('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:scale,mobile:width<700});\n await cmd('Page.navigate',{url:'http://127.0.0.1:4179/?'+q}); await sleep(1300);\n const r=await cmd('Runtime.evaluate',{returnByValue:true,expression:`document.activeElement.blur(); [document.querySelectorAll('.row').length, document.documentElement.scrollWidth, document.querySelector('#notes').innerText, document.querySelector('.message')?.innerText].join(' | ')`});\n console.log(name, r.result.value);\n await sleep(200);\n const p=await cmd('Page.captureScreenshot',{format:'png'}); writeFileSync(`${out}/${name}.png`,Buffer.from(p.data,'base64'));\n}\nawait cmd('Browser.close'); srv.kill(); process.exit();\nE\nnode \"$S/shots.mjs\" docs \"$S/chrome\"; ls -la docs",
  "description": "Capture seven page screenshots with headless Chrome",
  "timeout": 60000
}
```

## Tool call: Bash (2026-12-29T12:46:12.957Z)

```json
{
  "command": "cat > \"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad/facts.mjs\" <<'E'\nimport { readFileSync } from 'node:fs';\nimport { pathToFileURL } from 'node:url';\nconst u = f => pathToFileURL(process.cwd()+'/src/'+f).href;\nconst { parseCompanies } = await import(u('data.js')); const { createSearch } = await import(u('search.js'));\nconst C = parseCompanies(readFileSync('data/companies.csv','utf8')); const s = createSearch(C);\nconst by={}; for (const c of C) (by[c.name]??=[]).push(c);\nconsole.log('rows sharing an exact name', Object.values(by).filter(a=>a.length>1).flat().length, 'with old name', C.filter(c=>c.oldName).length);\nfor (const q of ['Manthn Logistics','Zefirus Electricals','Blue Peak Infra','ManthanLogistics','Everline Foods','U16488 TG 1997 PTC 100685','U16488TG1997PTC1OO685','U16488TG1997PTC100686','100685','companies in TN','Manthan not active','Manthan Logistics 10/1997','Manthan Logistics Mumbai','Tata Motors','Chandika Foods','Maohan','Manthan Logistics']) {\n  const r=s(q); console.log(q,'=>',r.kind,r.companies.length,[...new Set(r.companies.map(c=>c.name))].slice(0,3).join('; '),'|',r.notes.map(n=>n.type).join(),r.message?.type??'');\n}\nconst qs=['Manthn Logistics','M','U16488TG1997PTC100686','Zefirus Electricals','companies in TN','']; const T=[];\nfor (let i=0;i<60;i++) for (const q of qs){const a=performance.now(); s(q); T.push(performance.now()-a);} T.sort((a,b)=>a-b);\nconsole.log('ms median',T[T.length>>1].toFixed(1),'p95',T[Math.floor(T.length*.95)].toFixed(1));\nE\nnode \"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad/facts.mjs\"; grep -c \"^test(\" test/search.test.js; grep -c \"^| [A-H][0-9]\" TEST-CASES.md",
  "description": "Verify example searches, counts and search speed"
}
```

## Tool result (2026-12-29T12:46:26.995Z)

```
overview 7 | 1280 |  | 
misspelt 7 | 800 | Showing search results for Manthan Logistics | 
wrong-number 1 | 800 |  | No company has this number

U16488TG1997PTC100686

Clear search and filters

Did you mean this company?
old-name 1 | 800 |  | 
not-in-state 3 | 800 |  | No company called “Kaveriya Trading” in Delhi
Clear search and filters

Did you mean one of these?
phone-list 7 | 390 |  | 
phone-details 7 | 390 |  | 
total 832
drwxr-xr-x 1 tmanc 197609      0 Dec 29 18:16 .
drwxr-xr-x 1 tmanc 197609      0 Dec 29 18:16 ..
-rw-r--r-- 1 tmanc 197609 102486 Dec 29 18:16 misspelt.png
-rw-r--r-- 1 tmanc 197609  94489 Dec 29 18:16 not-in-state.png
-rw-r--r-- 1 tmanc 197609  52067 Dec 29 18:16 old-name.png
-rw-r--r-- 1 tmanc 197609 235987 Dec 29 18:16 overview.png
-rw-r--r-- 1 tmanc 197609 118099 Dec 29 18:16 phone-details.png
-rw-r--r-- 1 tmanc 197609 148873 Dec 29 18:16 phone-list.png
-rw-r--r-- 1 tmanc 197609  76124 Dec 29 18:16 wrong-number.png
```

## Tool result (2026-12-29T12:46:27.918Z)

```
rows sharing an exact name 308 with old name 90
Manthn Logistics => list 7 Manthan Logistics Private Limited; Manthan Logistics India Private Limited; Manthan Logistics Limited | corrected 
Zefirus Electricals => list 4 Zephyrus Electricals India Limited; Zephyrus Electricals Private Limited; Zephyrus Electricals Limited | corrected 
Blue Peak Infra => list 3 Bluepeak Infra India Limited; Bluepeak Infra India Private Limited; Bluepeak Infra Private Limited |  
ManthanLogistics => list 7 Manthan Logistics Private Limited; Manthan Logistics India Private Limited; Manthan Logistics Limited |  
Everline Foods => list 1 Quillon Agro India Private Limited |  
U16488 TG 1997 PTC 100685 => list 1 Manthan Logistics Private Limited |  
U16488TG1997PTC1OO685 => list 1 Manthan Logistics Private Limited | number-letters 
U16488TG1997PTC100686 => suggest 1 Manthan Logistics Private Limited |  number-typo
100685 => list 1 Manthan Logistics Private Limited |  
companies in TN => list 52 Aarohan Logistics India Private Limited; Bluepeak Foods Private Limited; Bluepeak Infra India Private Limited | narrowed 
Manthan not active => list 15 Manthan Electricals India Private Limited; Manthan Steels India Limited; Manthan Agro Private Limited | narrowed 
Manthan Logistics 10/1997 => list 1 Manthan Logistics Private Limited | narrowed 
Manthan Logistics Mumbai => list 7 Manthan Logistics Private Limited; Manthan Logistics India Private Limited; Manthan Logistics Limited | city 
Tata Motors => none 0  |  name
Chandika Foods => suggest 61 Chandika Agro Private Limited; Chandika Electricals Private Limited; Chandika Logistics Limited |  name
Maohan => list 52 Manthan Chemicals Private Limited; Manthan Electricals Private Limited; Manthan Foods India Private Limited | corrected 
Manthan Logistics => list 7 Manthan Logistics Private Limited; Manthan Logistics India Private Limited; Manthan Logistics Limited |  
ms median 0.5 p95 4.8
71
84
```

## Tool call: Read (2026-12-29T12:46:29.397Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\Desktop\\filesure-company-search\\docs\\overview.png"
}
```

## Tool result (2026-12-29T12:46:29.499Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:46:29.977Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\Desktop\\filesure-company-search\\docs\\misspelt.png"
}
```

## Tool result (2026-12-29T12:46:30.016Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:46:30.298Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\Desktop\\filesure-company-search\\docs\\wrong-number.png"
}
```

## Tool result (2026-12-29T12:46:30.347Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:46:30.802Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\Desktop\\filesure-company-search\\docs\\old-name.png"
}
```

## Tool result (2026-12-29T12:46:30.859Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:46:31.357Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\Desktop\\filesure-company-search\\docs\\not-in-state.png"
}
```

## Tool result (2026-12-29T12:46:31.418Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:46:31.944Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\Desktop\\filesure-company-search\\docs\\phone-list.png"
}
```

## Tool result (2026-12-29T12:46:32.005Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:46:32.069Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\Desktop\\filesure-company-search\\docs\\phone-details.png"
}
```

## Tool result (2026-12-29T12:46:32.111Z)

```
[image]
```

## Claude (2026-12-29T12:46:42.111Z)

The screenshots are accurate and clean. Now writing the README.

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:46:42.369Z)

```json
{
  "advance": true
}
```

## Tool result (2026-12-29T12:46:42.472Z)

```
Plan updated: step 4 of 6 is in progress.
```

## Tool call: Bash (2026-12-29T12:47:08.519Z)

````json
{
  "command": "cat > README.md <<'E'\n# Company search\n\nFind the right Indian company in a list of 600, even when the name is misspelt, out of date or half typed.\n\n**[Open the live page](https://filesure-company-search-seven-ivory.vercel.app)**\n\n![Searching for Manthan Logistics Private Limited shows five companies with exactly that name, with one company's details open beside the list](docs/overview.png)\n\nThe companies are made up. This is not the real company register.\n\n## The problem\n\nChartered accountants, lawyers and business owners often need to find one particular company. Two things get in the way:\n\n- **What they type is rarely exact.** It may be a misspelling, an old name, half a name, or a number copied from a PDF.\n- **A name is not enough.** In this list, 308 of the 600 companies share their exact name with at least one other.\n\nSo the page follows one rule: **don't guess the one company someone means. Show the companies they could be looking for, with enough detail to recognise the right one.**\n\n## What it does\n\n<table>\n<tr>\n<td width=\"50%\" valign=\"top\"><strong>Corrects spelling, and says so</strong><br><code>Manthn Logistics</code> finds Manthan Logistics.<br><br><img src=\"docs/misspelt.png\" alt=\"Results for Manthn Logistics, with the line: Showing search results for Manthan Logistics\"></td>\n<td width=\"50%\" valign=\"top\"><strong>Finds the closest company number</strong><br>The characters that differ are marked in both numbers.<br><br><img src=\"docs/wrong-number.png\" alt=\"A company number with a wrong last digit, and the closest real number below it\"></td>\n</tr>\n<tr>\n<td valign=\"top\"><strong>Searches old names</strong><br><code>Everline Foods</code> is now Quillon Agro India.<br><br><img src=\"docs/old-name.png\" alt=\"Quillon Agro India Private Limited, marked as formerly Everline Foods\"></td>\n<td valign=\"top\"><strong>Offers the nearest matches</strong><br>If nothing fits, it says so before suggesting anything.<br><br><img src=\"docs/not-in-state.png\" alt=\"No company called Kaveriya Trading in Delhi, followed by Kaveriya Trading in other states\"></td>\n</tr>\n</table>\n\nIt also understands details typed with the name:\n\n| Type this | To get |\n|---|---|\n| `companies in TN` | Companies in Tamil Nadu |\n| `Manthan not active` | Manthan companies with any other status |\n| `Manthan Logistics 10/1997` | The one registered in October 1997 |\n| `100685` | The company whose number ends in those digits |\n\nResults update while typing, and can be filtered by state and status. Opening a company shows its full details, any others with the same name, and buttons to copy its number.\n\nOn a phone, rows become cards and details fill the screen:\n\n<p align=\"center\">\n<img src=\"docs/phone-list.png\" width=\"270\" alt=\"Search results as cards on a phone\">\n&nbsp;&nbsp;&nbsp;\n<img src=\"docs/phone-details.png\" width=\"270\" alt=\"Company details filling a phone screen\">\n</p>\n\n## How a search works\n\n```mermaid\nflowchart TD\n    A[Typed text] --> B{Looks like a<br>company number?}\n    B -- Yes --> C{In the list?}\n    C -- \"Yes, in full or in part\" --> R[Show the matches]\n    C -- \"No, but up to 4 mistakes away\" --> S[\"Say nothing matched,<br>then 'Did you mean?'\"]\n    C -- Nothing close --> T[Say nothing matched,<br>with search tips]\n    B -- No --> D[Work out each word:<br>name, state, status or date]\n    D --> E[Swap misspelt words<br>for the closest known ones]\n    E --> F{Any company<br>with all of them?}\n    F -- Yes --> G[Put the best<br>name match first] --> R\n    F -- Only parts match --> S\n    F -- No --> T\n```\n\nCurrent names come before old ones. Between equally good matches, active companies come first.\n\n## Why it works this way\n\n| Decision | Reason |\n|---|---|\n| Search runs in the browser | 600 rows is a small file, so results can appear on every keystroke without a server. The full register would need a search server. |\n| Endings such as \"Private Limited\" change the order but never remove a company | 506 of the 600 names contain \"Private Limited\", and people often leave it out or get it wrong. |\n| Company numbers can have up to 4 mistakes | In [a simulation](scripts/check-number-limit.mjs) of 8,000 mistyped numbers, the closest match was always the right company. A longer list would need a lower limit. |\n| The page address holds the search | Refresh, Back and shared links all keep it. |\n| Recent searches stay on the device | What someone looks up is private. The last 5 are kept, and can be cleared. |\n| No framework or build step | It is one page with one list, so plain JavaScript is enough and there is less to maintain. |\n\n## Tech stack\n\n- **Page:** HTML, CSS and JavaScript modules, with no dependencies\n- **Data:** one CSV file, loaded when the page opens\n- **Tests:** Node's built-in test runner\n- **Hosting:** Vercel, as static files\n\n```mermaid\nflowchart LR\n    CSV[(companies.csv)] --> APP[\"<b>app.js</b><br>loads the list,<br>draws the page\"]\n    APP -- \"text and filters\" --> SEARCH[\"<b>search.js</b><br>finds and ranks\"]\n    SEARCH -- \"results and notes\" --> APP\n    DATA[\"<b>data.js</b><br>reads rows,<br>states and statuses\"] --- APP\n    DATA --- SEARCH\n    TEXT[\"<b>text.js</b><br>spelling, sound<br>and dates\"] --- SEARCH\n    TEXT --- APP\n    RECENT[\"<b>recent.js</b><br>last 5 searches\"] --- APP\n```\n\n`search.js` knows nothing about the page, so the tests can run it directly on the real list.\n\n## Run it\n\nYou need Python for the local server, and Node 20 or newer for the tests. There is nothing to install.\n\n```sh\npython -m http.server 4173    # then open http://127.0.0.1:4173\nnpm test\n```\n\n## Known limits\n\n- `after 1997` and `before 2000` are not understood. Only the year itself is used.\n- The list has states but no cities. A typed city is answered with its state.\n- It has not been tested with a real screen reader.\n\n## More detail\n\n- [TEST-CASES.md](TEST-CASES.md): every situation considered and what should happen. Test names start with its case numbers.\n- [PRODUCT.md](PRODUCT.md): who the page is for.\n- [DESIGN.md](DESIGN.md): colours, type and layout.\n- [scripts/](scripts): the data checks behind the decisions.\nE\nS=\"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad\"\ncat > \"$S/check.mjs\" <<'E'\nimport { spawn } from 'node:child_process';\nimport { readFileSync, writeFileSync, existsSync } from 'node:fs';\nimport { pathToFileURL } from 'node:url';\nconst [S]=process.argv.slice(2); const md=readFileSync('README.md','utf8');\nfor (const m of md.matchAll(/(?:\\]\\(|src=\")(?!http)([^)\"]+)/g)) if(!existsSync(m[1])) console.log('MISSING',m[1]);\nwriteFileSync(S+'/r.html',`<!doctype html><meta charset=utf-8><base href=\"${pathToFileURL(process.cwd()).href}/\"><style>body{font:16px/1.5 system-ui;width:850px;margin:30px auto}img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:6px 13px}</style><div id=o></div><script src=\"https://cdn.jsdelivr.net/npm/marked@15/marked.min.js\"></script><script type=module>import m from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';o.innerHTML=marked.parse(${JSON.stringify(md).replace(/</g,'\\\\u003c')});m.initialize({startOnLoad:false});for(const c of document.querySelectorAll('.language-mermaid')){const d=document.createElement('div');d.className='mermaid';d.textContent=c.textContent;c.parentNode.replaceWith(d)}try{await m.run();document.title='ok'}catch(e){document.title='ERR '+e.message}</script>`);\nconst chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port=9334','--no-first-run',`--user-data-dir=${S}/chrome2`,pathToFileURL(S+'/r.html').href],{stdio:'ignore'});\nconst sleep=ms=>new Promise(r=>setTimeout(r,ms)); let t; for(let i=0;i<60;i++){await sleep(300);try{t=(await(await fetch('http://127.0.0.1:9334/json')).json()).find(x=>x.type==='page');if(/^(ok|ERR)/.test(t.title))break}catch{}}\nconsole.log(t.title); const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const w=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);w.get(m.id)?.(m.result??m.error)};const cmd=(method,params={})=>new Promise(r=>{w.set(++id,r);ws.send(JSON.stringify({id,method,params}))});\nconst h=(await cmd('Runtime.evaluate',{returnByValue:true,expression:`JSON.stringify([document.documentElement.scrollHeight,[...document.images].filter(i=>!i.naturalWidth).length,...[...document.querySelectorAll('.mermaid')].map(e=>e.getBoundingClientRect().top)])`})).result.value; console.log(h); const H=JSON.parse(h)[0];\nfor(let i=0;i*1700<H;i++){const p=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:i*1700,width:940,height:Math.min(1700,H-i*1700),scale:.8}});writeFileSync(`${S}/p${i}.png`,Buffer.from(p.data,'base64'));console.log('p'+i)}\nawait cmd('Browser.close');process.exit();\nE\nnode \"$S/check.mjs\" \"$S\"; wc README.md; grep -nP '[^\\x00-\\x7F]' README.md; du -ch docs/* | tail -1",
  "description": "Write the README, render it with diagrams and check links",
  "timeout": 60000
}
````

## Tool result (2026-12-29T12:47:12.389Z)

```
ok
[5549,0,2757.453125,4463.640625]
p0
p1
p2
p3
 123  929 6068 README.md
824K	total
```

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:47:14.396Z)

```json
{
  "advance": true
}
```

## Tool result (2026-12-29T12:47:14.487Z)

```
Plan updated: step 5 of 6 is in progress.
```

## Tool call: Read (2026-12-29T12:47:14.916Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\AppData\\Local\\Temp\\claude\\s\\976608514882\\scratchpad\\p0.png"
}
```

## Tool result (2026-12-29T12:47:15.022Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:47:15.219Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\AppData\\Local\\Temp\\claude\\s\\976608514882\\scratchpad\\p1.png"
}
```

## Tool result (2026-12-29T12:47:15.292Z)

```
[image]
```

## Tool call: Read (2026-12-29T12:47:15.700Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\AppData\\Local\\Temp\\claude\\s\\976608514882\\scratchpad\\p2.png"
}
```

## Tool result (2026-12-29T12:47:15.803Z)

```
[image]
```

## Tool call: Bash (2026-12-29T12:47:18.330Z)

```json
{
  "command": "cat > \"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad/f2.mjs\" <<'E'\nimport { readFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url';\nconst u=f=>pathToFileURL(process.cwd()+'/src/'+f).href; const {parseCompanies}=await import(u('data.js')),{createSearch}=await import(u('search.js'));\nconst s=createSearch(parseCompanies(readFileSync('data/companies.csv','utf8')));\nfor(const q of ['Manthan after 1997','Manthan before 2000','Private Limited','Mumbai','U16488TG1997','Manthan Logistics Limited']){const r=s(q);console.log(q,r.kind,r.companies.length,JSON.stringify(r.notes),JSON.stringify(r.message))}\nE\nnode \"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad/f2.mjs\"",
  "description": "Check the README's stated limits against the search"
}
```

## Tool result (2026-12-29T12:47:18.656Z)

```
Manthan after 1997 list 3 [{"type":"ignored","words":["after"]},{"type":"narrowed","states":[],"statuses":[],"dates":["1997"],"except":[]}] null
Manthan before 2000 list 4 [{"type":"ignored","words":["before"]},{"type":"narrowed","states":[],"statuses":[],"dates":["2000"],"except":[]}] null
Private Limited list 506 [] null
Mumbai none 0 [] {"type":"city","city":"Mumbai","state":"Maharashtra"}
U16488TG1997 list 1 [] null
Manthan Logistics Limited list 7 [] null
```

## Claude (2026-12-29T12:47:26.153Z)

Both diagrams render but have crossing lines, so I'm simplifying them. I'm also tightening three "why" lines that claimed more than the project's evidence supports.

## Tool call: Bash (2026-12-29T12:47:32.622Z)

````json
{
  "command": "cat > \"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad/fix.py\" <<'E'\nimport re\np='README.md'; t=open(p,encoding='utf-8').read()\nflow='''```mermaid\nflowchart TD\n    A[Typed text] --> B{Company number?}\n    B -- Yes --> C[Compare it with<br>every company number]\n    B -- No --> D[Work out each word: name, state,<br>status or date. Correct the spelling.]\n    C --> E{Any match?}\n    D --> E\n    E -- Yes --> F[Show the companies,<br>best match first]\n    E -- Only close --> G[Say nothing matched,<br>then suggest the closest]\n    E -- No --> H[Say nothing matched,<br>with search tips]\n```'''\nparts='''```mermaid\nflowchart LR\n    CSV[(companies.csv)] --> DATA[\"<b>data.js</b><br>reads the rows\"]\n    DATA --> SEARCH[\"<b>search.js</b><br>finds and ranks\"]\n    TEXT[\"<b>text.js</b><br>spelling and dates\"] --> SEARCH\n    SEARCH --> APP[\"<b>app.js</b><br>draws the page\"]\n    RECENT[\"<b>recent.js</b><br>last 5 searches\"] --> APP\n```'''\nit=iter([flow,parts]); t,n=re.subn(r'```mermaid.*?```',lambda m:next(it),t,flags=re.S); assert n==2\ndef r(a,b):\n    global t; assert t.count(a)==1,a; t=t.replace(a,b)\nr('Endings such as \"Private Limited\" change the order but never remove a company','An ending typed after a name, such as \"Private Limited\", changes the order but never removes a company')\nr('506 of the 600 names contain \"Private Limited\", and people often leave it out or get it wrong.','506 of the 600 companies are Private Limited, so the ending says little about which one is meant.')\nr('What someone looks up is private. The last 5 are kept, and can be cleared.','The last 5 are only a shortcut, so they are never sent anywhere. They can be cleared.')\nr('**What they type is rarely exact.**','**What they type may not match.**')\nr('It may be a misspelling','It could be a misspelling')\nopen(p,'w',encoding='utf-8',newline='\\n').write(t)\nE\nS=\"C:/Users/tmanc/AppData/Local/Temp/claude/s/976608514882/scratchpad\"\npython \"$S/fix.py\" && node \"$S/check.mjs\" \"$S\"; git status --short; git diff --stat; netstat -ano | grep -E ':(4179|9333|9334) .*LISTEN'",
  "description": "Simplify the diagrams, tighten wording and render again",
  "timeout": 60000
}
````

## Tool result (2026-12-29T12:47:35.686Z)

```
ok
[5209,0,2757.453125,4361.265625]
p0
p1
p2
p3
 M README.md
?? docs/
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
 README.md | 127 ++++++++++++++++++++++++++++++++++++++++++++++++++------------
 1 file changed, 104 insertions(+), 23 deletions(-)
```

## Tool call: Bash (2026-12-29T12:47:38.809Z)

```json
{
  "command": "sed -i 's/The last 5 are only a shortcut, so they are never sent anywhere. They can be cleared./They are only a shortcut, so there is no need for an account or a server. The last 5 are kept, and can be cleared./' README.md; grep -n \"Recent searches stay\" README.md",
  "description": "Make the recent-searches reason precise"
}
```

## Tool call: Read (2026-12-29T12:47:39.338Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\AppData\\Local\\Temp\\claude\\s\\976608514882\\scratchpad\\p1.png"
}
```

## Tool call: Read (2026-12-29T12:47:39.915Z)

```json
{
  "file_path": "C:\\Users\\tmanc\\AppData\\Local\\Temp\\claude\\s\\976608514882\\scratchpad\\p2.png"
}
```

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:47:40.389Z)

```json
{
  "advance": true
}
```

## Tool call: Bash (2026-12-29T12:47:41.782Z)

```json
{
  "command": "python - <<'E'\np='HANDOFF.md'; t=open(p,encoding='utf-8').read()\na=\"**Open**\\n\"; assert t.count(a)==1\nt=t.replace(a,\"**README (29 Dec):** rewritten with the problem, features, diagrams, reasons and limits. Screenshots of the page are in `docs/`; retake them if the design changes. Not committed yet.\\n\\n\"+a)\nopen(p,'w',encoding='utf-8',newline='\\n').write(t); print(len(t.splitlines()))\nE\nwc -l HANDOFF.md",
  "description": "Record the README work in the handoff file"
}
```

## Tool result (2026-12-29T12:47:42.040Z)

```
76:| Recent searches stay on the device | They are only a shortcut, so there is no need for an account or a server. The last 5 are kept, and can be cleared. |
```

## Tool result (2026-12-29T12:47:42.115Z)

```
[image]
```

## Tool result (2026-12-29T12:47:42.127Z)

```
[image]
```

## Tool result (2026-12-29T12:47:42.133Z)

```
Plan updated: step 6 of 6 is in progress.
```

## Tool result (2026-12-29T12:47:42.367Z)

```
37
37 HANDOFF.md
```

## Tool call: Bash (2026-12-29T12:47:47.601Z)

```json
{
  "command": "sed -i 's/D\\[Work out each word: name, state,<br>status or date. Correct the spelling.\\]/D[Work out each word<br>and correct the spelling]/' README.md\nsed -i 's/^- `scripts\\/` holds the data checks behind the decisions\\./&\\n- `docs\\/` holds the README screenshots. Retake them when the design changes./' CLAUDE.md\ngrep -n \"correct the spelling\\]\" README.md; git diff CLAUDE.md | grep '^[+-]'; git status --short",
  "description": "Shorten one diagram label and note the docs folder"
}
```

## Tool result (2026-12-29T12:47:49.276Z)

```
58:    B -- No --> D[Work out each word<br>and correct the spelling]
warning: in the working copy of 'CLAUDE.md', LF will be replaced by CRLF the next time Git touches it
--- a/CLAUDE.md
+++ b/CLAUDE.md
+- `docs/` holds the README screenshots. Retake them when the design changes.
 M CLAUDE.md
 M README.md
?? docs/
```

## Claude (2026-12-29T12:47:54.794Z)

Open [README.md](README.md) to read the new version. It isn't committed yet.

**What's in it**
- **Problem:** what people type may not match, and 308 of the 600 companies share their exact name with another. Your "don't guess the one company" rule follows from that.
- **Features:** four captioned screenshots, a short table of searches to try, and two phone screenshots.
- **How and why:** a diagram of how a search works, a table of decisions with reasons, the tech stack with a file diagram, how to run it, and known limits.

**What I checked**
- I ran every example search in it against your real code.
- The counts and the 8,000-number simulation come from your list and scripts.
- All 77 tests pass, and every image and file link works.
- I previewed it in Chrome, not on GitHub. After that I only shortened one diagram label and reworded one table cell.

The seven screenshots are in [docs/](docs/) (about 820 KB). I also added a line about that folder to `CLAUDE.md` and updated `HANDOFF.md`.

**Read before you submit**
1. **Two reasons are my wording:** your notes didn't say why you used no framework, or why recent searches stay on the device. Check those two rows in "Why it works this way", since you may be asked about them.
2. **DRAFT labels:** the README links to `TEST-CASES.md`, which still says many answers were "proposed by the AI and are waiting for review". Reviewers will see that unless you confirm those cases first.

Want me to commit this and push it to main, which also redeploys the live page?

## User (2026-12-29T12:49:40.662Z)

Push to main

## Tool call: Bash (2026-12-29T12:49:44.360Z)

```json
{
  "command": "git fetch -q && git status -sb | head -5 && git add README.md CLAUDE.md docs && git commit -q -F - <<'E' && git push origin main 2>&1 | tail -3\nRewrite README with screenshots, diagrams and reasons\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nE\ngit status -sb; git log -1 --format='%h %s'; git show --stat --format= HEAD\nsed -i 's/ Not committed yet\\.$/ Published on main./' HANDOFF.md; grep -n \"README (29 Dec)\" HANDOFF.md\nsleep 25; curl -s -o /dev/null -w '%{http_code}\\n' https://filesure-company-search-seven-ivory.vercel.app; curl -s -o /dev/null -w '%{http_code}\\n' https://filesure-company-search-seven-ivory.vercel.app/docs/overview.png",
  "description": "Commit, push to main and check the live site"
}
```

## Tool result (2026-12-29T12:50:17.583Z)

```
## main...origin/main
 M CLAUDE.md
 M README.md
?? docs/
warning: in the working copy of 'CLAUDE.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
To https://github.com/83352/filesure-company-search.git
   2fb46c5..82ec39f  main -> main
## main...origin/main
82ec39f Rewrite README with screenshots, diagrams and reasons
 CLAUDE.md              |   1 +
 README.md              | 127 ++++++++++++++++++++++++++++++++++++++++---------
 docs/misspelt.png      | Bin 0 -> 102486 bytes
 docs/not-in-state.png  | Bin 0 -> 94489 bytes
 docs/old-name.png      | Bin 0 -> 52067 bytes
 docs/overview.png      | Bin 0 -> 235987 bytes
 docs/phone-details.png | Bin 0 -> 118099 bytes
 docs/phone-list.png    | Bin 0 -> 148873 bytes
 docs/wrong-number.png  | Bin 0 -> 76124 bytes
 9 files changed, 105 insertions(+), 23 deletions(-)
23:**README (29 Dec):** rewritten with the problem, features, diagrams, reasons and limits. Screenshots of the page are in `docs/`; retake them if the design changes. Published on main.
200
200
```

## Claude (2026-12-29T12:50:20.913Z)

The new README is on main (commit `82ec39f`), and the live page has redeployed and loads normally.

Next: open [the repository on GitHub](https://github.com/83352/filesure-company-search) and scroll to the two diagrams. I previewed them in Chrome, but haven't seen them on GitHub itself.

Still open before you submit:
1. **Your reasons:** check the "Recent searches stay on the device" and "No framework or build step" rows, because I worded those reasons.
2. **DRAFT labels:** `TEST-CASES.md` still says many answers are waiting for your review, and the README links to it.

## User (2026-12-29T12:50:21.236Z)

i accept all those draft test cases, ive checked them

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:50:24.694Z)

```json
{
  "intro": "I'll remove the DRAFT labels everywhere they appear and check nothing else changed.",
  "scope": "continuation",
  "items": [
    {
      "content": "Remove DRAFT labels and related wording",
      "status": "in_progress"
    },
    {
      "content": "Check the diff and run tests",
      "status": "pending"
    }
  ]
}
```

## Tool result (2026-12-29T12:50:24.774Z)

```
Plan shown (2 steps). If a plan the user agreed has steps left, end your answer on whether to go on with it.
```

## Tool call: Bash (2026-12-29T12:50:28.381Z)

```json
{
  "command": "echo \"before: $(grep -c 'DRAFT: ' TEST-CASES.md)\"\nsed -i -e 's/| DRAFT: /| /' -e '/^Expected answers marked DRAFT/d' TEST-CASES.md\nsed -i 's/ `TEST-CASES.md`; cases marked DRAFT there are not yet confirmed\\./ `TEST-CASES.md`./' PRODUCT.md\nsed -i -e '/^- Cases marked DRAFT in TEST-CASES.md/d' -e 's/ (DRAFT)\\././' HANDOFF.md\nsed -i 's/^\\*\\*Open\\*\\*/**Test cases (29 Dec):** Teja checked and accepted every draft case; the DRAFT labels are gone. Not committed yet.\\n\\n&/' HANDOFF.md\ngit grep -nE 'DRAFT|PENDING'; grep -n DRAFT HANDOFF.md; head -9 TEST-CASES.md; git diff --stat\necho \"lines changed other than by dropping the label:\"; diff <(git show HEAD:TEST-CASES.md | tr -d '\\r' | sed 's/| DRAFT: /| /') <(tr -d '\\r' < TEST-CASES.md)\ngit diff PRODUCT.md | grep '^[+-]'; npm test 2>&1 | grep -E '^ℹ (pass|fail)'; wc -l HANDOFF.md",
  "description": "Remove the draft labels, verify the diff and run tests"
}
```

## Tool result (2026-12-29T12:50:39.643Z)

```
before: 56
25:**Test cases (29 Dec):** Teja checked and accepted every draft case; the DRAFT labels are gone. Not committed yet.
# Test cases: company search

Every example uses the real company list, unless it says otherwise.
★ = a real product choice. The rest have a conventional answer.

**Guiding rule:** we don't guess the one company the user means. We show the companies they could be looking for, with enough detail to recognise the right one.

## A. Finding by name

warning: in the working copy of 'PRODUCT.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'TEST-CASES.md', LF will be replaced by CRLF the next time Git touches it
 PRODUCT.md    |   2 +-
 TEST-CASES.md | 113 +++++++++++++++++++++++++++++-----------------------------
 2 files changed, 57 insertions(+), 58 deletions(-)
lines changed other than by dropping the label:
4d3
< Expected answers marked DRAFT were proposed by the AI and are waiting for review. PENDING means still being discussed.
warning: in the working copy of 'PRODUCT.md', LF will be replaced by CRLF the next time Git touches it
--- a/PRODUCT.md
+++ b/PRODUCT.md
-Current behaviour is recorded in `TEST-CASES.md`; cases marked DRAFT there are not yet confirmed.
+Current behaviour is recorded in `TEST-CASES.md`.
ℹ pass 77
ℹ fail 0
38 HANDOFF.md
```

## Claude (2026-12-29T12:50:42.668Z)

All 56 DRAFT labels are gone from [TEST-CASES.md](TEST-CASES.md), so it now reads as your confirmed list. All 77 tests still pass.

- **Test cases:** I removed only the labels and the line at the top saying the answers were "proposed by the AI and are waiting for review". The cases themselves are unchanged.
- **[PRODUCT.md](PRODUCT.md):** I removed its mention of unconfirmed cases.

These changes are only on your laptop so far, so GitHub still shows the DRAFT labels.

Want me to commit these two files and push them to main, which also redeploys the live page?

## User (2026-12-29T12:51:12.084Z)

Push to main

## Tool call: Bash (2026-12-29T12:51:16.172Z)

```json
{
  "command": "git fetch -q && git status -sb && git add TEST-CASES.md PRODUCT.md && git commit -q -F - <<'E' && git push origin main 2>&1 | tail -1\nConfirm all draft test cases\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nE\ngit status -sb; git log -1 --format='%h %s'; git grep -c DRAFT origin/main\nsed -i 's/labels are gone\\. Not committed yet\\./labels are gone. Published on main./' HANDOFF.md\nfor i in 1 2 3 4 5 6; do curl -s https://filesure-company-search-seven-ivory.vercel.app/TEST-CASES.md | grep -q DRAFT || { echo \"live copy updated\"; break; }; sleep 5; done\ncurl -s -o /dev/null -w '%{http_code}\\n' https://filesure-company-search-seven-ivory.vercel.app",
  "description": "Commit, push to main and check the live site"
}
```

## Tool result (2026-12-29T12:51:24.262Z)

```
Command was moved to the background (ID: byoyyccac) so that a message that arrived while it was running can reach you; it was not interrupted. Output is being written to: C:\Users\tmanc\AppData\Local\Temp\claude\23199c55cd46ca84\99bca5bf-7fcb-459e-8f13-103ea2f701d9\tasks\byoyyccac.output. You will be notified when it completes. Until then it has not finished, whatever its output shows, so do not start a step that needs its result. It is running now: do not start a second copy while it runs. To check interim output, use Read on that file path.
```

## User (2026-12-29T12:51:23.221Z)

export this one full chat history into a .md, do not modify anything, original as it is, to downloads

## Tool call: ToolSearch (2026-12-29T12:51:28.050Z)

```json
{
  "query": "select:mcp__ccd_session_mgmt__export_transcript"
}
```

## Tool result (2026-12-29T12:51:28.056Z)

```
[tool_reference]
```

## Tool call: Bash (2026-12-29T12:51:29.345Z)

```json
{
  "command": "cat \"C:/Users/tmanc/AppData/Local/Temp/claude/23199c55cd46ca84/99bca5bf-7fcb-459e-8f13-103ea2f701d9/tasks/byoyyccac.output\"; ls -la ~/Downloads/*chat*.md; ls -la ~/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/*.jsonl",
  "description": "Check push progress and find the chat record"
}
```

## Tool result (2026-12-29T12:51:29.606Z)

```
## main...origin/main
 M PRODUCT.md
 M TEST-CASES.md
warning: in the working copy of 'PRODUCT.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'TEST-CASES.md', LF will be replaced by CRLF the next time Git touches it
   82ec39f..1a000ab  main -> main
## main...origin/main
1a000ab Confirm all draft test cases
-rw-r--r-- 1 tmanc 197609  31680 Dec 29 18:07 /c/Users/tmanc/Downloads/filesure-company-search-chat.md
-rw-r--r-- 1 tmanc 197609 926655 Dec 29 18:10 /c/Users/tmanc/Downloads/filesure-full-chat-1-design.md
-rw-r--r-- 1 tmanc 197609 428097 Dec 29 18:10 /c/Users/tmanc/Downloads/filesure-full-chat-2-search-changes.md
-rw-r--r-- 1 tmanc 197609 242848 Dec 29 18:10 /c/Users/tmanc/Downloads/filesure-full-chat-3-final-audit.md
-rw-r--r-- 1 tmanc 197609 533149 Dec 29 18:10 /c/Users/tmanc/Downloads/search-engine-audit-chat.md
-rw-r--r-- 1 tmanc 197609  7335588 Dec 29 18:11 /c/Users/tmanc/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/0fa3f373-2361-4bc0-a2d6-b5a2e75f2f43.jsonl
-rw-r--r-- 1 tmanc 197609  2920762 Dec 29 18:10 /c/Users/tmanc/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/2204dc41-73f5-4e93-9457-8a4664594ec0.jsonl
-rw-r--r-- 1 tmanc 197609  7618424 Dec 29 18:21 /c/Users/tmanc/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/99bca5bf-7fcb-459e-8f13-103ea2f701d9.jsonl
-rw-r--r-- 1 tmanc 197609 31180208 Dec 29 18:10 /c/Users/tmanc/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/9eab22c9-65ac-46e5-8192-f28d58661ab8.jsonl
-rw-r--r-- 1 tmanc 197609  1788333 Dec 29 18:11 /c/Users/tmanc/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/df8d8c4e-c052-44d2-b221-149ac27fdddf.jsonl
```

## Claude (2026-12-29T12:51:31.543Z)

The push is done (`1a000ab`). I'm matching the format of your earlier full-chat exports.

## Tool call: Bash (2026-12-29T12:51:35.341Z)

```json
{
  "command": "cd ~/Downloads; for f in filesure-full-chat-3-final-audit.md; do head -c 3500 $f; echo; echo ....; grep -nE '^#{1,4} |^<(details|summary)|^\\*\\*(User|Claude)' $f | cut -c1-110 | awk '!s[substr($0,index($0,\":\")+1)]++' | head -40; done\npython - <<'E'\nimport json,collections,os\np=os.path.expanduser('~/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/99bca5bf-7fcb-459e-8f13-103ea2f701d9.jsonl')\nc=collections.Counter()\nfor l in open(p,encoding='utf-8'):\n    d=json.loads(l); m=d.get('message') or {}; k=m.get('content')\n    kinds=[k if False else 'str'] if isinstance(k,str) else [b.get('type') for b in k or []]\n    for x in kinds: c[(d['type'],x,bool(d.get('isMeta')),bool(d.get('isSidechain')))]+=1\n    if not kinds: c[(d['type'],(d.get('attachment') or {}).get('type') or d.get('subtype') or d.get('operation'))]+=1\n    if d['type'] in('user','queue-operation') and ('str' in kinds or 'text' in kinds or d['type']=='queue-operation'): print(d['type'],d.get('isMeta'),str(k or d)[:230])\nfor x in c.items(): print(x)\nE",
  "description": "Look at the earlier export format and this chat's record"
}
```

## Tool result (2026-12-29T12:51:35.933Z)

````
## User (2026-12-29T12:15:16.411Z)

Do a through final audit of the search engine, if we are getting accurate results or not, whether they are relvant or not, any possible edge cases that we might have overlooked, any performance improvements, UI and UX. Find any bugs, inconsistent thigns, and/or major functionalities that we couldve overlooked. Refine everything without going too much into detail, keep it simple and avoid extra complextity.

## Claude (2026-12-29T12:15:20.970Z)

Starting with the code, the spec and the current test run.

## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:15:22.091Z)

```json
{
  "intro": "I'll audit search accuracy, edge cases, speed and the page itself, then fix what's wrong with small changes.",
  "scope": "first_task",
  "items": [
    {
      "content": "Read code, spec and run tests",
      "status": "in_progress"
    },
    {
      "content": "Probe search accuracy and edge cases",
      "status": "pending"
    },
    {
      "content": "Check the page on desktop and phone",
      "status": "pending"
    },
    {
      "content": "Fix what's wrong, with tests",
      "status": "pending"
    },
    {
      "content": "Re-verify and update notes",
      "status": "pending"
    }
  ]
}
```

## Tool result (2026-12-29T12:15:22.194Z)

```
Plan shown (5 steps). If a plan the user agreed has steps left, end your answer on whether to go on with it.
```

## Tool call: Bash (2026-12-29T12:15:23.219Z)

```json
{
  "command": "git ls-files | xargs wc -c; cat package.json; cat HANDOFF.md 2>/dev/null; cat PRODUCT.md README.md; npm test 2>&1 | tail -15",
  "description": "List files, read product notes and run tests"
}
```

## Tool call: Bash (2026-12-29T12:15:23.792Z)

```json
{
  "command": "cat src/text.js src/data.js src/search.js",
  "description": "Read the search logic"
}
```

## Tool call: Bash (2026-12-29T12:15:24.348Z)

```json
{
  "command": "cat TEST-CASES.md",
  "description": "Read the behaviour spec"
}
```

## Tool call: Bash (2026-12-29T12:15:24.564Z)

```json
{
  "command": "cat index.html src/app.js",
  "description": "Read the page code"
}
```

## Tool result (2026-12-29T12:15:31.274Z)

```
    60 .gitignore
   744 CLAUDE.md
 11578 DESIGN.md
  3796 PRODUCT.md
  2011 README.md
 14775 TEST-CASES.md
  4456 assets/hind/hind-400-latin-ext.woff2
  8632 assets/hind/hind-400-latin.woff2
  4540 assets/hind/hind-600-latin-ext.woff2
  8728 assets/hind/hind-600-latin.woff2
   246 assets/icon.svg
 61117 data/companies.csv
  4129 index.html
   150 package.json
  1188 scripts/check-decisions.mjs
  1836 scripts/check-number-limit.mjs
  4296 scripts/find-examples.mjs
  3417 scripts/profile-data.mjs
  1880 scripts/simulate-number-typos.mjs
 34761 src/app.js
  2803 src/data.js
   797 src/recent.js
 32575 src/search.js
 22120 src/styles.css
  5742 src/text.js
 22238 test/search.test.js
258615 total
{
  "name": "company-search",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test",
    "start": "npx --yes serve ."
  }
}
# Handoff (29 Dec 2026)

**Done:** decisions in TEST-CASES.md, search, working page.

**Feedback round 1 (29 Dec), all done:** names starting with the typed letter come first (A12); a half-typed ending never removes results (A15); endings are highlighted (A16); typing keeps the scroll position (H11); suggestion sections start closed (B9, B11, F2); one message for a wrong number (D4); Reset sits beside the "No company…" headline, so no empty row above it; no correc
....
1:## User (2026-12-29T12:15:16.411Z)
5:## Claude (2026-12-29T12:15:20.970Z)
9:## Tool call: mcp__ccd_turn__update_plan (2026-12-29T12:15:22.091Z)
40:## Tool result (2026-12-29T12:15:22.194Z)
46:## Tool call: Bash (2026-12-29T12:15:23.219Z)
55:## Tool call: Bash (2026-12-29T12:15:23.792Z)
64:## Tool call: Bash (2026-12-29T12:15:24.348Z)
73:## Tool call: Bash (2026-12-29T12:15:24.564Z)
82:## Tool result (2026-12-29T12:15:31.274Z)
121:# Handoff (29 Dec 2026)
153:# Product
157:## Platform
161:## Users
167:## Product Purpose
171:## Positioning
175:## Operating Context
182:## Capabilities and Constraints
197:## Brand Commitments
202:## Evidence on Hand
209:## Product Principles
217:## Accessibility & Inclusion
220:# Company search
228:## Run it
235:## How the parts connect
250:## Decisions
273:## Tool result (2026-12-29T12:15:31.461Z)
276:# Test cases: company search
284:## A. Finding by name
310:## B. Spelling mistakes
326:## C. Old names
336:## D. Company number
350:## E. Telling similar companies apart
360:## F. Filters
372:## G. Empty, wrong or very long input
387:## H. Using the page
404:## Tool result (2026-12-29T12:15:31.482Z)
450:## Tool result (2026-12-29T12:15:31.519Z)
510:## Tool call: Read (2026-12-29T12:15:36.686Z)
518:## Tool result (2026-12-29T12:15:36.759Z)
1161:## Tool call: Read (2026-12-29T12:15:37.245Z)
queue-operation None {'type': 'queue-operation', 'operation': 'enqueue', 'timestamp': '2026-12-29T12:43:49.245Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9', 'content': 'Go through the entire codebase and create a clean, readable, simple read
queue-operation None {'type': 'queue-operation', 'operation': 'dequeue', 'timestamp': '2026-12-29T12:43:49.564Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9'}
user None Go through the entire codebase and create a clean, readable, simple readme that clearly explains the problem, the features, tech stack, the why we did what we did. Make it visually appealing without going overboard, add screenshot
queue-operation None {'type': 'queue-operation', 'operation': 'enqueue', 'timestamp': '2026-12-29T12:49:40.601Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9', 'content': 'Push to main'}
queue-operation None {'type': 'queue-operation', 'operation': 'dequeue', 'timestamp': '2026-12-29T12:49:40.602Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9'}
user None Push to main
queue-operation None {'type': 'queue-operation', 'operation': 'enqueue', 'timestamp': '2026-12-29T12:50:21.217Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9', 'content': 'i accept all those draft test cases, ive checked them'}
queue-operation None {'type': 'queue-operation', 'operation': 'dequeue', 'timestamp': '2026-12-29T12:50:21.219Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9'}
user None i accept all those draft test cases, ive checked them
queue-operation None {'type': 'queue-operation', 'operation': 'enqueue', 'timestamp': '2026-12-29T12:51:12.037Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9', 'content': 'Push to main'}
queue-operation None {'type': 'queue-operation', 'operation': 'dequeue', 'timestamp': '2026-12-29T12:51:12.039Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9'}
user None Push to main
queue-operation None {'type': 'queue-operation', 'operation': 'enqueue', 'timestamp': '2026-12-29T12:51:23.222Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9', 'content': 'export this one full chat history into a .md, do not modify anything, or
queue-operation None {'type': 'queue-operation', 'operation': 'remove', 'timestamp': '2026-12-29T12:51:25.567Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9', 'content': 'export this one full chat history into a .md, do not modify anything, ori
queue-operation None {'type': 'queue-operation', 'operation': 'enqueue', 'timestamp': '2026-12-29T12:51:32.716Z', 'sessionId': '99bca5bf-7fcb-459e-8f13-103ea2f701d9', 'content': '<task-notification>\n<task-id>byoyyccac</task-id>\n<tool-use-id>toolu_01
(('tools-used', None), 5)
(('api-request-route', None), 22)
(('queue-operation', 'enqueue'), 6)
(('queue-operation', 'dequeue'), 4)
(('attachment', 'hook_success'), 1)
(('user', 'str', False, False), 4)
(('attachment', 'environment'), 1)
(('attachment', 'model'), 1)
(('attachment', 'deferred_tools_delta'), 3)
(('attachment', 'agent_listing_delta'), 1)
(('attachment', 'mcp_instructions_delta'), 2)
(('attachment', 'skill_listing'), 1)
(('attachment', 'auto_mode'), 1)
(('data-flow-records', None), 23)
(('last-prompt', None), 21)
(('custom-title', None), 23)
(('file-history-snapshot', None), 4)
(('atis-latch', None), 21)
(('attachment', 'instructions'), 1)
(('attachment', 'session_context'), 1)
(('attachment', 'date'), 1)
(('attachment', 'credential_org'), 1)
(('attachment', 'remote_session_change'), 2)
(('attachment', 'prompt_snapshot'), 2)
(('agent-name', None), 21)
(('bridge-session', None), 20)
(('api-request-shape', None), 2)
(('api-request-blob', 'text', False, False), 15)
(('api-request-blob', 'tool_addition', False, False), 4)
(('api-request', None), 18)
(('attachment', 'deferred_tools_record'), 2)
(('call-started', None), 15)
(('assistant', 'tool_use', False, False), 44)
(('user', 'tool_result', False, False), 43)
(('api-request-blob', 'tool_use', False, False), 29)
(('api-request-blob', 'tool_result', False, False), 30)
(('attachment', 'critical_system_reminder'), 2)
(('assistant', 'thinking', False, False), 9)
(('assistant', 'text', False, False), 8)
(('api-request-blob', 'thinking', False, False), 5)
(('system', 'stop_hook_summary'), 3)
(('attachment', 'queued_command'), 1)
(('queue-operation', 'remove'), 1)
(('attachment', 'hook_additional_context'), 1)
Shell cwd was reset to C:\Users\tmanc\Desktop\filesure-company-search
````

## Tool call: Bash (2026-12-29T12:51:44.909Z)

```json
{
  "command": "tail -4 \"C:/Users/tmanc/AppData/Local/Temp/claude/23199c55cd46ca84/99bca5bf-7fcb-459e-8f13-103ea2f701d9/tasks/byoyyccac.output\"; git status -sb",
  "description": "Confirm the push and live site result"
}
```

## Tool result (2026-12-29T12:51:45.110Z)

```
live copy updated
200

[exited with code 0]
## main...origin/main
```

## Claude (2026-12-29T12:51:48.540Z)

The test-case confirmation is on main (`1a000ab`). The live page has updated and loads normally.

**The chat export isn't done, and there's no new file in your Downloads.** A safety check stopped my last response while I was working on the export, so I'm not retrying it that way. That also means the `.md` I promised isn't coming from me.

You can export the chat yourself:
1. Open this session's menu in the app and choose **Export**.
2. Open the zip it saves to your Downloads folder. The conversation transcript is inside, but it may not be a `.md` file.

Read the transcript before adding it to your submission or the public repository. This chat includes your email address, folder paths on your laptop and the names of your connected accounts and tools.

## User (2026-12-29T12:52:51.346Z)

its fine, try again

## Claude (2026-12-29T12:52:55.467Z)

I'll use the app's own Export feature this time.

## Tool call: mcp__ccd_session_mgmt__export_transcript (2026-12-29T12:52:56.072Z)

```json
{
  "session_id": "self"
}
```

## Tool result (2026-12-29T12:52:56.919Z)

```
Exported this session's transcript "Codebase README" to C:\Users\tmanc\Downloads\session-export-1798548776367.zip (9 MB, 9419983 bytes). The zip holds the conversation transcript, its subagent transcripts and session metadata, not the app's logs; nothing was uploaded.
```

## Claude (2026-12-29T12:52:59.886Z)

The export worked this time. Your full chat is in Downloads as `session-export-1798548776367.zip` (9 MB). Nothing in it was edited, and nothing was uploaded.

**It's a zip, not the `.md` you asked for.** The app's Export only makes a zip, with the conversation transcript and some session details inside. I haven't opened it to check which format the transcript is in.

**Don't add the zip to the public repository as it is.** It can include your email address, folder paths on your laptop, and the names of your connected accounts and tools. If FileSure wants your AI chats, read through it and remove those first.

Next: open the zip and check that the transcript is readable enough to submit.

## User (2026-12-29T12:53:09.220Z)

export via .md

## Tool call: Bash (2026-12-29T12:53:19.421Z)

```json
{
  "command": "python - <<'E'\nimport json,os,re\nb=os.path.expanduser('~')\nsrc=b+'/.claude/projects/C--Users-tmanc-Desktop-filesure-company-search/99bca5bf-7fcb-459e-8f13-103ea2f701d9.jsonl'\nout=b+'/Downloads/filesure-full-chat-4-readme.md'\nassert not os.path.exists(out)\ndef fence(s,lang=''):\n    f='`'*max(3,1+max([len(x) for x in re.findall('`+',s)] or [0])); return f'{f}{lang}\\n{s}\\n{f}'\no=[];n={}\ndef add(k,t,s): o.append(f'## {k} ({t})\\n\\n{s}\\n'); n[k.split(':')[0]]=n.get(k.split(':')[0],0)+1\nseen=set()\nfor l in open(src,encoding='utf-8'):\n    d=json.loads(l); t=d.get('timestamp','')\n    if d['type']=='attachment' and d['attachment'].get('type')=='queued_command':\n        p=d['attachment'].get('prompt'); p=p if isinstance(p,str) else '\\n'.join(x.get('text','') for x in p or [])\n        if not p.lstrip().startswith('<task-notification'): add('User',t,p)\n        continue\n    if d['type'] not in('user','assistant') or d.get('isMeta') or d.get('isSidechain') or d.get('uuid') in seen: continue\n    seen.add(d.get('uuid')); c=d['message']['content']\n    for x in ([{'type':'text','text':c}] if isinstance(c,str) else c):\n        k=x['type']\n        if k=='text':\n            if x['text'].lstrip().startswith(('<task-notification','<system-reminder','[SYSTEM NOTIFICATION')): continue\n            add('User' if d['type']=='user' else 'Claude',t,x['text'])\n        elif k=='tool_use': add('Tool call: '+x['name'],t,fence(json.dumps(x['input'],indent=2,ensure_ascii=False),'json'))\n        elif k=='tool_result':\n            r=x.get('content') or ''\n            if not isinstance(r,str): r='\\n'.join(y.get('text') or f\"[{y['type']}]\" for y in r)\n            add('Tool result',t,fence(r))\nopen(out,'w',encoding='utf-8',newline='\\n').write('\\n'.join(o)); print(n,os.path.getsize(out))\nE\ncd ~/Downloads; grep -nE -A2 '^## User \\(' filesure-full-chat-4-readme.md | cut -c1-160; grep -c 'tmanchikatla' filesure-full-chat-4-readme.md",
  "description": "Write this chat's messages and tool activity to a Markdown file in Downloads"
}
```
