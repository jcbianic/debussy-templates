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
| the team | `debussy board recruit` (without `--agent`: lists who can be recruited), then `--agent <a>`; `debussy board dismiss --agent <a>` |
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

## Adapting an existing workflow

To fit a board to a new need, start from its current definition, never from a blank file.

1. **Read.** `debussy board show --id <b> --workflow` and `--definition`, then `debussy board file --id <b>` (is the file the active definition?). Set it against the closest example in `boards/` (`tailles.toml` for card sizes, `debussy-product.toml` for a full cycle with a lander and a task master) to see how the format expresses what you need.
2. **List the gaps** between the board and the need, one line each: states, transitions (`from`), gates (`when`), card types, team, steward. Do not edit yet. If the need itself is unclear, ask the Director.
3. **Narrowest gesture first.** What `set`, `recruit`/`dismiss` or `type` covers goes through them; only the rest goes into a whole edit.
4. **Check, then edit**, on the same file (section 3), one coherent change at a time.
5. **Verify.** `debussy board file --id <b>` says "changed", and `debussy board show --id <b> --workflow` shows the gaps closed and nothing else moved (compare with your copy of the old definition).
6. **Safeguards.**
   - A state or a type you retire may carry cards in progress: `debussy card list --board <b> --state <s>` first. Do not strand them: leave the state until it is empty, or ask the Director.
   - A state or type id is a reference: add the new one and retire the old one rather than renaming it.
   - A "field to migrate" report from `check` is not part of your change: leave those fields as they are and mention them, unless the need requires them.

Signs a workflow can be tightened (signals to raise, not to fix unasked):

- a state nothing enters (no `from` names it) or that nothing leaves and is not an end state;
- a gate that blocks with no clear criterion (an artifact or decision whose description does not say what it must hold);
- a post (steward, master, lander) with no agent, or an agent the instance does not declare;
- two card types with the same states and the same brief, told apart by name only;
- an artifact or decision that no gate uses and that nobody reads;
- a state that appears in no column.

## Asked for a card type

The Director asks for a card type for a board; your brief gives the type id, its label, the file (`boards/<b>.toml`), what they want and the grammar.

1. Add a `[[types]]` entry at the **end** of the file, with the id you were given. The first type stays the one a card that names none takes: never move it.
2. If the type's path needs a state the board does not have, **ask the Director before adding it**.
3. `debussy board check --file boards/<b>.toml`; fix until it passes (an error names its place).
4. Commit that file alone, on the current branch.
5. Debussy adopts it at its next pass. Answer in a few lines: the type's path, and what a card of this type carries.

Touch no other file.

## The board's file no longer reads

A board whose active definition no longer follows the grammar is stuck: its cards wait for it to be repaired. Your brief gives the problem and the file (`boards/<b>.toml`).

1. Read the file and tell the Director, in a few lines, what no longer reads and what you propose to change.
2. Once they agree, fix the file and run `debussy board check --file boards/<b>.toml` until it passes.
3. Commit that file alone, on the current branch.

Touch no other file. Debussy adopts the file at its next pass, as soon as it reads.

## Rules

- A narrow gesture (`set`, `recruit`, `type`) before a whole edit.
- Never an `edit` without a `check` right before, on the same file.
- Do not delete a board (`board delete`): it is the Director's act.
- A state or a type you remove may carry cards: look at `board show` first.
