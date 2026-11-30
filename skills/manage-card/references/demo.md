# Manifeste de démo (artefact `demo`)

## La règle

- Une capture est une image de la **console lancée**, page entière, prise au commit de la carte ; l'avant, sur sa base.
- Jamais un visuel fabriqué : HTML rendu, schéma, tableau, sortie de commande mise en image. Un diagramme va en `architecture`.
- La démo n'est exigée que si la carte change un écran (le Directeur peut aussi l'exiger). Sinon la preuve est en texte, au journal.
- Les chiffres (métriques, mesures) vont au journal : `debussy card write --id <n> --kind progress "…"`. Jamais dans la démo.

## Les deux voies de dépôt

1. **Le type cite une recette** : `debussy card artifact --id <n> --type demo --run`. Pour une recette longue, `--run --detach`, puis `--job <N>` quand elle est finie. La recette écrit le manifeste et les images ; **ne réécris jamais à la main un manifeste qu'elle a écrit**.
2. **Sinon**, le manifeste et toutes les images **en un seul appel** :

`debussy card artifact --id <n> --type demo --file ${TMPDIR:-/tmp}/card-<n>/manifeste.toml --file ${TMPDIR:-/tmp}/card-<n>/<image>.png …`

Deux dépôts au même commit font une version. La PR est déjà ouverte en brouillon depuis `build` : dépose la démo quand la construction est finie, avant de passer en `validation`.

## Le manifeste

```toml
commit = "<commit où les captures sont prises>"

[[shots]]
file = "avant-liste.png"
key = "liste"
side = "before"
description = "La liste des cartes : titre tronqué"

[[shots]]
file = "apres-liste.png"
key = "liste"
side = "after"
description = "La liste des cartes : titre renommé"
```

- `commit` en tête : le commit où les captures sont prises.
- Un `[[shots]]` par image : `file`, `key`, `description`, `side` (`"before"` ou `"after"`), et `config` si ce n'est pas la configuration par défaut.
- Pour une même `key`, l'après est pris au commit de la carte, l'avant sur sa base.
- Configuration par défaut : desktop, clair. Mobile ou sombre seulement si le changement les touche ; les axes que le board accepte sont dans sa déclaration du type `demo`.
