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
