**What it is**: a questionnaire whose questions chain. Use it only for a complex request; a simple one keeps the flat questionnaire (`questions.md`).

# The graph (artifact `dag`)

For a complex request: decisions that chain (the choice of one changes what is asked next) or a touched Product structure. A simple request keeps the flat questionnaire. You alone write and deposit the graph: a delegate hands its content back to you and deposits nothing.

A TOML file: `[[nodes]]` (the boxes), each with its `[[nodes.questions]]` in the format above. Deposit it: `debussy card artifact --id <n> --type dag --file ${TMPDIR:-/tmp}/card-<n>/dag-<n>.toml`.

```toml
[[nodes]]
id = "portee"
label = "Where the skill lives"
context = "Before everything else: the location fixes the ADR, the package and who updates it."

[[nodes.questions]]
id = "lieu"
text = "Does the skill live in the instance or in the core?"
context = "In the instance, updated by hand. In the core, it follows the CLI's commits but requires a package and an ADR."
recommend = "instance"
options = [
  { id = "instance", label = "In the instance" },
  { id = "core", label = "In the core" },
]

[[nodes]]
id = "paquet"
label = "The core package"
needs = ["portee"]
context = "Asked only if the skill goes in the core."

[[nodes.questions]]
id = "nom"
after = { question = "lieu", option = "core" }
text = "What name for the package?"
context = "The name appears in the ADR and in the import; it is costly to change afterwards."
options = [
  { id = "skills", label = "skills" },
  { id = "catalogue", label = "catalogue" },
]
```

- **Box**: `id`, `label`, `needs` (the boxes it waits for), `context`. A box is blocked until one of its needs is handled; with no question, it is "to be specified" (dotted): you fill it in as the answers come.
- **Limits**: at most 16 boxes, at most 6 questions per box, at most 3 needs per box (requested, not checked). Question ids are unique across the whole file. No cycle.
- **`after`**: allowed only between questions of the same box; the question is asked only if the named option is chosen.
- **The Director sends one whole box at a time**; each submission wakes you with a message: the box, its answers, what it unblocks. A note alone counts as an answer; if you read a refusal in it, reopen the box yourself. Sending a box back reopens nothing else: reopen whatever no longer holds.
- **Redeposit**: when a box comes back, first re-read the card's state and the current file (`debussy card artifact --id <n> --type dag --show`), then redeposit the whole file, **once per run**: fill in the dotted boxes the answer unblocked, and do not touch the other boxes without a reason. To change an already handled box, write `reopen = true` on the box, or `dropped = ["id"]` to remove a question; without this the deposit is refused. A handled box stays handled when one of its needs is reopened: it is up to you to reopen whatever no longer holds.
- **Verdict**: it is requested only when all boxes are handled and the framing has been redeposited after the last submission.
- **Read back**: `debussy card artifact --id <n> --type dag --show`.

The readability rule applies to every box and every question.

## Prototype (artifact `prototype`)

A single self-contained `.html` file, so the Director can try it. It proposes an answer by a message (`parent.postMessage`); the console shows what it proposes and the feedback leaves only when the Director clicks Send.

- **One message at a time**: the last replaces the previous, so never send two in a row.
- **Build nothing on an acknowledgement**: the page cannot know whether its message was accepted or refused.
- When you wait for the Director's feedback, deposit with `--interactive`: the verdict is suspended until their choice or note, then redeposit the pieces of the verdict.
- Each feedback sent reaches you as a message; the last one counts; it does not move the card.

## Captures (artifact `captures`)

A manifest and the images it describes, in a single call (see `demo.md` for the shape of a deposit with files).

- **No `config`** unless the Director asked for a capture outside the flow: without it the capture is taken in the board's reference config.
- The order of the `[[shots]]` is the order of the flow.
- To fix screens, **redeposit the whole flow** at the new commit: a new commit opens a new version, and a partial deposit would leave the conforming screens missing.
- Each comment of the Director reaches you as a message.

## Server (artifact `server`)

Not a file: you deposit only "ready to look at, at this commit".

- **Push that commit** first, and install what the server asks for: Debussy does not.
- **Never start or stop it**: the Director runs the server in the console, on the card's working folder as it is.
