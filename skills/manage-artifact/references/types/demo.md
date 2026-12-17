# Demo (artifact `demo`, form `captures`)

**What it is**: before and after screenshots of the running console, so the Director judges on the screen, not on text. **Who, when**: the handler, when the build is finished, before `validation`. **Not for**: a change with no screen (proof then goes in text to the journal), figures (journal), a diagram (`architecture`).

Open every image before depositing: it must show the delivered change (the PR's screen, not the prototype), or redo it.

Deposit the demo **in a single call**, the manifest and all the images together:

`debussy card artifact --id <n> --type demo --file ${TMPDIR:-/tmp}/card-<n>/manifeste.toml --file ${TMPDIR:-/tmp}/card-<n>/<image>.png …`

Two deposits at the same commit make one version. The PR has been open as a draft since `build`: deposit the demo when the build is finished, before moving to `validation`.

## The manifest

```toml
commit = "<commit where the screenshots are taken>"

[[shots]]
file = "avant-liste.png"
key = "liste"
side = "before"
description = "The card list: truncated title"

[[shots]]
file = "apres-liste.png"
key = "liste"
side = "after"
description = "The card list: renamed title"
```

- `commit` at the top: the commit where the screenshots are taken.
- One `[[shots]]` per image: `file`, `key`, `description`, `side` (`"before"` or `"after"`), and `config` if it is not the default configuration.
- For the same `key`, the before and the after are taken at the same commit.
- Default configuration: desktop, light. Mobile or dark only if the change touches them; the axes the board accepts are in its declaration of the `demo` type.
