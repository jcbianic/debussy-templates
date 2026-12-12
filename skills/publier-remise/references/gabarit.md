# The base template of a handoff

Every handoff, whatever its variant, is built from this file. The variant (`variantes/<name>.md`) only adds sections.

## `envoi.toml`

One version of the `remise` artifact holds `envoi.toml` and one body file per issue, all with LF line endings.

```toml
sujet = "<word>"              # names the branch remise/<sujet>-v<k>

[[envoi]]
variante = "specification"    # livraison | specification | contrat | revue
depot = "<owner>/<name>"
login = "<login>"
titre = "…"
corps = "issue-1.md"
issue_url = "<owner>/<name>#<i>"   # only when the card was armed from an issue (the "Suite de" line)
```

- The variant is given for each `[[envoi]]`: one version may hold a specification and a contract.
- A couple `(depot, login)` appears once per version. Two envois with the same couple would carry the same marker and idempotence would no longer hold: refuse.
- `corps` is a file of the same version; two envois never share a body.

## The body, in this order

1. `Suite de <owner>/<name>#<i>`: first line, only when the card was armed from an issue. Always the full form, even in the same repository: GitHub then writes the reference in the history of the upstream issue.
2. `## Remis (v<k>)`: what is handed over, in a few lines.
3. `## Décisions`: what the Director decided and what stays free for the receiver.
4. The sections of the variant.
5. `## Fichiers`: every file as a frozen link `https://github.com/<owner>/<name>/blob/<sha>/<path>`. External links stay allowed.
6. `## Hors périmètre`.
7. A blank line, then the marker as the **last line**, exactly:

```
Remise carte-<n> v<k> → @<login>
```

The marker is read together with the author of the issue (`--author`). `<k>` is the version of the handoff (see SKILL.md, "Which version").

The headings above are fixed: they are a contract between sender and receiver. The text under them is in the user's language.

## Exclusions

A published text holds no instance name, no local path (`/Users/`, `/home/`, `/tmp/`), no `localhost` and no link to a console.

## Checks before the gate

Each one refuses with a readable message, written on the card; nothing is deposited.

| Check | Command |
|---|---|
| LF only | `! grep -l $'\r' <files>` |
| Size | `wc -m < <file>` at most 65536 (UTF-8; run with `LC_ALL=en_US.UTF-8`) |
| Privacy | `! grep -nE '/Users/\|/home/\|localhost' <files>` |
| Footer | `tail -n 1 <file>` equals the marker of its envoi |
| Unique couple | `awk '/^\[\[envoi\]\]/{n++} /^depot/{d[n]=$3} /^login/{l[n]=$3} END{for(i in d) print d[i], l[i]}' envoi.toml \| sort \| uniq -d` prints nothing |
| Chain | the card has an `issue_url` (`debussy card show --id <n> --json \| jq -r .card.issue_url`): every body's first line is `Suite de <owner>/<name>#<i>`, checked with `head -n 1 <file>` |
| Frozen links | `git cat-file -e <sha>:<path>` for every `blob/<sha>/<path>` link |
| Rights | `gh api repos/<o>/<r> --jq .permissions`: triage, or push when files are committed; and `gh api repos/<o>/<r>/assignees/<login>` answers 204 |

Without triage the assignee is dropped without any error: this is why the rights are read first.

## Re-reading byte for byte

Published text is the copy Debussy keeps, never the working folder. One block, copied as is:

```sh
# BLOCK_RELIRE: do not paraphrase
V=<green version>
OUT="${TMPDIR:-/tmp}/card-<n>/publish-v$V"; mkdir -p "$OUT"
debussy card artifact --id <n> --type remise --show --version "$V" --json |
  jq -c '.files[]' | while IFS= read -r f; do
    name=$(jq -r .name <<<"$f")
    jq -j .text <<<"$f" > "$OUT/$name"
  done
```

Then `cmp` each file against the one the Director read.

Debussy returns the text as deposited, final LF included (checked: a card's file re-read with this block is identical under `cmp`). GitHub may strip the final LF of an issue body: compare a published body with the file after removing one trailing LF from the file.
