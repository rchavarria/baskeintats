---
name: publish-announcement
description: Publishes an already created announcement data file (event type "announcement") by registering it in src/data/events.ts, adding it to the AnnouncementCard and AnnouncementDetailPage tests, and creating three commits (new announcement, make visible, tests). Use when the user has added a new announcement file in src/data/games/ and wants it wired up, tested and committed.
---

# Publish Announcement

Wire up a new **announcement** that the user has already created in `src/data/games/`, test it and commit it.

## When to Use

Use this skill only for events of type **`"announcement"`** (objects validated with `AnnouncementSchema`, with
`type: "announcement"`). Do **not** use it for games, scheduled games, friendly games, stats or scouting events.

The user usually says something like "I added a new announcement in `YYYY-MM-DD-slug.ts`".

## Files Involved

| Purpose                     | Path                                                |
|-----------------------------|-----------------------------------------------------|
| Announcement data (input)   | `src/data/games/YYYY-MM-DD-slug.ts`                 |
| All events list             | `src/data/events.ts`                                |
| Announcement card tests     | `src/components/events/AnnouncementCard.test.tsx`   |
| Announcement detail tests   | `src/pages/AnnouncementDetailPage.test.tsx`         |

## Steps

### 1. Inspect the announcement file

- Read `src/data/games/YYYY-MM-DD-slug.ts`
- Confirm it exports a constant with `type: "announcement"` (e.g. `announcement_2026_12_16_fbm`)
- Note the exported constant name, its `season`, `date` and `announcementType`
- Check `git status`: if there are other unrelated pending changes, **do not** include them in any commit

### 2. Register the announcement in `src/data/events.ts`

- Add the import next to the other imports from `./games/`, keeping chronological order (by file date):

  ```ts
  import { announcement_2026_12_16_fbm } from "./games/2026-12-16-convocatoria-fbm.ts";
  ```

- Add the constant to the `events` array inside `getEvents()`. The array is sorted **newest first**, so
  insert it in the position that matches its date (usually the first element)

### 3. Add the announcement to the tests

In **both** test files:

- `src/components/events/AnnouncementCard.test.tsx` (imports use `../../data/games/...`)
- `src/pages/AnnouncementDetailPage.test.tsx` (imports use `../data/games/...`)

do the following:

- Add the import next to the other announcement imports, keeping chronological order
- Add the constant to the `it.each([...])` block of its **season** (e.g. the one titled
  `"renders 2026-27 season announcements..."`). These lists are sorted **newest first**, so insert it at the
  position that matches its date (usually the first element). If no block exists for that season, create a
  new one following the same structure as the existing season blocks

### 4. Validate

Run from the repository root:

```bash
npm test
npm run lint
```

Both must pass before committing. If lint fails because of formatting, run `npm run format` and re-check.

### 5. Create three commits

Stage only the listed files in each commit. Commit messages use a gitmoji prefix and English text:

1. **New announcement** – only the announcement data file

   ```
   ✨ New announcement: <announcementType or short kind>

   <One-line English description of the announcement>
   ```

   Example: `✨ New announcement: call-up` with body
   `Last call-up from FBM to prepare 5x5 National Championship`.

2. **Make it visible** – only `src/data/events.ts`

   ```
   🚀 Make announcement visible
   ```

3. **Tests** – only `src/components/events/AnnouncementCard.test.tsx` and
   `src/pages/AnnouncementDetailPage.test.tsx`

   ```
   🧪 Test announcement: card and detail page
   ```

Finally, run `git log --stat -3` and `git status --short` to confirm the three commits contain exactly the
expected files and that unrelated changes remain uncommitted.

## Reference Commits

- `c4e8fe7` ✨ New announcement: tournament
- `54d0330` 🚀 Make announcement visible
- `3f3594c` 🧪 Test announcement: card and detail page
