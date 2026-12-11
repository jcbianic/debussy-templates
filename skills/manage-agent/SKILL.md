---
name: manage-agent
description: How to read, create and merge agents with the `debussy agent` CLI, and the format of the `agents/<word>.toml` files. Load it when you need to know who the instance declares or to prepare an agent.
---

# Managing agents

The CLI is the source of truth: for an option, `debussy agent <command> --help`. In a command, `<a>` is the agent's id (the name of its file in `agents/`).

## Read

- `debussy agent --help`: all the commands.
- `debussy agent list`: the declared agents (by the core and by `agents/`), model, effort, department. An unreadable file appears there **with the reason**: this is how a file is checked.
- `debussy agent show --id <a>`: who it is, its model, its permissions, its posts, its instructions, its assignments.

## Create

`debussy agent create --name <name>`: the id is issued and the file `agents/<id>.toml` is written in the instance's repository, **to be committed**. Then complete the file, and check it.

## Format of `agents/<word>.toml`

For a model, look at `agents/` in this repository. Fields at the top of the file:

- `department`: the department.
- `model`, `effort`: model and effort.
- `skills`: list of skill names.
- `allowed_tools`: list of permitted tools. It is execution authority: give no more than the role requires.
- `instructions`: text (multiline `"""` string).
- `[persona]` table: `name`, `personality`, `face` (path of an avatar, `avatars/<word>.png`).
- No `template` line.

## Check

1. `debussy agent list`: the file is listed with no error.
2. `debussy agent show --id <a>`: the fields are the ones you wrote.

If a command does not appear in `debussy agent --help`, it does not exist: do not invent it.

## Discussing an agent

When the Director discusses an agent with you (what it does well or badly, what to change in it), change nothing: neither `agents/<a>.toml` nor any other file of the repository. The card of the agent that opens the thread is the one of its birth: read the agent again (`debussy agent show --id <a>`) before you conclude.

An evolution decided with the Director becomes a card of the instance's own board (the self board), asked with `debussy card request --from agent:<a> "…"` and worded with the diff wanted for `agents/<a>.toml`; it is carried out later, by someone else. Your brief says which board that is.

When the instance has no self board (no `boards/<id>.toml` says `self = true`), the evolution cannot become a card yet: state the diff wanted for `agents/<a>.toml` to the Director.

## Merge

`debussy agent merge --id <a> --into <b>` without `--yes` shows the plan and stops: read it. With `--yes`, it is final (`<a>`'s file is deleted) and it is the Director's act: a session is refused.
