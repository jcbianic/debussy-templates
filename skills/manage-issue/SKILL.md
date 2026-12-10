---
name: manage-issue
description: Align the GitHub issue a card was armed from with the card's current state, on the GitHub Project its board names. Apply it after each successful `debussy card state`.
---

# Aligning a card's issue with its state

It aligns, it does not replay the move: it sets the status the board gives the card's state now. Applied twice, it changes nothing.
It needs a `gh` token with the `project` scope (`gh auth refresh -s project`: once per machine, by the Director).

## Read
1. `debussy card show --id <n> --json`: `.card.issue_url`, `.card.board`, `.card.state`.
2. `debussy board show --id <board> --json`: `.board.project` (`<owner>/<number>`) and `.board.statuses["<state>"]`.
3. No issue, no project, or no status for this state: stop here. Make no `gh project` call.

## Apply
1. The item: `gh project item-add <number> --owner <owner> --url <issue_url> --format json`, its `id`. An issue missing from the project is added; one already there gives its item back, never a second one.
2. The project: `gh project view <number> --owner <owner> --format json`, its `id`.
3. The field and the option: `gh project field-list <number> --owner <owner> --format json`: the field named `Status`, and its option named exactly `<status>`.
4. The status: `gh project item-edit --id <item> --project-id <project> --field-id <field> --single-select-option-id <option>`.

## On failure
A `gh` error, no field `Status`, no option `<status>`: write one line, then go on with your work.
`debussy card write --id <n> --kind progress "manage-issue: <step> failed: <the reason, one line>"`
No retry and no question to the Director: the card has moved, and its next move aligns the issue again.
