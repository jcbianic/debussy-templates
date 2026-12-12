# Variant `specification`

What a build team needs to build a flow: screens, their states, the acceptance criteria.

## Sections added to the base template

- `## Écrans et états`: each screen with its states (empty, loading, error, done).
- `## Critères d'acceptation`: checkable statements, one per line.

## Files

Mock-ups and the prototype are committed on `remise/<sujet>-v<k>` and linked frozen.

## Receivers

One `[[envoi]]` per building team, each with its own login. Several variants may sit in the same version (a specification and a contract): one verdict covers them all.

## Example body

```markdown
Suite de acme/shop#13

## Remis (v1)
The checkout flow.

## Décisions
Guest checkout is in.

## Écrans et états
- Cart: empty, filled.
- Payment: idle, submitting, refused.

## Critères d'acceptation
- A refused payment keeps the cart.

## Fichiers
- [prototype](https://github.com/acme/shop/blob/0123abc/proto/index.html)

## Hors périmètre
Gift cards.

Remise carte-43 v1 → @builder
```
