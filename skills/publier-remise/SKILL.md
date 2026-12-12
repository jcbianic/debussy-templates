---
name: publier-remise
description: Publish a validated handoff as GitHub issues between instances that share only a repository, answer a review in a comment, and read that answer in return. Load it when your brief says "Load the skill publier-remise"; the brief gives only the variant, the repository and the login(s).
---

# Publishing a handoff

A handoff validated at a gate leaves the instance as GitHub issues: one per receiver, files frozen at a commit. The skill hides everything else: which version is green, re-reading byte for byte, the checks, the commit, idempotence, replacement and the pause. A brief that repeats one of these steps is a leak: follow this skill, not the brief.

The brief says three things: the **variant** (for each envoi), the **repository** and the **login(s)**. Anything else comes from the card (`manage-card`).

Three parts: **Publier** (below), **Répondre** (a reviewer's answer) and **Lire le retour** (the author reads it): the last two are at the end of this file.

Files: `references/gabarit.md` (the grammar of `envoi.toml`, the fixed sections, the marker, the checks, the byte-for-byte block) and `references/variantes/<variant>.md` (`livraison`, `specification`, `contrat`, `revue`).

## Start

Check the tools before anything: `command -v jq` and `gh auth status`. If one is missing, write the reason on the card (`debussy card progress --id <n> "…"`) and stop.

## Which version

`<n>` is the card number. The last green version:

```sh
debussy card show --id <n> --json | jq '[.groups[].types[] | select(.type=="remise") | .versions[] | select(.decision.green) | .n] | max'
```

`k`, the version number in the marker, is written **before** the deposit. Let `v` be the number of the last version of `remise`: `k = v` if it has no decision yet, `k = v+1` if it has one, `k = 1` when there is no version at all. A version groups the deposits made since the last decision.

## Publier, part 1: prepare, before the gate

1. Read the brief and the card: variant(s), repository, login(s). The repository is the one the **receiving** board reads; it need not be a repository of this card's board. A clone of it is needed only when files must be committed (see the variant): without one, refuse now, with the reason on the card. A variant with nothing to commit needs no clone.
2. Work in `${TMPDIR:-/tmp}/card-<n>/remise-v<k>/`. Files that must be committed (see the variant) go on the branch `remise/<sujet>-v<k>`, in a worktree of the target clone made from its default branch: `git -C <clone> worktree add <folder>/wt -b remise/<sujet>-v<k> origin/<default>`. The card's own branch never moves. Commit locally; the sha is then known and goes in the frozen links the Director reads. **Nothing is pushed yet.**
3. Files received from upstream are cited by the upstream's frozen links, never committed again (see "Frozen links" in `references/gabarit.md`). Write `envoi.toml` and one `issue-<i>.md` per envoi, from `references/gabarit.md` and the variant file. LF only.
4. Run every check of `references/gabarit.md` ("Checks before the gate"). One fails: write its message on the card with `card progress`, deposit nothing, stop.
5. Deposit one version holding all the files: `debussy card artifact --id <n> --type remise --file envoi.toml --file issue-1.md …`, and check the `deposited …` line.
6. Move the card to the gate's state (`debussy card state --id <n> --to <state>`, then `manage-issue`), and end your run. The Director reads the exact text of every issue, then decides.

## Publier, part 2: after the green

You are woken with a green decision.

1. Choose the green version (command above) and re-read it with the block of `references/gabarit.md`; `cmp` it against the files the Director read. It differs: stop and say so.
2. Check the rights again (same commands as before the gate) and that each frozen link of a file this card committed exists (`git cat-file -e`, see the gabarit).
3. If the version has a branch `remise/<sujet>-v<k>` (the variant committed files), push it: `git -C <clone> push origin remise/<sujet>-v<k>`. Only now. No branch (a review, a contract without schema, a link in a chain): nothing to push, go on.
4. For each `[[envoi]]`:
   1. **Idempotence.** Read the card's `link` first (`debussy card artifact --id <n> --type link --show --json`); a version whose title is the marker of this envoi means it is done, skip it. Then list by author and filter locally: `gh issue list -R <repo> --author @me --state all --limit 200 --json number,url,body`, keeping the issue whose last line is exactly the marker. If the repository holds more than 200 issues by you, `--limit 200` is not enough: use `gh api --paginate repos/<o>/<r>/issues?creator=<your login>&state=all` instead and filter the same way. Do not rely on `--search` alone: GitHub's index is late and a quick re-run would duplicate; `--search` is only a complement. **An issue found this way but absent from the `link`** (a failure between the creation and the deposit): deposit its URL as in 3 and do not create it again.
   2. Create: `gh issue create -R <repo> --assignee <login> --title "<titre>" --body-file <the re-read file>`.
   3. Deposit its URL **at once**: `debussy card artifact --id <n> --type link --url <url> --title "Remise carte-<n> v<k> → @<login>"`. The title of each `link` version is the marker; that is how the issue of an envoi is found again.
5. **Replace.** For a previous green version, re-read its `envoi.toml`; for every `(depot, login, variante)` that the new version also has, close the old issue: `gh issue close <url> --comment "remplacée par <new url>"`. A contract followed by a review to the same login does not close the contract.
6. For the variant `revue`, write a `progress` line asking the Director to put the card in pause (`debussy card progress --id <n> "Aller publié : <issue url>. Mettez la carte en pause en attendant le retour de @<login>."`).
7. Move the card to its next state, then `manage-issue`, and end your run.

## Failure

A failure of `gh` or `git` goes to a `progress` line **as `gh` gave it**, the state does not move, and you stop. A re-run is safe: step 4.1 finds what exists. Never delete a `remise/*` branch.

## Rules

- Publish from the copy Debussy keeps, never from the working folder.
- The Director's verdict covers the exact text: you add nothing after the gate.
- No instance name, local path, `localhost` or console link in anything published.
- One envoi, one issue; a new version means new issues, never an edit of the old ones.
- The handler must be allowed to run `gh issue create`, `gh issue comment`, `gh issue view`, `gh issue list`, `gh issue close`, `gh api` and `git push`. If a command is refused, say which one on the card.
- Add the skill to a handler only by configuration (`debussy agent edit --id <handler> --add-skill publier-remise`).

## Répondre (the reviewer's card)

Your card was armed from the going issue of a `revue`; its `issue_url` is that issue. You publish a comment, never an issue.

1. Write the reviewer's text from `references/variantes/revue.md` (*Verdict*, *Constats* as `[Rn]`, marker `Retour carte-<m> v<k>` as last line) and deposit it as the `retour`: `debussy card artifact --id <m> --type retour --file retour.md`. Debussy refuses a repeated `[Rn]` (`FINDING`): fix and deposit again. Same checks as before a gate (LF, size, privacy, footer: the Privacy command of the gabarit).
2. After the green decision, re-read the green version with the block of `references/gabarit.md`, with `TYPE=retour`.
3. Idempotence: the title of the `link` versions is the marker; if one holds `Retour carte-<m> v<k>`, you are done. Otherwise read your own comments: `gh api repos/<o>/<r>/issues/<i>/comments --paginate`, keeping those of your login whose last line is the marker.
4. `gh issue comment <issue_url> --body-file <re-read file>`; deposit the comment URL **at once**: `debussy card artifact --id <m> --type link --url <comment url> --title "Retour carte-<m> v<k>"`.
5. A failure goes to `progress` as `gh` gave it; the state does not move.

## Lire le retour (the author's card, after `card resume`)

The Director woke you because the reviewer answered. Read it, never guess it.

1. Take the last green version of `revue`'s `remise`: its `envoi.toml` gives the login `L`, and the `link` of this card gives the issue (the version titled with the going marker).
2. Read every comment: `gh api repos/<o>/<r>/issues/<i>/comments --paginate`. Keep only those whose author is `L` (case ignored) and whose last line starts with `Retour carte-`; take the last one:

```sh
gh api repos/<o>/<r>/issues/<i>/comments --paginate | jq -rs --arg L "$L" '
  add | map(select((.user.login | ascii_downcase) == ($L | ascii_downcase)
    and (.body | rtrimstr("\n") | split("\n") | last | startswith("Retour carte-"))))
  | last | .body // empty'
```

   Anyone who can read the repository can comment: without the filter on the author, a false `Retour …` would become a brief.
3. Write the body to a file and deposit it as `retour`: `debussy card artifact --id <n> --type retour --file retour.md`. Debussy reads the `[Rn]` as findings.
4. Nothing kept: `debussy card progress --id <n> "Pas encore de retour de @<L>, remettez la carte en pause."` and end your run.
