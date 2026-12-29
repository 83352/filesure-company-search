# Test cases: company search

Every example uses the real company list, unless it says otherwise.
Expected answers marked DRAFT were proposed by the AI and are waiting for review. PENDING means still being discussed.
★ = a real product choice. The rest have a conventional answer.

**Guiding rule:** we don't guess the one company the user means. We show the companies they could be looking for, with enough detail to recognise the right one.

## A. Finding by name

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| A1 | `Udayan Infra Limited` | Full exact name, only one such company | DRAFT: That company first |
| A2 ★ | `Manthan Logistics Private Limited` | Exact name of 5 companies | All 5 shown; the details let the user recognise theirs |
| A3 ★ | `Manthan Logistics` | 7 companies: Private Limited, Limited and India versions | DRAFT: All 7, Active first |
| A4 | `manthan LOGISTICS` | Mixed capitals | DRAFT: Same as A3 |
| A5 | `Manthan Logistics Pvt. Ltd.` | Short form and full stops; the list says Private Limited | DRAFT: Same as A2 |
| A6 ★ | `Manthan Logistics Limited` | Exact name of 1 company, but 6 others differ only in the ending | DRAFT: The exact match first, then the 6 others |
| A7 | `Girnar Infra India` | Registered as `Girnar Infra (India) Limited`; 2 other Girnar Infra companies have no India | DRAFT: Girnar Infra (India) Limited first, then the 2 others |
| A8 | `Manth` | Still typing, half a word | DRAFT: All names with a word starting "Manth" |
| A9 | `Logistics Manthan` | Words in the wrong order | DRAFT: Same as A3 |
| A10 ★ | `chemicals` | Business type only, 65 companies | DRAFT: All 65, then companies with Chemicals in an old name |
| A11 ★ | `Private Limited` | Matches 506 companies, so it tells us nothing | List the 506 Private Limited companies |
| A12 ★ | `M` | One letter | Names starting with M first, then names with another word starting with M. `H` gives Harbourly before Healthcare |
| A13 ★ | `Manthan Logistics Karnataka` | State typed in the search box | Karnataka is treated as the state: Manthan Logistics in Karnataka |
| A14 ★ | `Manthan Logistics 1997` | Year typed in the search box | DRAFT: 1997 is treated as the year: Manthan Logistics created in 1997 |
| A15 ★ | `Harbourly Agro P`, then `Pr` | P could be Private, Packaging or Parvatiya | The same 3 companies all the way through "Private Limited": an ending, even half typed, changes the order but never removes a company |
| A16 | `Kaveriya Trading Private Limited` | The ending decides only the order, so is it highlighted? | Every typed word that matches is highlighted, including Private Limited. A name where only the ending matches is not |

## B. Spelling mistakes

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| B1 | `Manthn Logistics` | Missing letter | DRAFT: Manthan Logistics results, with the B10 line |
| B2 | `Mantahn Logistics` | Two letters swapped | DRAFT: Same as B1 |
| B3 | `Manthhan Logistics` | Extra letter | DRAFT: Same as B1 |
| B4 | `Vasundhara Steels` | Common real-life spelling; the list says Vasundhra | DRAFT: Vasundhra Steels results, with the B10 line |
| B5 | `Zefirus Electricals` | Spelled by sound; the list says Zephyrus | DRAFT: Zephyrus Electricals results, with the B10 line |
| B6 | `Blue Peak Infra` | Space added; the list says Bluepeak | DRAFT: Bluepeak Infra results |
| B7 | `ManthanLogistics` | Space missing | DRAFT: Manthan Logistics results |
| B8 | `Manthn Logistcs` | A mistake in both words | DRAFT: Same as B1 |
| B9 ★ | `Maohan` | Equally close to Manthan and Aarohan | Both groups, Manthan first: on a tie, the name sharing the typed first letter wins. Both start closed, like B11 |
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
| D4 ★ | `U16488TG1997PTC100686` | Last digit wrong, so no such company | Say once that no company matches, then "Did you mean?" with the closest number, up to 4 mistakes away. If two tie, show both |
| D5 | `U16488TG1997PTC1OO685` | Letter O instead of zero | DRAFT: Same as D1; letter O is read as zero where a digit belongs |
| D6 ★ | `100685` | Last 6 digits only; these are unique in this list | DRAFT: The one company whose number ends in 100685 |
| D7 | `U16488TG` | Number half typed | DRAFT: All numbers starting this way |
| D8 ★ | `L16488TG1997PTC100685` | L means listed; the list only has U | DRAFT: Same as D4: one character off, so suggest the U number |

## E. Telling similar companies apart

