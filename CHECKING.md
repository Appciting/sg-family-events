# The twice-weekly check

Instructions for the scheduled agent (and anyone doing it by hand). The aim is
a short, trustworthy list of things a Singapore family with children aged
about 2–12 could actually go to in the **next 6 weeks**, not every event.

## 1. Clean what is there

For every entry in `events.json`:

- Remove it if all its dates are past. Drop past dates from multi-date entries.
- Open its `url`. Remove it if the page is gone, says cancelled / postponed /
  sold out with no waitlist, or the dates or times no longer match. Correct
  small changes (time, price, booking note) instead of removing.

## 2. Find new events

Look on the organisers' own sites first. Good places:

- People's Association / onePA community club programmes for children
- Esplanade (children's and family programmes), National Gallery Keppel
  Centre for Art Education, ArtScience Museum, Science Centre, National
  Museum, Asian Civilisations Museum, Peranakan Museum family days
- Gardens by the Bay, NParks (Singapore Botanic Gardens, nature walks),
  Jurong Lake Gardens, Mandai
- Malls' school-holiday programmes, Sentosa, library programmes **not** run
  by NLB (NLB is already pulled into the app directly — don't add NLB events)
- **Not** festival-map events (Christmas, CNY…): those maps have their own
  routine and chip.

Add an event only if **all** are true:

- The organiser's own page lists it with dates, time and venue (an
  aggregator or a social post alone is not enough).
- It is aimed at or clearly suitable for children / families.
- At least one date is within the next 6 weeks.
- You can place it: real venue with lat/lon (look up the building).

Aim for quality: 15–40 live entries is plenty. Prefer free or low-cost,
spread across the island, and a mix of categories.

## 3. Write it

- Keep existing ids. New id: short slug of organiser + event, e.g.
  `gbtb-kids-nature-trail`. Never reuse an old id for a different event.
- `summary`: one or two plain sentences a parent would want; no hype.
- `price`: what a family pays ("Free", "$12 per child", "Free, registration
  needed"). Set `free: true` only if it costs nothing.
- `booking`: only if needed ("Register on onePA; limited spots").
- `image`: every event should have one. Use the organiser's own picture for
  this event: the page's `og:image` (share image) if it shows this event,
  otherwise the main event picture on the page. https only, and check the
  URL opens as an image. Never use a picture from an aggregator or a stock
  site. Big files are fine: the app's feed shrinks them for phones.
- Set `checked` to today's date (Singapore), even if nothing else changed.
- Run `node tools/validate.mjs` and fix every problem it prints.

## 4. Pull request

Branch `check/YYYY-MM-DD`, one commit, PR into `main` titled
`Check YYYY-MM-DD: +N new, −N removed, N changed`. The PR body lists:

- **Added** — title, date(s), venue, link
- **Removed** — title and why (past / cancelled / page gone / changed)
- **Changed** — title and what changed
- Anything you were unsure about, so the reviewer can check it

Even with no changes, open the PR (it carries the new `checked` date, which
keeps the list visible in the app). Never push to `main` directly.
