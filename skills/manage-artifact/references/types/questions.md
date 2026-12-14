# Questionnaire (artifact `questions`)

**What it is**: the choices that are the Director's, put to them one question at a time. **Who, when**: the orchestrator, with the framing (`--interactive`) or later. **Not for**: a choice you can make safely yourself, or a decision the board reserves to a verdict.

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
- The title and the `context` suffice on their own, with the collapsed `background` closed. `context` does not point to `background` ("see below"): `background` adds, it does not replace, and a simple question has none. If they do not suffice, fix them before depositing.
- **No undefined reference**: "Q1", "S1", "slice 2", "option B", "as before" are written only with what they stand for, in `text` and in `context`. The deposit does not see it: your re-reading holds it.

The board may refine this rule in the `description` of the `questions` type (`debussy card show --id <n>`).

## After the answers

The answers reach you by a message, one per question. After the last one, integrate them into the framing and redeposit it. To reply to the Director in the journal: see "Journal" in the `manage-card` skill.
