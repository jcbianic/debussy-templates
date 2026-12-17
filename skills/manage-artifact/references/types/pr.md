# PR (artifact `pr`)

**What it is**: the link to the pull request that delivers the card. **Who, when**: the handler, as soon as the first commit is pushed (a draft PR); the gate to `landing` needs it. **Format**: a link, not a file: `debussy card artifact --id <n> --type pr --url <https://github.com/…/pull/N> --title "…"`.

One PR, one subject: if two subjects mix in it, split before the validation. Move it from draft to ready only after the Director's green « Validation ». After a redeposit following a correction, check in `card show` that the verdict or the validation is asked again.
