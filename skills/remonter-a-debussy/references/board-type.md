# The `upstream` card type

The trace of a request to the product is a card type of the instance's own board (the board with `self = true`). It is not a preset (ADR 0054 sets the pace of a board); it is added to the board's definition once, by the Director's steward with `manage-board`. Adding it is the Director's call: say what it changes before you do it.

## What it adds

Two states, appended to the board, and a type. Replace `<first>` with the board's first state and `<failure>` with its failure end state (read them in `debussy board show --id <b> --workflow`). The board's states are ordered and a type lists its states in that order: insert the two new states **just before the failure end state**, and the type's `states` follow that order (`<first>`, `to-publish`, `filed`, `<failure>`), or `board check` refuses. The type includes the first state: `card request` creates the card at the board's home type, and `card type` accepts only a type whose path holds the card's current state.

```toml
[[states]]
id = "to-publish"
label = "À publier"
from = ["<first>"]
when = { artifact = "draft" }

[[states]]
id = "filed"
label = "Déposée"
from = ["to-publish"]
end = "success"
when = [{ decision = "publish" }, { artifact = "issue" }]

# And in the existing failure end state, add "to-publish" to its `from`.

[[types]]
id = "upstream"
label = "Remontée au produit"
states = ["<first>", "to-publish", "filed", "<failure>"]
handler = { agents = "<steward-agent>", brief = """
Load the skill remonter-a-debussy. Channel: jcbianic/debussy.
""" }

[[types.artifacts]]
id = "draft"
label = "Le brouillon d'issue"

[[types.artifacts]]
id = "issue"
label = "L'issue"
form = "link"

[[types.decisions]]
id = "publish"
label = "Publier"
on = ["draft"]
options = [
  { id = "publish", label = "Publier", green = true },
  { id = "revise", label = "Réviser", note = true },
  { id = "drop", label = "Abandonner", note = true },
]
```

`<steward-agent>` is the id of the agent pulled from the template `agents/instance-steward.toml` (`debussy instance agents pull --template instance-steward`, then `debussy agent list`): an instance's agent ids are emitted when it pulls, so the id differs per instance. That agent carries this skill.

The channel is the last line of the brief: it is the only place that names the repository. Use a test repository to try the skill; `jcbianic/debussy` is the real channel.

## Other types of the board

A type that declares no `states` takes every state of the board, so it would now list `to-publish` and `filed`. Give each such type its `states` (its former list) before adding the two states: with `tailles.toml`, that is the type `m` (`framing`, `go`, `build`, `validation`, `landing`, `delivered`, `closed`).

## Putting it in place

1. Copy the active definition outside any repository (`debussy board show --id <b> --definition`), make the changes above.
2. `debussy board check --file <path>`, fix until it passes.
3. `debussy board edit --id <b> --file <path>`, then `debussy card show --id <n>` on a card of another type: its path must not have changed.
