---
name: remonter-a-debussy
description: How to carry a need to the Debussy product as a GitHub issue, without leaking anything private. Walk down the ladder (use, version, config, extension, product) proving each rung you rule out; only rung 5 files an issue, through a card of the instance's own board that the user reads at a gate before anything leaves. Load it when a need looks like a gap in the product (steward), or when you are the handler of an `upstream` card.
---

# Carrying a need to Debussy

A need that Debussy cannot meet is told to the product, but only after the instance has proved it is not its own to meet, and only in words the user has read. Two entries, both here: the **steward** (in the conversation) decides whether the need is for the product and opens the card; the **handler** of that card drafts the issue, waits for the user's verdict, publishes it and links it.

The text is in the user's language; the headings and the footer line below are fixed (they are a contract with the product repository: `.github/ISSUE_TEMPLATE/demande-d-evolution.yml` and ADR 0112). The channel (the repository the issue goes to) is written once, in the brief of the board's `upstream` card type. Never write a repository name anywhere else, and never guess it.

## Part 1 — The steward, in the conversation

### 1. Walk down the ladder

For each rung, find the evidence and say it on screen. A rung is ruled out only with its proof; "I think not" is not a proof.

| Rung | The need is met by… | Proof to look for |
|---|---|---|
| 1. Use | something that already works | read the CLI help (`debussy <noun> --help`) and the skills; try the command |
| 2. Version | a newer Debussy | `debussy update check`: what it lists above the running version, and whether one of them covers it |
| 3. Config | a board, an agent, a card type, a team, a style | `debussy board show --id <b> --workflow`, `--card-type`; `debussy agent show` |
| 4. Extension | an extension of the instance (ADR 0057) | what the instance's extensions declare; whether one could carry it |
| 5. Product | a rule, a verb or a guard of the core to change, or a bug | none of the above answers, and you can say which rule, verb or guard |

- Rungs 1 to 4 answer: say which rung, with its proof, do the work if it is yours (see `manage-board`, `manage-agent`), **create no card**, and stop here.
- Rung 5: say "this is for the Debussy product", and what you tried at rungs 3 and 4 and why it does not answer. Continue.

### 2. Look for an open request

`debussy card list --board <self> --open`, and read the titles of the `upstream` cards. If one covers the same need, create nothing: name that card (`#<n>`) to the user and stop.

### 3. Open the card

1. Tell the facts the handler needs, in one text: the need, the version, the rungs tried with their proofs, the refusals met (codes as they came), the workaround. This text stays on the card of the instance, so it may be raw: the handler cleans it. Then:
   `debussy card request "<text>" --from instance` (or `--from card:<n>` when the need comes from a card's work; the first line is the title).
   Exit with `NO_SELF_BOARD`: go to "No board, no type" below.
2. Move it to the type: `debussy card type --id <n> --to upstream`. A refusal means the board has no `upstream` type, or the card's state is not on its path: go to "No board, no type".
3. Tell the user the card number and that the draft waits for their "Publier" at the board self.

### No board, no type

When `card request` is refused (`NO_SELF_BOARD`, or the command does not exist on an instance older than `v0.2.0-nightly.15`), or the board has no `upstream` type (`references/board-type.md` says how to add it, which is the Director's call), **publish nothing**. Write the draft (Part 2, steps 2 to 4) and show it in the conversation, with a line saying why it was not filed. The user may file it by hand.

## Part 2 — The handler of an `upstream` card

Your brief gives the channel. On waking, read the card (`manage-card`: `debussy card show --id <n>`) and follow its gates.

### 1. Look for the same request upstream

`gh issue list -R <channel> --state all --search "<two or three words of the need>" --json number,title,state,url`, then read the likely ones (`gh issue view <number> -R <channel> --comments`). If an issue states the same need, you will **comment** on it (variant "comment" in `references/draft.md`) instead of opening another: keep its number. A closed issue that covered it is a duplicate too: say so in the comment.

### 2. Write the draft: two files

In `${TMPDIR:-/tmp}/card-<n>/`:
- `title.txt`: one line, the need in glossary words (`docs/GLOSSARY.md` of the product when you have it). For a comment: leave it empty or omit it.
- `body.md`: the template of `references/draft.md`.

The title is part of what the user reads: it is deposited with the body.

### 3. Allow-list check, before the deposit

What leaves is: Debussy's version, the need in glossary words, the attempts and the refusal codes, the workaround. Check `title.txt` and `body.md`; rewrite until none of these is found:

- a path (`/…/…`, `~/…`, a file name with a project's directory);
- a URL, or a bare domain;
- an `@mention` (the repository is public: it would notify someone);
- an instance id or name, a project name, a person's name;
- a branch name;
- a code block (fences or inline backticks around code).

Look with `grep -nE` on the two files (paths, `://`, `@`, backticks, the instance's id and name, the card's branch) and read them once yourself. This check is a net, not the guarantee: the guarantee is the user's reading at the gate.

### 4. Deposit and ask

1. `debussy card artifact --id <n> --type draft --file ${TMPDIR:-/tmp}/card-<n>/title.txt --file ${TMPDIR:-/tmp}/card-<n>/body.md` (one call, one version). Check the `deposited …` line.
2. Re-read the gates (`debussy card show --id <n>`); when `to-publish` is open, `debussy card state --id <n> --to to-publish`.
3. End your run. The user's verdict wakes you. Do not paraphrase the gate; `card show` says what is held.

### 5. On the verdict

- **Revise** (with a note): redraft following the note, run the check again, deposit a new version of `draft`, end your run. No issue is opened.
- **Drop**: move the card to its failure end state (`closed`), say so in one line.
- **Publish**: you publish **what the user read, never your memory of it**:
  1. `debussy card artifact --id <n> --type draft --show` into a working folder; write `title.txt` and `body.md` from it exactly (see the note on the output format in `references/draft.md`), and publish those files.
  2. New issue: `gh issue create -R <channel> --title "$(cat <folder>/title.txt)" --body-file <folder>/body.md`.
     Duplicate: `gh issue comment <number> -R <channel> --body-file <folder>/body.md`.
  3. `gh` prints the URL. Deposit it: `debussy card artifact --id <n> --type issue --url <URL> --title "<title>"` (for a comment, the URL of the issue commented). Then `debussy card state --id <n> --to filed`.
  4. If `gh` fails (no access, channel unreachable): the card stays at `to-publish`, no link is deposited. Report the error as `gh` printed it with a `debussy card write --id <n> --kind progress`, and end your run. Do not retry in a loop.

## Rules

- Rungs 1 to 4 never make a card. Only rung 5 does.
- Nothing is published before the user's verdict, and nothing but the deposited files is published.
- The headings and the footer line are fixed, whatever the language; the rest is in the user's language.
- No token, no repository name in this skill: the user's own `gh` and the brief's channel.
- A failure of `gh`, or of any command: quote the error, change nothing else.
