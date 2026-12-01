# The draft of an issue

Two files, deposited together as one version of the artifact `draft`: `title.txt` (one line) and `body.md`.

## The headings and the footer are a contract

The headings are the `###` titles GitHub renders for the product's form `demande-d-evolution.yml`, in this order. They stay in French whatever the language of the content; the product's Action and the triage read them. Changing one means changing both repositories, the product first (ADR 0112).

```
### Version de Debussy
### Besoin
### Échelon retenu
### Essayé aux échelons 3 et 4
### Refus rencontrés
### Contournement
```

An optional field with nothing to say holds `_No response_`, as the form's issues do. « Essayé aux échelons 3 et 4 » is never empty: it is the filter against noise. « Échelon retenu » is always `5. Produit (une règle, un verbe ou une garde du core à changer, ou un bug)`.

The body ends with this line, alone, last, in every language:

`Reformulée par le steward d'une instance Debussy, validée par son utilisateur.`

The product's Action reads it (last non-empty line) to add the labels `via-instance` and `needs-triage`.

## Example, in French

`title.txt`:

```
Un verbe pour reprendre une carte à son dernier état validé
```

`body.md`:

```
### Version de Debussy

0.2.0-nightly.15

### Besoin

Reprendre une carte archivée à son dernier état validé, sans repasser par les états déjà franchis.

### Échelon retenu

5. Produit (une règle, un verbe ou une garde du core à changer, ou un bug)

### Essayé aux échelons 3 et 4

Config : le type de carte ne peut pas déclarer un état de reprise. Extension : aucune extension ne peut rouvrir une carte archivée.

### Refus rencontrés

STATE: l'état demandé n'est pas sur le chemin du type.

### Contournement

Recréer la carte à la main.

Reformulée par le steward d'une instance Debussy, validée par son utilisateur.
```

## Example, in English

`title.txt`: `A verb to resume a card at its last validated state`

`body.md` has the same six headings (in French), then English content, then the same footer.

## Variant « comment »

When an issue already states the need, the draft is a comment on it: `title.txt` holds the title of that issue, and `body.md` only what this instance adds. Two files, as for a new issue, so the draft reads back the same way.

```
### Besoin

<the same need seen from this instance, in a line or two>

### Essayé aux échelons 3 et 4

<what this instance tried>

Reformulée par le steward d'une instance Debussy, validée par son utilisateur.
```

Same allow-list, same gate. The artifact `issue` then holds the URL of the existing issue.

## Reading the draft back

`debussy card artifact --id <n> --type draft --show` prints each file of the last version under a header line `== <name> ==`. Split it into a fresh folder, then publish those files and nothing else:

```sh
mkdir -p ${TMPDIR:-/tmp}/card-<n>/publish
debussy card artifact --id <n> --type draft --show \
  | awk -v d=${TMPDIR:-/tmp}/card-<n>/publish '/^== .* ==$/ { f = d "/" substr($0, 4, length($0) - 6); next } f { print > f }'
```

Check that `title.txt` and `body.md` are both there before you publish.
