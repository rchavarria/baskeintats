---
name: publish-event
description: Publishes an already created event data file of type "announcement", "game", "advanced-game", "friendly-game", "stats" or "scouting" by registering it in src/data/events.ts, adding it to the corresponding card/detail tests, and creating three commits (new event, make visible, tests). Use when the user has added an announcement, game, stat or scouting file in src/data/games/ and wants it wired up, tested and committed.
---

# Publish Event

Wire up a new event that the user has already created in `src/data/games/`, test it and commit it.

## When to Use

Use this skill only for events whose `type` is one of:

| `type`            | Kind         | Schema                                  |
|-------------------|--------------|-----------------------------------------|
| `"announcement"`  | Announcement | `AnnouncementSchema`                    |
| `"game"`          | Game         | `GameSchema` (in `GameSchema.ts`)       |
| `"advanced-game"` | Game         | `AdvancedGameSchema` (in `GameSchema.ts`) |
| `"friendly-game"` | Game         | `FriendlyGameSchema` (in `GameSchema.ts`) |
| `"stats"`         | Stat         | `StatsSchema` (in `StatsSchema.ts`)     |
| `"scouting"`      | Scouting     | `ScoutingSchema`                        |

Do **not** use it for scheduled games.

The user usually says something like "I added a new announcement/game/stat/scouting in `YYYY-MM-DD-slug.ts`".

## Files Involved

| Purpose                   | Kind         | Path                                              |
|---------------------------|--------------|---------------------------------------------------|
| Event data (input)        | All          | `src/data/games/YYYY-MM-DD-slug.ts`               |
| All events list           | All          | `src/data/events.ts`                              |
| Announcement card tests   | Announcement | `src/components/events/AnnouncementCard.test.tsx` |
| Announcement detail tests | Announcement | `src/pages/AnnouncementDetailPage.test.tsx`       |
| Game card tests           | Game         | `src/components/events/GameCard.test.tsx`         |
| Stats card tests          | Stat         | `src/components/events/StatsCard.test.tsx`        |
| Scouting card tests       | Scouting     | `src/components/events/ScoutingCard.test.tsx`     |
| Scouting detail tests     | Scouting     | `src/pages/ScoutingDetailPage.test.tsx`           |

## Steps

### 1. Inspect the event file

- Read `src/data/games/YYYY-MM-DD-slug.ts`
- Read its `type` to decide whether it is an **announcement**, a **game**, a **stat** or **scouting** (see table above). If
  the type is not supported, stop and tell the user
- Note the exported constant name (e.g. `announcement_2026_12_16_fbm`, `game_2026_12_03_zentro`,
  `stat_2026_03_23_liga_plata_f2_gd`), its `season` and `date`
- For announcements, note `announcementType`
- For games, note the `competition` (name, category, phase, round) and the opponent team
- For stats, note the `title` field
- For scouting, note the `title`, video, clips and any references
- Check `git status`: if there are other unrelated pending changes, **do not** include them in any commit

### 2. Register the event in `src/data/events.ts`

- Add the import at the end of the imports from `./games/`, keeping chronological order (by file date):

  ```ts
  import { game_2026_12_03_zentro } from "./games/2026-12-03-zentro.ts";
  ```

- Add the constant to the `events` array inside `getEvents()`. The array is sorted **newest first**, so
  insert it in the position that matches its date (usually the first element)

### 3. Add the event to the tests

#### Announcements

In **both** test files:

- `src/components/events/AnnouncementCard.test.tsx` (imports use `../../data/games/...`)
- `src/pages/AnnouncementDetailPage.test.tsx` (imports use `../data/games/...`)

do the following:

- Add the import next to the other announcement imports, keeping chronological order
- Add the constant to the `it.each([...])` block of its **season** (e.g. the one titled
  `"renders 2026-27 season announcements..."`). These lists are sorted **newest first**, so insert it at the
  position that matches its date (usually the first element)

#### Games

In `src/components/events/GameCard.test.tsx` (imports use `../../data/games/...`):

- Add the import next to the other game imports, keeping chronological order
- Add the constant, wrapped in an array (`[game_2026_12_03_zentro],`), to the `it.each([...])` block that
  matches its type and season:
  - `"game"` / `"advanced-game"`: inside `describe("GameCard", ...)`, the block titled
    `"renders S2026/27 game to the game card"` (or the one for its season). This list is sorted
    **newest first**, so insert it at the position that matches its date (usually the first element)
  - `"friendly-game"`: inside `describe("GameCard (friendly game)", ...)`, the block titled
    `"renders friendly games to the game card, 2026/27 season"` (or the one for its season). If the friendly
    game is against our own club (both teams are the same club), use the block
    `"renders friendly games against our own club, to the game card, ..."` instead. These lists are also
    sorted **newest first** (usually the first element)

#### Stats

