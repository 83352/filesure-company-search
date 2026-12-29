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
- One blue area for search, filters and count.
- A white list separated by hairlines, not cards.
- A yellow marker on the characters that match or differ.
- Status written as a coloured word.
- One typeface, two weights.
- Flat, with shadows only on things that float.

## Colors

A deep blue shell, white and pale blue surfaces, blue-grey text and one marker yellow.

### Primary
- **Coach blue** (`blue`): the control area, the top of the details when they cover the list, primary buttons, caret and native control accent.
- **Deep blue** (`blue-deep`): hover on blue buttons and filters.
- **On blue** (`on-blue`, `on-blue-soft`): text and labels on blue.

### Secondary
- **Marker yellow** (`marker`): the highlight behind matching or differing characters, and nothing else.
- **Signal yellow** (`yellow`): the FileSure wordmark, focus outlines on blue and the skip link. It never sits behind list text.

### Tertiary
- **Status inks**: `good` for Active, `warn` for Under Liquidation, `merged` for Amalgamated, `bad` for Strike Off. `good` also confirms a successful copy.

### Neutral
- **Ink** (`ink`): names, headings and facts.
- **Slate** (`text`): body and secondary text, quiet icons.
- **Link blue** (`link`): text buttons and focus outlines on light surfaces.
- **Hairline** (`line`) separates rows. **Control edge** (`line-strong`) outlines controls on light surfaces.
- **White** (`surface`) is the list. **Pale blue** (`pale`) is hover, notes, column heads and the details. **Chosen blue** (`chosen`) is the open row and stronger hover.

### Named Rules

**The Marker Rule.** Marker yellow means "these characters matched" or "these characters differ". Never use it for decoration, selection or warnings. Where every word matches, mark nothing.

**The Said-In-Words Rule.** Colour never carries a status alone. The word is always there.

## Typography

**Font:** Hind, served with the page, falling back to the system sans. Weights 400 and 600 only. A small extra subset covers the rupee sign and accented letters.

**Character:** tall, open and plain, readable at small sizes on a phone.

### Hierarchy
- **Display** (600): the page name in the wide layout. It steps down to 1.625rem on phone and tablet and 1.375rem on laptop.
- **Headline** (600): message headings and the company name in the details (1.75rem in the wide beside view). List group headings are a step smaller (1.25rem).
- **Title** (600): company names in rows, and the search text at 400.
- **Body** (400): everything else. Message text is held to 68ch.
- **Label** (400): field labels, help lines and small print.
- **Number**: company numbers, slightly tracked, and larger in the details.

Headings balance their lines, and long names wrap anywhere rather than overflow.

## Layout

Four layouts, smallest first. The side gutter grows from `gutter` to `gutter-tablet` to `gutter-wide`.

| Layout | From | Controls | Details | What stays in view |
| --- | --- | --- | --- | --- |
| Phone | 0 | Blue top; search full width, the two filters side by side | Full screen | Search box and count |
| Tablet | 48rem | One blue bar: title row, then search and filters in a line | Panel sliding in from the right | Blue bar without its title row |
| Laptop | 64rem | Blue bar with the title beside the search | Column beside the list | Whole bar |
| Wide | 84rem | Blue panel down the left | Third column, sized with the screen | The panel, full height |

In the wide layout the blue also runs along the top as a narrow band, and the list has a rounded top-left corner, so the blue frames the page. The panel never changes width, so opening details does not move the list sideways. Wherever rows shift when details open or close, the chosen row is kept where it was on screen. On a short screen below laptop width, such as a phone on its side, nothing stays at the top.

**The list follows its own room, not the screen.** Below 40rem of list width, each row is a stacked card: name, old name, number, then state, date and status on one line. From 40rem it is a table with Company, State, Registered and Status columns and a sticky pale column head. From 64rem the three narrow columns become percentages so they spread out.

**The One Blue Place Rule.** Anything that changes what the list shows lives in the blue area. Messages about what was shown sit with the list.

## Elevation & Depth

Flat. Depth comes from colour fields (blue, white, pale) and hairlines. Shadows are soft, blue-tinted and reserved for things floating over the page.

### Shadow Vocabulary
- **Recent searches** (`0 12px 32px rgb(12 42 80 / 32%)`): the dropdown under the search box.
- **Way up** (`0 6px 18px rgb(12 42 80 / 30%)`): the floating "Best matches above" button.
- **Side panel** (`-16px 0 48px rgb(12 42 80 / 30%)`): tablet details, over a dimmed page. Beside the list, a hairline replaces it.

## Shapes

Gently rounded controls (`md`), slightly tighter rows inside menus and copy buttons (`sm`), and `xs` on loading bars. The only pill is the floating way-up button. Rows, panels and columns are square and meet edge to edge. Icons are inline line drawings with round ends, in the current text colour.

## Components

### Buttons
- **Primary:** solid blue, white semibold text, darker on hover. A copy button turns green and says "Copied" when it worked.
- **Quiet:** white with a blue edge and text; chosen blue on hover.
- **Text button:** underlined link blue, semibold, thicker underline on hover.
- **Icon and copy buttons:** no box; a pale or chosen background on hover.
- Standalone buttons are at least 2.75rem tall; text buttons inside notes may be shorter.

### Inputs
- **Search box:** white on blue, grows with long text, with a clear button once typed in. Focus draws a yellow outline around the whole box.
- **Filters:** outlined on blue. A filter in use turns white with semibold ink. Option lists show counts.
- Labels show on phone and wide, and are kept for screen readers only in the blue bar.

### Navigation
- A skip link appears on focus. Up and Down move through results and recent searches, also from a company opened beside the list, and `/` jumps to the search box.

### List
- **Group heading:** semibold with a count. Groups that can close have a chevron and a full-width button.
- **Row:** the whole row opens the company. Hover is pale with the name underlined, pressed and open are chosen blue.
- **Marker:** trimmed to the letters, ink text.
- **Difference line:** a semibold ink sentence under a near-miss number.

### Company details
- A head with the name, old name and close button, then facts as label and value pairs divided by hairlines. The company number has a line of its own with its copy button.
- "Copy name and number" spans the width. Companies with the same name follow as outlined cards that show what tells them apart.
- Over the list (phone, tablet) the head is blue. Beside the list it is pale, so only one blue area competes for attention.

### Messages and loading
- Nothing found: a heading, short tips and buttons, or suggested companies. Loading: pulsing pale bars shaped like rows. A failed load says so and offers to try again.

### Focus and motion
- Focus is a 3px outline: link blue on light, yellow on blue.
- Colour changes take 150ms. Details arrive in 260ms, rising on phone and sliding from the right on larger screens. Reduced motion turns all of it off.

## Do's and Don'ts

### Do:
- **Do** keep search, filters and count together in the blue area.
- **Do** use marker yellow only for what matches or differs.
- **Do** write every status as a word in its ink.
- **Do** let the list choose cards or columns from its own width.
- **Do** switch to yellow focus outlines on blue.
- **Do** keep control edges at 3:1 contrast or better.

### Don't:
- **Don't** open details over the list on a laptop or wider screen.
- **Don't** add a second accent colour or a third type weight.
- **Don't** box each row in its own card or add shadows to the list.
- **Don't** move the list sideways when details open in the wide layout.
- **Don't** show yellow marks on an exact-name group.
