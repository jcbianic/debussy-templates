---
name: manage-instance
description: How to work on the instance's own files (`debussy.toml`, `pyproject.toml`, the runtime, `README.md`, `CLAUDE.md`), choose between `reload` and `restart`, and edit its extensions and keyboard shortcuts. Load it when the Director asks you to change or set up the instance.
---

# Working on the instance

The CLI is the source of truth: for an option, `debussy instance <command> --help`. If a command does not appear in `--help`, it does not exist: do not invent it. The instance is its repository, the folder you work in. Work in a worktree, never at the root, and commit what you change.

## The files

- **`debussy.toml`**: the instance's definition, table `[instance]` (and the optional `[shortcuts]` and `[extensions.<name>]` tables). `debussy instance show` reads it and says which fields it holds. **Never change its `id`**: it names the instance's state folder, and a new `id` would orphan the existing state. Whether the instance runs in dev (Debussy from a checkout) or in production is not in the file: it is the machine's choice, kept in its registry, and only the Director changes it. A refusal says where the file is wrong: fix that place. Do not guess what the Director has not said.
- **`pyproject.toml`**: pins the version of Debussy the instance runs. Do not touch it: updating Debussy is the Director's act.
- **The runtime** (the instance's state: the ledger, the sessions' journals) lives outside the repository. Never touch it: it changes only through the `debussy` command.
- **`README.md`** (what the instance is, for a human; `debussy init` wrote a starter to complete) and **`CLAUDE.md`** (for the sessions that will work in it): write them if they are missing.

## Setting up

1. Read the definition (`debussy instance show`) and tell the Director what is missing or looks wrong.
2. Check that the Product is reachable and say what blocks.
3. Complete `README.md` and write `CLAUDE.md` if it is missing.

## `reload` or `restart`

Check your edit first: `debussy instance show` reads the file again and refuses a wrong one.

- `debussy instance reload` takes up what needs no restart (the boards, the agents' files, the `[shortcuts]` tables) and says what still needs one.
- A change to `debussy.toml` takes effect only at restart, except `[shortcuts]`. Run `debussy instance restart`, or tell the Director they can do it from the console: the gateway and the console are back within seconds and your session continues.

## Extensions

Declared in `debussy.toml`, one table per extension, `[extensions.<name>]`. The console never writes `debussy.toml`: you edit it, for the Director.

1. Edit the file and check it: `debussy instance show` gives each extension's state, as at startup.
2. Commit the edit.
3. Tell the Director a restart is required: the console's Extensions page announces it and offers to restart, with confirmation.

An extension is found only if its package is installed in the instance's environment, which goes through the dependencies of its `pyproject.toml`: that file is the Director's to change, so propose the dependency rather than editing it. **Do not decide for the Director: propose, then do what they ask.**

## Shortcuts

Chosen in the `[shortcuts]` tables of `debussy.toml`. They apply without a restart: the console reads the tables on every page.

1. Edit and check: `debussy instance show`, its `shortcuts` line says what the tables choose, or why they do not read.
2. Commit the edit.
3. The Director sees and edits them on the console's Shortcuts page too.

Propose a shortcut, do not impose one. On an AZERTY keyboard, digits and lone brackets need Shift or AltGr: avoid them.