| # | Situation | Why it is tricky | Expected |
|---|---|---|---|
| E1 ★ | 2 × `Manthan Logistics Private Limited`, both Telangana, both Active | Only year, capital, number and old name differ | DRAFT: Both shown; date, number and old name separate them |
| E2 ★ | 2 × `Everline Agro Private Limited`, both Gujarat, both 1987 | Even the year is the same; status and full date differ | DRAFT: Both shown; status, month and number separate them |
| E3 ★ | An active and a struck-off company share a name | Which comes first? | Best name match always comes first. Between equal matches: Active, Under Liquidation, Amalgamated, Strike Off |
| E4 ★ | Which details show on every result? | Too few is risky, too many is cluttered | Name, company number, old name if any, state (full name on laptop, 2 letters on phone), mm/yyyy, status |
| E5 ★ | What happens when a result is clicked? | The brief doesn't ask for a details page | Popup with all details, capital, copy button and same-name companies. Full screen on phone; Back closes it |

## F. Filters

| # | Situation | Why it is tricky | Expected |
|---|---|---|---|
| F1 ★ | Filters set, search box empty | Is browsing without a search allowed? | Yes, the full table can be browsed and filtered without a search |
| F2 ★ | `Kaveriya Trading` + Delhi | The name exists, but not in Delhi | Say nothing matched, then "Did you mean?": 1) Kaveriya Trading in other states 2) Kaveriya in Delhi 3) Trading in Delhi. All start closed, like B11 |
| F3 ★ | Choosing more than one state or status | One choice only, or several? | One state and one status at a time. Two states typed in the search box: ask the user to keep one |
| F4 | New search while filters are on | People forget filters and think the company is missing | DRAFT: Active filters stay visible, with a clear button |
| F5 ★ | Number D1 + state Kerala | An exact number is hidden by a filter | Filters reset and the page says so; that company is shown |
| F6 | Clearing filters | One at a time, all at once, or both? | DRAFT: Each filter can be cleared alone, plus "Clear all" |
| F7 ★ | Counts beside each filter, e.g. `Delhi (4)` | Useful, but adds clutter | Show counts beside each state and status, updated for the current search |

## G. Empty, wrong or very long input

| # | Someone types | Why it is tricky | Expected |
|---|---|---|---|
| G1 ★ | Nothing | First thing every visitor sees | Full table of companies with the search bar on top: alphabetical, then status (E3 order), then newest first |
| G2 | Spaces only | Looks empty but isn't | DRAFT: Same as G1 |
| G3 ★ | `Tata Motors` | Real company, but not in our made-up list | DRAFT: Say nothing matched, with tips: check spelling, try an old name or the company number |
| G4 ★ | `asdfghjkl` | Nonsense; must not show random companies | DRAFT: Same as G3; no random companies |
| G5 | `???` or an emoji | No letters or numbers | DRAFT: Ask for letters or numbers |
| G6 ★ | `मंथन लॉजिस्टिक्स` | Hindi script; the list is in English | DRAFT: Ask the user to type the name in English letters |
| G7 ★ | A 5,000-character pasted paragraph | Must not freeze or break the layout | DRAFT: Input stops at 200 characters and the page says so |
| G8 | `<script>alert(1)</script>` | Must appear as plain text and never run | DRAFT: Shown as plain text, never run; then same as G3 |
| G9 ★ | `Manthan Logistics` + a wrong extra word: `Manthan Logistics Mumbai` | Part matches, part doesn't | DRAFT: Manthan Logistics results, with a note that "Mumbai" matched nothing |

## H. Using the page

| # | Situation | Why it is tricky | Expected |
|---|---|---|---|
| H1 ★ | Results while typing, or after pressing Enter | Speed against flicker | Table updates while typing |
| H2 | Small phone, 360 px wide | Long names, 21-character numbers, filters | DRAFT: Cards instead of a table, no sideways scrolling |
| H3 | Keyboard only | Must reach everything, with visible focus | DRAFT: Everything reachable by keyboard; Esc closes the popup |
| H4 | Screen reader | Must announce the number of results | DRAFT: Result count is announced after typing pauses |
| H5 ★ | Refresh, Back button, or sharing a link | Are the search and filters kept? | Search and filters stay in the page link, with a "Reset" button. Last 5 searches shown on clicking the search box, saved on that device only, with "Clear" |
| H6 ★ | 65 results | Show all, pages, or "show more"? | Show all, the user scrolls |
| H7 | Company list fails to load | Must not look like "no company found" | DRAFT: Say the list could not load, with a "Try again" button |
| H8 | Slow connection | What shows while the list loads? | DRAFT: Placeholder rows; the search box works straight away |
| H9 | Status shown by colour alone | Colour-blind users can't tell | DRAFT: Status always written in words as well as colour |
| H10 ★ | Copying a company number | CAs and lawyers paste it into forms | DRAFT: Copy button beside the number, with a "Copied" message |
| H11 ★ | Typing while scrolled down the list | Should the page jump to the first result? | No, the page stays where the user scrolled to. If the new list is shorter than that, it stops at the end of the list |
