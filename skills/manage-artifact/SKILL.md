---
name: manage-artifact
description: How to produce, deposit and check an artifact on a card with `debussy card artifact`: where to read the board's instructions, the working folder, the deposit commands, the check, and what each artifact type stands for (one reference per type). Load it before writing or depositing any piece on a card, and give its rules to a delegate who deposits.
---

# Producing and depositing an artifact

An artifact is a piece the board expects on a card: a file, several files, or a link, deposited as one **version** of a **type** the board declares. This skill gives the gestures in order; the board has the last word on what a piece must hold. In a command, `<n>` is the card number and `<b>` the board's id.

## 1. Find out what is expected

1. `debussy card show --id <n>`: the board, the card's type, the **gates** (what each next state requires: `held by the handler: <artifact>` with the artifact's description indented below), and the artifact types.
2. `debussy board show --id <b> --card-type <type>` (`<type>` is the card's type; `""` for the first): the artifact types the card carries, each with its description and form, and the decisions that rest on them.
3. `debussy board show --id <b> --workflow`: the states, what entering each one requires, and the order.
4. The handler's brief and the state's text may add instructions per artifact: re-read them for the piece you are about to write.

**Precedence**: the board's instructions (the type's `description`, the state's text, the brief) win over the default style in `references/types/<type>.md`. The reference is the style when the board says nothing. If they contradict, follow the board and say so in a `progress` line. Never guess a type name: read it.

## 2. Pick the type, read its reference

| Type | Stands for | Reference |
|---|---|---|
| `framing` | the scope; the verdict rests on it | `references/types/framing.md` |
| `questions` | the Director's choices, as a questionnaire | `references/types/questions.md` |
| `dag` | chained questions | `references/types/dag.md` |
| `prototype` | a page the Director tries | `references/types/prototype.md` |
| `plan` | breakdown and order of the build | `references/types/plan.md` |
| `architecture` | a diagram of the structure that changes | `references/types/architecture.md` |
| `triage` | a proposed size for the card | `references/types/triage.md` |
| `demo` | before/after screenshots of the console | `references/types/demo.md` |
| `pr` | the link to the pull request | `references/types/pr.md` |
| a server | the application at a commit, tried live | `references/types/server.md` |
| `free:<word>` | a piece no type declares | `references/types/free.md` |

A board may declare other types: read their description with step 1, and use the nearest reference for the form (`form` of the type: a link, a questionnaire, a prototype, captures, a server).

## 3. Produce the piece

- Write each file in `${TMPDIR:-/tmp}/card-<n>/`, outside any repository: never at the instance root or in a clone, Debussy keeps its own copy.
- Name it for the card and the piece, with no leading dot: `cadrage-<n>.md`, `questions-<n>.toml`, `manifeste.toml`.
- Re-read it as its reader will, later, without your session in front of them.

## 4. Deposit

`debussy card artifact --id <n> --type <type> --file <path>`

| I deposit | Option |
|---|---|
| one file | `--file <path>` |
| several pieces of one version (manifest and images) | `--file` repeated, **in one call** |
| a link | `--url <https://…> --title "…"` instead of `--file` |
| a piece that makes the verdict wait for the Director's answers | `--interactive` |
| a type the board gives a recipe for | `--run` (long: `--run --detach`, then `--job <N>` when done); never rewrite by hand what the recipe wrote |
| a server | `--commit <sha>` (and `--path /<page>`) |
| a deliverable the board does not declare | `--type free:<word>` |

One call deposits one version. Two deposits at the same commit of a demo make one version.

## 5. Check

1. The command prints a `deposited …` line: without it, nothing is deposited.
2. `debussy card artifact --id <n> --type <type> [--version <v>] --show` reads the version back as it was deposited.
3. `debussy card show --id <n>`: the gate that needed the piece is `open`, or the Director's verdict/answers are now asked. A stale piece is not enough: after the Director's last answer or a « Réviser » / « Corriger » note, **redeposit** the pieces concerned (the framing at least), then check again.
4. Only then move the card: `debussy card state --id <n> --to <state>`.

## Delegating a deposit

A delegate sees neither this skill nor your instructions. Give it: the working folder outside any repository, the exact type, the reference for that type (`references/types/<type>.md`) and the `description` the board gives for it, and whether you deposit or it does. A graph (`dag`) is written by you alone: the delegate supplies content.

## Never

- Deposit in a repository or at the instance root.
- Change a type's name or invent a type the board does not declare (use `free:<word>`).
- Put figures in a `demo`: they go in the journal.
- Decide in the Director's place: a verdict is theirs.
