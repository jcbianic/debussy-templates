---
name: fix-instance
description: How to put a Debussy instance back in order with the CLI: read, diagnose (unreadable agents, invalid board, missing skills, change not picked up, a conflict in the draft), repair with the narrowest gesture, verify. The ledger is out of scope. Load it when something in the instance does not behave as its files say.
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

## A conflict in the draft

A publication hit a conflict: the default branch and the draft changed the same lines. The message ("Conflit du brouillon : PR #…") gives the pull request and the draft's folder. The Director keeps saving settings in the draft while you work: resolve **aside**, then lay the result on the draft. Write the hashes down, a new shell forgets them.

1. **Read**, in the draft. A rebase or merge left in progress: `--abort` first, `HEAD` is not the draft's tip before that. Then `git fetch`; `OLD` = `git rev-parse HEAD`; `BASE` = `git rev-parse origin/HEAD`. `git log BASE..OLD` lists the settings to keep. A file modified and not committed is a setting being written: wait, never `stash` or `reset` it.
2. **Resolve aside.** `git worktree add --detach <tmp> OLD` (`<tmp>`: a new path outside any repository), then in it `git rebase --reapply-cherry-picks --empty=keep BASE` (no setting is silently dropped). In each conflict keep the Director's value, plus whatever else the default branch brings (in a rebase, "ours" is the default branch and "theirs" the Director's setting). `uv.lock` is regenerated, never merged by hand: `git checkout BASE -- uv.lock && uv lock`. Then `git add`, `git rebase --continue`, until done. Nothing left staged (`git diff --cached --quiet`: the default branch already has the whole setting): `git commit --allow-empty -C REBASE_HEAD` before `--continue`, or git drops it. A board file you resolved passes `debussy board check --file <path>`. A choice you cannot make: ask in this topic and leave the draft as it is.

   `NEW` is what this prints, run in `<tmp>`, and nothing else:

   ```sh
   test ! -e "$(git rev-parse --git-path rebase-merge)" &&
   git merge-base --is-ancestor BASE HEAD &&
   test "$(git log --format=%s BASE..OLD)" = "$(git log --format=%s BASE..HEAD)" &&
   git rev-parse HEAD
   ```

   It prints nothing when the rebase is not finished (a commit that fails, a signature for instance, stops it with `HEAD` on `BASE`) or a setting of `BASE..OLD` is missing from `BASE..HEAD`. Then **stop: no `NEW`, the draft is not touched**, and say in this topic what stopped.
3. **Lay**, in the draft. `git merge-base --is-ancestor OLD HEAD` must succeed; if not, the draft was published meanwhile: remove `<tmp>`, start again at 1. Then `git rebase --onto NEW OLD`, which replays the settings saved since `OLD`. **Never `git reset` to `NEW`**: it would lose them. If the replay stops: `git rebase --abort`, remove `<tmp>`; on a conflict start again at 1, on anything else say it in this topic.
4. **Prove.** Every setting is there (`git log BASE..HEAD`, `git diff BASE HEAD`), `git status` is clean, no rebase is in progress.
5. **Push.** `git push --force-with-lease origin HEAD:refs/heads/debussy/draft`; rejected: start again at 1. Then read `gh pr view <url> --json state,mergeable` every few seconds until `MERGEABLE`. Right after the push, `CONFLICTING` (the old commit) then `UNKNOWN` are normal. Still `CONFLICTING` after a minute: the default branch moved again, start again at 1. `MERGED`: a setting of the Director's has already published your resolution; say that instead.
6. **Tell.** `git worktree remove <tmp>`. Say in this topic that the draft can be published, with the pull request's address, the settings kept, the files that conflicted and any value of the default branch that the Director's replaced.

You stop there: publishing is the Director's gesture.

## What you never do

- Touch the ledger, or work around its refusal.
- Publish the draft or merge its pull request.
- `debussy board delete` and `debussy agent merge --yes`: Director's acts.
- Delete a file or a state to "make a check pass": first read what depends on it.
- Repair beyond what the diagnosis shows.
