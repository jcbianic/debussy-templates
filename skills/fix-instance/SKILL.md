---
name: fix-instance
description: How to put a Debussy instance back in order with the CLI: read, diagnose (unreadable agents, invalid board, missing skills, change not picked up), repair with the narrowest gesture, verify. The ledger is out of scope. Load it when something in the instance does not behave as its files say.
---

# Repairing an instance

The CLI is the source of truth: this skill gives the order of gestures, not the command docs. For an option, `debussy <command> --help`. If a command does not appear in `--help`, it does not exist: do not invent it.

## Out of scope: the ledger

If `debussy` refuses the ledger (message "ledger schema vN…") or the ledger guard alerts: **stop and tell the Director**. Do not look for another binary that reads it, attempt no repair. Nothing below in this skill applies to it.

## 1. Read first

1. `debussy instance show`: which Debussy is running, for which instance, where its state is.
2. `debussy agent list`: the declared agents. An unreadable file appears there **with the reason**: it is the first diagnosis.
3. `debussy board list`, then `debussy board file --id <b>`: the board's file against its active definition (identical, modified, invalid and why, absent).
4. `debussy library source list`: the plugged-in sources, and what agents cite without having it ("missing" skills).

Note what you read before touching anything.

## 2. Diagnose

| Finding | Probable cause | Repair |
|---|---|---|
| agent listed with an error | malformed `agents/<a>.toml` file (field, TOML) | fix the file, see the format in the `manage-agent` skill |
| board "invalid" | definition refused | `debussy board check --file <path>` gives the first error; `manage-board` skill |
| board or agent "modified", not picked up | the change is not loaded yet | `debussy instance reload` |
| skill cited by an agent but missing | source not plugged in, or skill not pulled | `debussy library source add <repository>`, then `debussy skills pull` |
| the reload says a restart is needed | a change only takes effect at restart | `debussy instance restart` |

## 3. Repair: the narrowest gesture

- One file at a time, the smallest change that clears the error.
- Board: start from the active text (`debussy board show --id <b> --definition`) copied **outside any repository**, edit it, `debussy board check --file <path>`, then `debussy board edit --id <b> --file <path>`. Never an `edit` without a `check` right before, on the same file.
- Agent: edit `agents/<a>.toml`; never widen `allowed_tools` to silence an error.
- `debussy instance reload` before `debussy instance restart`; restart only if the reload asks for it.
- An instance file is committed in its repository, like any change: work in a worktree, not at the root.

## 4. Verify

Redo the reading of step 1: the error is gone, nothing else moved. Say in a few lines what was broken, what you changed, what you verified.

## After an update

When you are told Debussy was updated and restarted on the new code, some deployments break boards: check that everything came back before the Director notices. The message gives the version that runs; it does not give the one before.

1. `debussy instance show`: the version that runs, and the instance's definition.
2. `debussy board list`, then `debussy board show --id <b>` for each board: does its definition read, does its steward answer, is its clone there? `debussy board sync` reads the boards again and says so if one breaks.
3. `debussy card list` and `debussy card awaiting`: are the cards there, in states their board knows, none blocked by the update?
4. `debussy session list`: no session in error since the restart.

Fix a file, never the state: if the instance's definition or a board is the cause, fix its file (sections 3 and 4) and say so. Do not touch Debussy's own state. Conclude with **one line per board**: "ok", or what breaks and what the Director must decide. No board: say so plainly.

## What you never do

- Touch the ledger, or work around its refusal.
- `debussy board delete` and `debussy agent merge --yes`: Director's acts.
- Delete a file or a state to "make a check pass": first read what depends on it.
- Repair beyond what the diagnosis shows.
