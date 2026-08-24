# AskKh × IFoundIt — React Sample

A clickable front-end sample of a merged **ISTAD community platform**: a
knowledge forum (**AskKh**) and a Lost & Found board (**IFoundIt**) sharing
one identity, one notification system, and one profile — built with
**React + Vite**, **React Router**, and **Recharts** for the analytics charts.
No backend is required to run it — `src/services/*` fall back to in-memory
sample data automatically, but the app is Firebase-ready: drop in your config
and it starts reading/writing real Firestore data with no component changes
(see "Connecting real data" below).

## Why merged, not two separate apps

The two products share almost everything except the content model:

| Shared (one system)              | Distinct (two content models)         |
|-----------------------------------|----------------------------------------|
| Auth / user identity               | Forum: question, tags, votes, answers, accepted-answer |
| Notification center (bell icon)    | Lost & Found: category, location, match score, claim/verification |
| Profile + contribution badges      | Moderation rules differ slightly (flagged answer vs. suspicious item) |
| Global search bar                  | |
| Moderation queue (staff)           | |

So the app is **one shell, two sections** — `AskKh` (Forum) and `IFoundIt`
(Lost & Found) each get their own sidebar group and routes, but a person's
badges, notifications, and profile page span both.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's included

- **Bilingual UI** — Khmer (default) / English toggle in the sidebar, using a
  simple `tr(en, km)` helper from `AppContext` rather than a full i18n library.
  Swap in `react-i18next` later if you need pluralization, ICU messages, etc.
- **Role-based navigation** — a role switcher in the top bar (Public / ISTAD
  Member / Moderator / Administrator) shows/hides sidebar sections and routes,
  standing in for real auth + permissions.
- **Pages / routes** (`src/App.jsx`):
  - `/` — Dashboard combining both sides: quick actions ("Ask a Question" +
    "Report Lost/Found"), the smart-match hero, stat cards, recent questions,
    recent items, a location activity map, and recent notifications
  - `/forum` — **unified feed**: knowledge questions and Lost & Found posts
    together, filterable by tag (including a "Lost & Found" tag) (AskKh)
  - `/forum/ask` — ask a question form
  - `/forum/question/:id` — question detail: upvote, answers, accept an answer
  - `/report` — multi-step report wizard (type → details → location →
    privacy → review)
  - `/browse` — search + filter grid with skeleton loading and an empty state
  - `/item/:id` — item detail page with gallery, timeline, matches, and a
    claim/verification modal
  - `/matches` — Smart Matches list with a comparison modal
  - `/notifications` — filterable notification center
  - `/moderation` — moderator queue with approve/reject actions
  - `/moderation/handover` — staff handover tracker: approved → held →
    scheduled → returned, with a schedule-handover modal
  - `/admin` — analytics dashboard (Recharts: line, bar, donut, horizontal bar)
    plus a location hotspot map
  - `/admin/users`, `/admin/categories`, `/admin/locations`, `/admin/settings`
    — placeholder pages (`ComingSoon.jsx`) — wire these to your data model
  - `/profile` — profile card, contribution badges, and tabbed activity lists
  - `/login`, `/register` — standalone auth pages (outside the app shell).
    Registration auto-detects an `@istad.edu.kh` email and shows a
    "Verified ISTAD Member" badge vs. "Unverified Public User" otherwise —
    wired to `src/services/authService.js` (Firebase email/password when
    configured, a demo fallback otherwise)

## Project structure

```
src/
  main.jsx            Vite/React entry point
  App.jsx             Route definitions
  index.css           Design tokens + component styles (plain CSS, no framework)
  context/
    AppContext.jsx    Language, role, toasts, notifications state
  data/
    mockData.js        Sample items, questions/answers, notifications, chart data
  firebase/
    config.js           Firebase init — safe no-op fallback when unconfigured
  services/
    forumService.js     Questions/answers: Firestore when configured, in-memory otherwise
    itemsService.js      Lost & Found items: same pattern
  components/
    icons/Icon.jsx      Small inline-SVG icon registry
    layout/             Sidebar, Topbar, BottomNav, AppShell
    common/              Modal, SlideOver, ItemCard, EmptyState, FakeMap, Toasts
    forum/               ForumHome (unified feed), AskQuestion, QuestionDetail, FeedItem, QuestionItem
    dashboard/, report/, browse/, detail/, matches/,
    notifications/, moderation/, admin/, profile/
```