In `src/components/events/StatsCard.test.tsx` (imports use `../../data/games/...`):

- Add the import next to the other stat imports, keeping chronological order
- Add the constant, wrapped in an array (`[stat_2026_12_14_cadete_f1_g2],`), to the `it.each([...])` block of
  its **season** (e.g. the one titled `"renders 2026-27 season stats metadata without linking to a detail
  page"`). Seasons run from September to August and are determined by the file date. These lists are sorted
  **newest first**, so insert it at the position that matches its date (usually the first element)

If no block exists for the event's season, create a new one following the same structure as the existing
season blocks.

#### Scouting

In **both** `src/components/events/ScoutingCard.test.tsx` and `src/pages/ScoutingDetailPage.test.tsx`:

- Add the import next to the other scouting imports, keeping chronological order
- Add the constant directly to the existing `it.each([...])` block for real scouting data, newest first
- Confirm the detail test covers the description, video and clips; when references are present, verify their links

### 4. Validate

Run from the repository root:

```bash
npm test
npm run lint
```

Both must pass before committing. If lint fails because of formatting, run `npm run format` and re-check.

### 5. Create three commits

Stage only the listed files in each commit. Commit messages use a gitmoji prefix and English text.

#### Emoji-safe commits in WSL

Run console commands in an interactive WSL shell. When sending commands from PowerShell, avoid piping literal
emojis through a non-UTF-8 encoding: generate the prefix inside WSL using `printf` with ASCII octal escapes.
For example, after staging only the intended file:

```powershell
@'
git commit -m "$(printf '\342\234\250 New scouting: Madrid vs Aragon')" -m 'Co-authored-by: Copilot App <223556219+Copilot@users.noreply.github.com>'
'@ | wsl.exe -d Ubuntu -- bash -i
```

Use `\342\234\250` for ✨, `\360\237\232\200` for 🚀 and `\360\237\247\252` for 🧪. Apply the same
method to each commit. If the remaining message contains non-ASCII text, ensure it is passed as UTF-8
without changing its content. Verify the actual subjects with `git log` after committing.

#### Announcements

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

#### Games

1. **New game** – only the game data file. The subject is a comma-separated summary built from the
   competition data: category name, competition, level, phase, group, round and opponent team name

   ```
   ✨ New game: <Category>, <Competition>, <Level>, <Phase>, <Group>, <Round>, <Opponent>
   ```

   Examples:
   - `✨ New game: Cadete, Liga Ahorramás, Oro, F1, G2, J10, Zentro Basket`
   - `✨ New game: Junior, Liga Ahorramás, Oro, F1, G1, J8, San Jorge`

   Take competition, category and level from `competition.name` (e.g. `"Liga Ahorramás - Cadete - Oro"` →
   `Cadete, Liga Ahorramás, Oro`), phase and group from `competition.phase` (e.g. `"Fase 1 - Grupo 2"` →
   `F1, G2`), the round from `competition.round` (e.g. `J10`) and the opponent from the `club.name` of the
   team marked with `opponent: true`. Omit parts that do not apply (e.g. friendly games). When adding several
   games at once, use `✨ New games: <short description>` (e.g. `✨ New games: regional team Vs Andalucía`).

2. **Make it visible** – only `src/data/events.ts`

   ```
   🚀 Make game visible
   ```

3. **Tests** – only `src/components/events/GameCard.test.tsx`

   ```
   🧪 Test game
   ```

#### Stats

1. **New stat** – only the stat data file. The subject uses the `title` field of the file, verbatim

   ```
   ✨ New stat: <title>
   ```

2. **Make it visible** – only `src/data/events.ts`

   ```
   🚀 Make stat visible
   ```

3. **Tests** – only `src/components/events/StatsCard.test.tsx`

   ```
   🧪 Test stat
   ```

#### Scouting

1. **New scouting** – only the scouting data file; use a short description based on its title:

   ```
   ✨ New scouting: Madrid vs Aragon
   ```

2. **Make it visible** – only `src/data/events.ts`:

   ```
   🚀 Make scouting visible
   ```

3. **Tests** – only `src/components/events/ScoutingCard.test.tsx` and
   `src/pages/ScoutingDetailPage.test.tsx`:

   ```
   🧪 Test scouting: card and detail page
   ```

Finally, run `git log --stat -3` and `git status --short` to confirm the three commits contain exactly the
expected files and that unrelated changes remain uncommitted.

## Reference Commits

Announcements:

- `c4e8fe7` ✨ New announcement: tournament
- `54d0330` 🚀 Make announcement visible
- `3f3594c` 🧪 Test announcement: card and detail page

Games:

- `f95dc06` ✨ New game: Cadete, Liga Ahorramás, Oro, F1, G2, J10, Zentro Basket
- `d88f24a` 🚀 Make game visible
- `c88e8df` 🧪 Test game
