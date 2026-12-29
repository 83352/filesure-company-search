# Company search

Find the right Indian company in a list of 600, even when the name is misspelt, out of date or half typed.

**[Open the live page](https://filesure-company-search-seven-ivory.vercel.app)**

![Searching for Manthan Logistics Private Limited shows five companies with exactly that name, with one company's details open beside the list](docs/overview.png)

The companies are made up. This is not the real company register.

## The problem

Chartered accountants, lawyers and business owners often need to find one particular company. Two things get in the way:

- **What they type may not match.** It could be a misspelling, an old name, half a name, or a number copied from a PDF.
- **A name is not enough.** In this list, 308 of the 600 companies share their exact name with at least one other.

So the page follows one rule: **don't guess the one company someone means. Show the companies they could be looking for, with enough detail to recognise the right one.**

## What it does

<table>
<tr>
<td width="50%" valign="top"><strong>Corrects spelling, and says so</strong><br><code>Manthn Logistics</code> finds Manthan Logistics.<br><br><img src="docs/misspelt.png" alt="Results for Manthn Logistics, with the line: Showing search results for Manthan Logistics"></td>
<td width="50%" valign="top"><strong>Finds the closest company number</strong><br>The characters that differ are marked in both numbers.<br><br><img src="docs/wrong-number.png" alt="A company number with a wrong last digit, and the closest real number below it"></td>
</tr>
<tr>
<td valign="top"><strong>Searches old names</strong><br><code>Everline Foods</code> is now Quillon Agro India.<br><br><img src="docs/old-name.png" alt="Quillon Agro India Private Limited, marked as formerly Everline Foods"></td>
<td valign="top"><strong>Offers the nearest matches</strong><br>If nothing fits, it says so before suggesting anything.<br><br><img src="docs/not-in-state.png" alt="No company called Kaveriya Trading in Delhi, followed by Kaveriya Trading in other states"></td>
</tr>
</table>

It also understands details typed with the name:

| Type this | To get |
|---|---|
| `companies in TN` | Companies in Tamil Nadu |
| `Manthan not active` | Manthan companies with any other status |
| `Manthan Logistics 10/1997` | The one registered in October 1997 |
| `100685` | The company whose number ends in those digits |

Results update while typing, and can be filtered by state and status. Opening a company shows its full details, any others with the same name, and buttons to copy its number.

On a phone, rows become cards and details fill the screen:

<p align="center">
<img src="docs/phone-list.png" width="270" alt="Search results as cards on a phone">
&nbsp;&nbsp;&nbsp;
<img src="docs/phone-details.png" width="270" alt="Company details filling a phone screen">
</p>

## How a search works

```mermaid
flowchart TD
    A[Typed text] --> B{Company number?}
    B -- Yes --> C[Compare it with<br>every company number]
    B -- No --> D[Work out each word<br>and correct the spelling]
    C --> E{Any match?}
    D --> E
    E -- Yes --> F[Show the companies,<br>best match first]
    E -- Only close --> G[Say nothing matched,<br>then suggest the closest]
    E -- No --> H[Say nothing matched,<br>with search tips]
```

Current names come before old ones. Between equally good matches, active companies come first.

## Why it works this way

| Decision | Reason |
|---|---|
| Search runs in the browser | 600 rows is a small file, so results can appear on every keystroke without a server. The full register would need a search server. |
| An ending typed after a name, such as "Private Limited", changes the order but never removes a company | 506 of the 600 companies are Private Limited, so the ending says little about which one is meant. |
| Company numbers can have up to 4 mistakes | In [a simulation](scripts/check-number-limit.mjs) of 8,000 mistyped numbers, the closest match was always the right company. A longer list would need a lower limit. |
| The page address holds the search | Refresh, Back and shared links all keep it. |
| Recent searches stay on the device | They are only a shortcut, so there is no need for an account or a server. The last 5 are kept, and can be cleared. |
| No framework or build step | It is one page with one list, so plain JavaScript is enough and there is less to maintain. |

## Tech stack

- **Page:** HTML, CSS and JavaScript modules, with no dependencies
- **Data:** one CSV file, loaded when the page opens
- **Tests:** Node's built-in test runner
- **Hosting:** Vercel, as static files

```mermaid
flowchart LR
    CSV[(companies.csv)] --> DATA["<b>data.js</b><br>reads the rows"]
    DATA --> SEARCH["<b>search.js</b><br>finds and ranks"]
    TEXT["<b>text.js</b><br>spelling and dates"] --> SEARCH
    SEARCH --> APP["<b>app.js</b><br>draws the page"]
    RECENT["<b>recent.js</b><br>last 5 searches"] --> APP
```

`search.js` knows nothing about the page, so the tests can run it directly on the real list.

## Run it

You need Python for the local server, and Node 20 or newer for the tests. There is nothing to install.

```sh
python -m http.server 4173    # then open http://127.0.0.1:4173
npm test
```

## Known limits

- `after 1997` and `before 2000` are not understood. Only the year itself is used.
- The list has states but no cities. A typed city is answered with its state.
- It has not been tested with a real screen reader.

## More detail

- [TEST-CASES.md](TEST-CASES.md): every situation considered and what should happen. Test names start with its case numbers.
- [PRODUCT.md](PRODUCT.md): who the page is for.
- [DESIGN.md](DESIGN.md): colours, type and layout.
- [scripts/](scripts): the data checks behind the decisions.
