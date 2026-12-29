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
