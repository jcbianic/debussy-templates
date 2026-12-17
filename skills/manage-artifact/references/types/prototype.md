# Prototype (artifact `prototype`)

**What it is**: a page the Director tries, to judge on the piece rather than on text. **Who, when**: the orchestrator, in `framing`, with the framing; optional unless the Director demanded it. **Not for**: a change with nothing to see or touch (say it in the framing instead: « no prototype: <reason> »).

**Format** (the board's description of the type is authoritative): one `.html` file, UTF-8, 200 KB at most; self-contained (script and style inside, images as `data:`). It runs in an isolated frame: no network request, no access to the console.

The page offers an answer with `parent.postMessage(message, "*")`:
- a choice, `{type: "choice", artifact: <line of the questionnaire deposited before>, question: "<id>", option: "<id>", note: "…"}` (the note is optional), which answers a question of that questionnaire: deposit the questionnaire first;
- or a free note, `{type: "note", text: "…"}`, if the card's type declares a `prototype-answer` journal line.

`question` and `option` are 200 characters at most, a note 4000; any other message is ignored. Nothing is written on the message alone: the Director sees it and sends it with a click; the last one replaces the previous one. The page never learns whether it was accepted. With `--interactive`, the verdict waits for their choice or note.
