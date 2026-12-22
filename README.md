# 🔐 SEASONLOCK — 64 rooms, 192 locks, every lock turns the season

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/595cc/escape-room-game-01/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/595cc/escape-room-game-01/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

Bounty: https://make.fun/bounty/best-escape-room-game-20261221-1600

**Hook: every lock you open rotates the room's season** — spring 🌸 → summer ☀️ → autumn 🍂 → winter ❄️. The room physically transforms around you: snow melts, vines bloom, leaves fall, the window view, painting, plant and light all change, revealing the next clue. Open all three locks, turn the season full circle, and the door swings wide.

## How to play
Open `game/index.html` in a desktop browser (works from `file://`, fully offline). Tap/click things in the room: search the plant, rug, toolbox; read the plain-sight clues (digits carved on the painting frame, symbols on book spines, the stopped clock); collect keys and gems in the inventory bar; open the keypad, symbol-dial and key locks in any order. No timer, no fail state — hints narrow your attention, never solve for you. Found clues are kept in the 📓 clue journal; 🔍/✋ badges mark things worth tapping. Chinese by default, EN toggle top-right; keyboard + mouse + touch.

## Spec
| | |
|---|---|
| Rooms | 64 (8 wings × 8: Greenhouse, Observatory, Kitchen, Library, Bathhouse, Workshop, Aquarium, Attic) |
| Locks | 192 (3 per room: keypad code, symbol dials, key lock) |
| Clues | 128 (painting-frame code + book-spine dial order, plus clock & notes) |
| Seasons | 4, rotating on every unlock, room transforms each time |
| Inventory | 6 slots, keys/gems/notes |
| Hints | 3 per room, highlight only |
| Extras | clue journal, unlock chimes (mutable), gem collection, portrait rotate hint |
| Save | localStorage progress, room select grid |

`?test=1` runs 18 self-tests (all 64 rooms solvable end-to-end, including via real hotspot coordinates). `main.ts` (Node 22) writes a deterministic dossier to `out/`. MIT licensed.
