# Questionnaire format (artifact `questions`)

A TOML file, one `[[questions]]` table per question. Deposit it: `debussy card artifact --id <n> --type questions --file ${TMPDIR:-/tmp}/card-<n>/questions-<n>.toml` (with `--interactive` if it goes out with its framing).

```toml
[[questions]]
id = "portee"
text = "Does the skill live in the instance or in the core?"
context = "In the instance, it is updated by hand when the CLI changes. In the core, it follows the CLI's commits but requires a package and an ADR."
recommend = "instance"
why = "Architect's advice: the core ships no skills today."
options = [
  { id = "instance", label = "In the instance" },
  { id = "core", label = "In the core" },
]
```

Fields: `id` (short, no spaces), `text`, `context`, `options` (each with `id` and `label`); `recommend` (the `id` of an option) and `why` when you have an opinion.

## Readability rule

The Director reads each question later, without your session or the framing in front of them. Before depositing, re-read it as they will.

- `text` is the title: **one line**, **no number** at the start ("Q1.", "2)").
- `context` is **always filled in**: 2 to 3 lines, about 250 characters. It says what is asked and what each option commits to.
- **No undefined reference**: "Q1", "S1", "option B", "as before" are written only with what they stand for.
- The title and the `context` must suffice on their own. If they do not, fix them before depositing.

The board may refine this rule in the `description` of the `questions` type (`debussy card show --id <n>`).

## After the answers

The answers reach you by a message. After the last one, integrate them into the framing and redeposit it. To reply to the Director in the journal: see "Journal" in `SKILL.md`.

## The graph (artifact `dag`)

For a complex request: decisions that chain (the choice of one changes what is asked next) or a touched Product structure. A simple request keeps the flat questionnaire. You alone write the graph; a delegate supplies content and deposits nothing.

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
- **The Director sends one whole box at a time**; each submission wakes you with a message: the box, its answers, what it unblocks. A note alone counts as an answer; if you read a refusal in it, reopen the box.
- **Redeposit**: you redeposit the whole file. To change an already handled box, write `reopen = true` on the box, or `dropped = ["id"]` to remove a question; without this the deposit is refused. A handled box stays handled when one of its needs is reopened: it is up to you to reopen whatever no longer holds.
- **Verdict**: it is requested only when all boxes are handled and the framing has been redeposited after the last submission.
- **Read back**: `debussy card artifact --id <n> --type dag --show`.

The readability rule applies to every box and every question.
