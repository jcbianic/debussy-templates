# Variant `livraison`

A finished piece of work handed to one receiver, who builds on it.

## Sections added to the base template

- `## Intention`: what the work is for and what it must convey.
- `## Contraintes`: what is fixed (the receiver must keep it) and what stays free.

## Files

Images and other assets are committed on `remise/<sujet>-v<k>` and linked frozen in `## Fichiers`; the issue shows them with `![…](https://github.com/<o>/<r>/blob/<sha>/<path>?raw=true)`. Links to external tools are allowed.

## Receivers

One `[[envoi]]`, one login.

## Example body

```markdown
Suite de acme/shop#12

## Remis (v1)
The visual identity of the checkout.

## Décisions
Palette and type scale are final.

## Intention
A calm, trustworthy checkout.

## Contraintes
Fixed: palette, type scale. Free: spacing of secondary screens.

## Fichiers
- [palette](https://github.com/acme/shop/blob/0123abc/assets/palette.png)

## Hors périmètre
Illustrations.

Remise carte-42 v1 → @receiver
```
