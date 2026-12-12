# Variant `revue`

An author asks a reviewer to look at something; the reviewer answers on the same issue.

## Going (the issue)

Sections added to the base template:

- `## À relire`: what to review, as frozen links (`blob/<sha>/…`) or a pull request at one commit (`<url>/commits/<sha>`).
- `## Questions au relecteur`: what the author expects.

Nothing is committed: no branch `remise/*` for this variant, so no push and no clone needed. One `[[envoi]]`, one login, the reviewer.

After the publication, the skill asks the Director for a pause (see SKILL.md): the card waits for the `retour`.

## The answer (a comment, not an issue)

The reviewer's card writes one comment on its own `issue_url`:

```markdown
## Verdict
Vert | Rouge, in one line.

## Constats
- [R1] <what, where, why it matters>
- [R2] …

Retour carte-<m> v<k>
```

- `<m>` is the reviewer's card, `<k>` the version of its `retour`.
- Each finding is a bullet `[Rn]`, numbered once: Debussy refuses a repeated `[Rn]` (`FINDING`).
- The last line is the marker `Retour carte-<m> v<k>`, exactly.
- The *Verdict* written in the text is not the decision of the card: a red text may go with a green "send" decision.

## Example comment

```markdown
## Verdict
Rouge.

## Constats
- [R1] The refund path is not covered by a test.
- [R2] The name `tmp2` says nothing.

Retour carte-51 v1
```
