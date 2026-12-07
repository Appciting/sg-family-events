# sg-family-events

Everyday children's events in Singapore (workshops, shows, outdoor
activities, community club programmes) for the **Playground Go** app, where
they appear under **Discover → Others**. Festival maps such as the SG Christmas
Map have their own chip and their own update routine; they are not kept here.

```
events.json (this repo, main branch)
   │  read on request, cached 10 min
   ▼
playgroundgo.vercel.app/api/events  ──►  app (refreshes every 15 min)
```

**Merging a pull request publishes it.** Nothing needs redeploying.

A scheduled check runs every Monday and Thursday. It follows
[CHECKING.md](CHECKING.md) and opens a pull request with what changed. Read
the summary, then merge it.

## The 7-day rule

`checked` (top of `events.json`) is the date the listings were last checked.
The app hides every event here once `checked` is more than 7 days old, so a
family is never sent to an event nobody has looked at for a week. Running the
check twice a week means one missed or late merge does not empty the list.

## Format

```json
{
  "checked": "2026-12-07",
  "events": [
    {
      "id": "esplanade-kids-puppets",
      "title": "Puppet Theatre for Little Ones",
      "organiser": "Esplanade",
      "url": "https://www.esplanade.com/…",
      "venue": "Esplanade Annexe Studio, 1 Esplanade Dr",
      "lat": 1.2897, "lon": 103.8555,
      "category": "show",
      "dates": ["2026-12-12", "2026-12-13"],
      "time": ["10:30", "11:15"],
      "age": "3–6 years",
      "price": "$15 per child",
      "free": false,
      "booking": "Book online; sells out",
      "summary": "One or two plain sentences for parents.",
      "image": "https://…",
      "indoor": 1,
      "mrt": "Esplanade",
      "stay": 60
    }
  ]
}
```

| Field | Required | Notes |
|---|---|---|
| `id` | yes | lowercase, digits, dashes. Never reuse or change it: the app uses it for saved events and plans |
| `title`, `organiser`, `venue` | yes | |
| `url` | yes | https, the organiser's own page for this event |
| `lat`, `lon` | yes | inside Singapore |
| `category` | yes | `workshop` `show` `outdoor` `exhibition` `community` `sports` `festival` `other` |
| `dates` | yes | every date it is on (up to 92) |
| `time` | yes | same daily window on every listed date, 24h. Events with different times on different days: one entry per time slot pattern, with different ids |
| `age`, `price`, `free`, `booking`, `summary`, `mrt` | no | |
| `image` | no | https only |
| `indoor` | no | 1 indoor, 2 partly sheltered, 0 outdoors/unknown |
| `stay` | no | typical visit in minutes, for the day planner |

Check before every commit:

```bash
node tools/validate.mjs
```
