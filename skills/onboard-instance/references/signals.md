# Signals and decisions

One row per signal: where to read it, what it decides. Read each once.

| Signal | Where to read it | Decision |
|---|---|---|
| Manifests and lockfiles (`pyproject.toml`, `package.json`, `go.mod`, `Cargo.toml`, `Gemfile`, lockfiles) | Root and first-level folders of the clone | The test commands (the fast one, the full one) and the language. |
| CI workflows and required checks | `.github/workflows/*`; `gh api repos/{o}/{r}/branches/{default}/protection` or the rulesets (`gh api repos/{o}/{r}/rulesets`) | The test steps, and which check must be green to land. A required check that already runs tests: the lander needs to run none. |
| Default branch protection, rulesets | Same API | The target branch of the PRs, and whether landing is gated. |
| Long-lived branches | `gh api repos/{o}/{r}/branches` (names such as `next`, `develop`, `release/*`) | The target branch when it is not the default one. |
| Releases and tags | `gh release list --limit 20` | Regular releases (a rhythm of weeks or less) point at the `debussy-product` board; none, at `tailles`. |
| Merge mode | `gh api repos/{o}/{r}` → `allow_squash_merge`, `allow_merge_commit`, `allow_rebase_merge` | The merge mode told to the lander. When several are allowed, squash first. |
| A lander already in place (merge queue, bot, auto-merge) | Rulesets, workflows named `merge`, `queue`, `land` | Whether the board needs a `lander` agent or the repository already lands by itself. |
| PR size distribution | `gh pr list --state merged --limit 50 --json additions,deletions,changedFiles` | Sizes: the median and the 90th percentile give S, M and L (S: the small ones, L: above about 800 changed lines). |
| Review delay | Same list, `createdAt` and `mergedAt`, plus `reviews` | Whether a human Go is needed: PRs reviewed by a person before merge point at a validation gate; merged within the hour with no review point at none. |
| A front end (`*.tsx`, `*.vue`, `*.svelte`, `*.css`, `src/components`) | File tree of the clone | Role `ux-designer`. |
| ADRs or design docs (`docs/adr`, `adr/`, `docs/decisions`) | File tree | Role `architect`. |
| Labelled issues (`gh issue list --limit 50 --json labels`) | `gh issue list` | Role `product-owner` when issues carry a backlog (labels such as `feature`, `bug`, `epic`). |
| Source code in general | Always | Role `developer`. |

## Choosing the board

- `tailles` by default.
- `debussy-product` when the default branch is **protected** and the releases are **regular**.
- Say which signal decided, and what would make you choose the other.
