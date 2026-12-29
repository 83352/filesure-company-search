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
