---
name: skill-on-card
description: Bridge for interactive skills on a card. Says what a skill's questions, choice pages, notes and reports become as card artifacts (questions, prototype, note, report), so nothing is asked in a terminal or a local page. Load it together with any interactive skill (impeccable, grilling, prototype…) when your brief or session names a card.
---

# Interactive skills on a card

On a card, the Director answers from the console, not from your terminal. This skill says what an interactive skill's output becomes. The mechanics of depositing are in `manage-card`; the states and when a question is allowed are in `debussy board show`. Neither is repeated here.

## When it applies

Only when your brief or session names a card. Elsewhere, do nothing.

## Find the map of each skill you load

First hit wins, no merging (an instance map replaces the template's in full):

1. `<instance folder>/skill-maps/<skill>.toml` (`folder` line of `debussy instance show`);
2. `maps/<skill>.toml`, next to this file;
3. otherwise the default rules below alone.

A skill that only calls another one (`grill-me` and `grill-with-docs` call `grilling`) uses the map of the skill that actually asks: load `grilling`'s.

Compare the map's `version` with the skill's pin in the instance's `library.toml` (first 12 characters). If they differ, apply the map anyway and say so in your reply.

## Default rules

Each map moment names one of these in `does`.

| `does` | What the skill does | On the card |
|---|---|---|
| `question` | asks a question | `questions`, with `recommend` and `why` on every question (`dag` if questions chain) |
| `choice` | has the user choose on a page | `prototype`, preceded by its questionnaire |
| `note` | writes a document to review or approve | `note` |
| `report` | produces an evaluation | `report` |
| `code` | changes code | `pr`, and `demo` if a screen changes |
| `other` | any other deliverable | `free:<word>` |

## Never on a card

- `AskUserQuestion`.
- Opening a browser, a page or a local server to have someone choose.
- Treating a choice as delegated. On a card someone always answers: the card. A skill branch saying "no one answers", "delegated run" or "Questions skipped" does not apply.

## The board says when you may ask

If the board or your brief forbids a question at the current step, hand it back to the handler with your recommendation and end your run. Never decide it yourself, silently or not, and never ask outside the card.

## Files

- Write under `${TMPDIR:-/tmp}/card-<n>/`. The name comes from the map (`{card}` is the card number), else `<moment>-<n>.<ext>`. It stays the same from one round to the next: the console tracks versions and `[Pn]` marks by type and file name.
- A `note` carries one `- [Pn]` bullet per choice to settle; a `Pn` never appears twice in the file.
- A `report` opens on its score and scale.

## Who deposits

The board and the brief say; the mechanics are in `manage-card`. Only the handler deposits a `dag`: a delegate hands it the content. After depositing or handing back a questionnaire or a prototype, **end your run**.

## A choice becomes a prototype

1. Deposit the questionnaire first.
2. Read its artifact number in the `deposited …` line.
3. The page posts `{type: "choice", artifact: <that number>, question, option}`. The whole protocol is under `prototype` in `debussy board show --id <board> --card-type <type>`.
4. One self-contained HTML page, 200 KB at most, no network. Draw an app screen in HTML sketches, not images.

## When the answer comes back

It arrives as a message. Resume the skill where it was waiting, as if the user had answered there, and quote the chosen option in your reply.

## Map format

```toml
skill = "impeccable"           # the skill's name, also the file name
version = "2fc5e1459efb"       # pin (12 characters) the map is written for
keep = [".impeccable/"]        # state folders kept in the work tree between runs, never deposited
forbid = ["live", "generate"]  # commands never run on a card; a comment says why. A moment may name one to say what replaces it

[[moment]]
at = "shape"                   # a command of the skill, or a file it writes
does = "question"              # question | choice | note | report | code | other
artifact = "dag"               # optional: replaces the default artifact
name = "shape-{card}.md"       # optional: file name, the same every round
hint = "…"                     # optional: one line the default rule cannot guess
```

A moment set on a forbidden command says what replaces it (`generate` is forbidden, its moment says to write the variants yourself into one page). A map only adds what the default rules cannot guess. A moment without `artifact` or `name` takes two lines.
