# Server (deposit with `--commit`)

**What it is**: the application at a commit, for the Director to try live. **Who, when**: the handler, when the work is ready to be looked at. **How**: push the commit first, then `debussy card artifact --id <n> --type <type> --commit <sha> [--path /<page>]`; `--path` is the page the application opens on. **Never** start the server yourself.
