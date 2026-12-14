---
name: manage-card
description: The mechanics of the `debussy card` CLI for running a card: wake up and wait, deposit an artifact, write to the journal, delegate, rename a provisional title. Load it when you are a card's handler or orchestrator.
---

# Running a card: the CLI mechanics

This skill says how to use the CLI. It covers neither the transitions (`debussy card show --id <n>` opens on the card's gates: one line per state ahead of it), nor your board's procedure, nor git. In a command, `<n>` is the card number.

## On wake-up

1. Read the card: `debussy card show --id <n>`.
2. If its title is provisional (a truncated sentence ending in "…"), rename it right away to a single line of at most 120 characters that states the subject:
   `debussy card rename --id <n> --title "…"`
   The journal keeps the old title; the number, the branch and the handler do not change.
3. Say where you stand, in a few words: `debussy card progress --id <n> "…"`.

## Waiting

To wait (for a delegation, the Director, an answer), **end your run**. A message wakes you: a delegated run ending, an answer, a message from the Director. Do not poll, loop or sleep.

Only a journal line of kind `question` makes the card "wait for the Director": a `progress` saying "I'm waiting" does not notify them. Ask a question only when you are blocked with no safe way forward, then end your run.

Never end your run while a job of yours is still running.

## Negotiating a gate

A **gate** is the entry to a state: its conditions, held by the handler, the sub-cards or the Director. `debussy card show --id <n>` opens on one line per gate:

`gate <state> « <label> »: open` or `gate <state> « <label> »: held by <who>: <what is missing>`

where `<who>` is `the handler`, `its sub-cards` or `the Director` (several holders: one per `; `). Under a gate held by the handler, the indented lines are the descriptions of the artifacts to deposit. Only the board says what it takes to enter a state: neither your brief nor you rewrite it, read the line.

- **`held by the handler`**: the gate is yours. Deposit what the line names (the artifact type's description says what it must hold), or redeposit what the Director's answers made stale. Re-read `card show`; once the gate is `open`, move the card: `debussy card state --id <n> --to <state>`. After each successful `card state`, apply the skill `manage-issue`.
- **`held by the Director`**: a verdict or answers are awaited. End your run. The message announcing their decision tells you which gate it opens, or that it opens none. If the verdict is already in and is not green, their note and your brief say what comes next.
- **`held by its sub-cards`**: end your run; the core wakes you when the last one finishes.
- **Move refused** (exit 3): do not retry it as is. The refusal says what is missing: read it, then act on the gate. A state absent from the `gate` lines is not ahead of the card: its `from` does not allow it from here.

## Depositing an artifact

Load the skill `manage-artifact`: it says where to read the board's instructions, how to produce and deposit a piece, how to check it, and what each artifact type stands for (`references/types/`, among them `questions`, `dag`, `prototype`, `demo`). The Director's answers make stale what you deposited before them: after the last one, redeposit the pieces concerned (the framing at least), which is what makes the verdict get requested.

## Journal

`debussy card write --id <n> --kind <kind> "…"` (or `--file <path>` for a long text).

- The kinds are the ones the card's type declares: `debussy card show --id <n>` lists them, with who may write each.
- `question`: to the Director; it alone makes the card wait for them.
- `response`: your brief reply to a free `message` from the Director. A message is neither a decision nor a verdict and advances no state; if it asks you to decide in their place, ask a `question` instead.
- `progress`: where you stand (`debussy card progress --id <n> "…"` does the same, on one line).
- A Director's `answer` names the line it answers (`--to`); you do not write one.

## Delegating

`debussy agent delegate --to <agent> --brief "what the delegation is about" "what is asked of it"`

- The brief states the subject, the text states the request.
- To speak again to the same delegation, reuse the same `--name`. Without `--name`, a new delegation is born.
- `--cwd <absolute path>`: the folder it works in (yours by default).
- Do not poll: end your run, you are woken when it finishes, with its result.
- A delegate sees neither this skill nor your instructions. If you entrust it with an artifact deposit or a questionnaire, give it the rules of `manage-artifact` that concern it (see its "Delegating a deposit").
