---
name: manage-board
description: How to configure a board with the `debussy board` CLI: states, team, appearance, card types, steward. Safe path (read, validate, then edit). Load it when you need to read or change a board's definition.
---

# Configuring a board

The CLI is the source of truth: this skill gives the order of gestures, not the command docs. For an option, `debussy board <command> --help`. Never guess a state name, a card type, an icon or a color: read them.

In a command, `<b>` is the board's id (the name of its file).

## 1. Read first

- `debussy board --help`: all the commands.
- `debussy board list`: the instance's boards.
- `debussy board show --id <b>`: states, columns, clone, steward, journal.
- `debussy board show --id <b> --workflow`: states and card types, in words.
- `debussy board show --id <b> --card-type <type>`: one type, what its cards carry and what its journal accepts.
- `debussy board show --id <b> --definition`: the active text of the definition.
- `debussy board file --id <b>`: the board's file against the active definition (identical, modified, invalid and why, absent).

## 2. Pick the narrowest gesture

| I want to change | Gesture |
|---|---|
| name, description, icon, color | `debussy board set --id <b> …` (what is not given does not move) |
| the team | `debussy board recruit` (without `--agent`: lists who can be recruited), then `--agent <a>` (and `--post` for a post); `debussy board dismiss --agent <a>` |
| a card type | `debussy board type --id <b> --type <t> --brief "…"`: the steward writes it in the file |
| the steward, what it watches | `debussy board show`; `debussy board stewards --id <b>`; `debussy board tell` to talk to it |
| states, transitions, the rest | edit the whole definition (below) |

Icon and color values are the ones Debussy knows: if `board set` refuses one, read its message, do not work around it.

## 3. Editing the whole definition

1. Start from the active text: `debussy board show --id <b> --definition`, copied into a working file **outside any repository** (`${TMPDIR:-/tmp}/board-<b>/<b>.toml`).
2. Edit that file.
3. Validate: `debussy board check --file <path>`. Exit 2: the first error is reported, fix it and start again. A report of a field to migrate is not an error, but read it.
4. Apply: `debussy board edit --id <b> --file <path>`. The file is checked in full; on error, nothing changes.
5. Read back: `debussy board file --id <b>` ("changed": adopted at the next pass), then `board show --workflow`.

Example definitions are in `boards/` of this repository.

## Rules

- A narrow gesture (`set`, `recruit`, `type`) before a whole edit.
- Never an `edit` without a `check` right before, on the same file.
- Do not delete a board (`board delete`): it is the Director's act.
- A state or a type you remove may carry cards: look at `board show` first.