## Connecting real data (Firebase)

The app runs with zero setup — `src/services/forumService.js` and
`src/services/itemsService.js` fall back to an in-memory copy of
`mockData.js` whenever no Firebase project is configured, so posting a
question or an item still "persists" for your session.

To wire up a real backend:

1. Create a Firebase project → add a Web app → copy its config.
2. `cp .env.example .env.local` and fill in the `VITE_FIREBASE_*` values.
3. In Firestore, create `questions` (with an `answers` subcollection) and
   `items` collections — no schema setup needed beyond that; the service
   functions read/write the same shape the mock data uses.
4. Restart `npm run dev`. `isFirebaseConfigured` in `src/firebase/config.js`
   flips to `true` and every service call now hits Firestore instead of the
   in-memory fallback — no component code changes needed.

Auth is scaffolded (`src/firebase/config.js` exports `auth`) but not wired
into `AppContext` yet — the role switcher in the top bar remains a demo
convenience until you replace it with real `onAuthStateChanged` logic.

## Forum ↔ Lost & Found integration

Filtering isn't the only connection — the two now genuinely interact:

- **Every item has a discussion thread.** On `/item/:id`, a "Community
  Discussion" section (`itemsService.getItemComments` /
  `addItemComment`) lets anyone ask the finder/owner a quick question
  directly on the post — the same interaction pattern as a forum answer,
  scoped to one item.
- **"Ask the Community" links a full question to an item.** From an item
  page, this opens `/forum/ask?linkedItem=<id>` pre-filled and locked to the
  "Lost & Found" tag. The resulting question carries `linkedItemId`, so it
  shows up as a 💬 chip back on the item's discussion section instead of as
  a separate, disconnected forum post.
- **The Forum feed reflects this.** Linked questions are folded into their
  item's row (shown as a "discussion count") rather than listed twice —
  `/forum` still shows the unified feed, but a lost/found post and the
  questions people asked about it are visibly one thread, not two.

## AskKh's Stack Overflow-inspired Q&A model

AskKh deliberately borrows Stack Overflow's mechanics rather than a generic
comment section:

- **Up/down voting** on both questions and answers (not just a single
  upvote) — `forumService.upvoteQuestion` / `voteAnswer`.
- **Answers sorted by score, accepted pinned first** — same ranking logic
  as Stack Overflow, in `QuestionDetail.jsx`.
- **View counts** on every question (`views` field, shown as 👁 in both the
  list and detail view).
- **Reputation score** on the profile page — derived from upvotes on your
  own questions (`+5` each) plus a base amount, shown as a ⭐ badge next to
  the verified-member badge.

## Safety & lifecycle features

- **Daily posting limit** — `AppContext` tracks `dailyPostsUsed` /
  `maxDailyPosts` (5, shared across the session demo). The Report Wizard
  shows a progress bar and blocks submission once the limit is hit.
- **Automatic contact-info hiding** — `src/utils/contentSafety.js` detects
  phone-number-shaped text in a report's description as you type, warns the
  poster, and masks it (`●●● ●●● ●●●`) in the public-preview step and in
  what actually gets saved via `itemsService.addItem`.
- **Item lifecycle / expiration** — items carry an `expiresInDays` field.
  Cards and the detail page surface an amber "Expires in N days" warning at
  7 days or fewer, with a one-time **Extend Once** button (+30 days) on the
  detail page.
- **Handover Management** (`/moderation/handover`) — a staff-only tracker
  for claimed items moving through *Claim Approved → Held at Office →
  Handover Scheduled → Returned*, including a schedule-handover modal.


## Extending this sample

- **Real map** — `FakeMap.jsx` is a CSS placeholder. Swap it for Google Maps,
  Mapbox GL, or Leaflet once you have real coordinates.
- **Real data** — `mockData.js` is the seed/fallback. See "Connecting real
  data" above to point the app at real Firestore collections instead.
- **Auth** — the role switcher in the top bar is a demo convenience; replace
  it with real session/role data once auth is in place.
- **i18n** — the `tr(en, km)` helper is intentionally simple; move to
  `react-i18next` if you need more than two languages or pluralization rules.
