# debussy-templates

Modèles d'agents, avatars, palettes et styles à tirer dans une instance [Debussy](https://github.com/jcbianic/debussy). Le dépôt ne contient que des fichiers de données : rien à installer, rien à compiler.

## Brancher le dépôt et tirer

Depuis une instance Debussy :

```sh
# 1. brancher le dépôt comme source
debussy library source add jcbianic/debussy-templates

# 2. tirer un agent
debussy instance agents pull --source jcbianic/debussy-templates

# 3. tirer les avatars proposés
debussy instance avatars pull
```

La page **Bibliothèque** de la console fait la même chose, sans ligne de commande.

Seule la branche par défaut compte : il n'y a pas de branche par version de Debussy.

## Format

- Un fichier par modèle, sans index ni métadonnées à côté.
- Agents : `agents/<mot>.toml`.
- Avatars : `avatars/<mot>.png`, image matricielle de 2 Mio au plus. Jamais de SVG.
- Palettes : `palettes/<mot>.toml`, un `name` et deux tables `[light]` et `[dark]` qui donnent chaque jeton couleur de la console (hexadécimal, `rgb()` ou `hsl()` seulement ; `docked` opaque). Ni style, ni CSS : les jetons composés sont ceux de la console (ADR 0093, D6). Une erreur se lit `BAD_PALETTE`, avec la clé et le mode.
- Styles : `styles/<mot>.toml`, un `name`, une `base` (l'un des styles de la console) et des clés à valeurs typées et bornées (polices, rayons, titres, densité, élévation, verre, texture). Aucun CSS : une clé inconnue ou une valeur hors bornes se lit `BAD_STYLE`, avec la clé (ADR 0093, D10).
- Aucune ligne `template` dans un agent.
- Pas de `README` ni de `CREDITS` dans `avatars/` : il s'afficherait comme un avatar. Les crédits sont à la racine, dans `CREDITS.md`.

## Compatibilité

La référence est le dernier tag publié de Debussy, aujourd'hui `v0.2.0-nightly.12`. Les styles ne se tirent qu'avec la première nightly qui contient la carte 166 (#977) : aucun tag ne la contient encore, `nightly.12` non plus. Un modèle ne cite une commande `debussy …` qu'une fois celle-ci publiée dans cette référence.

## Avatars

- `avatars/musiciens/` : portraits de compositeurs et compositrices.
- `avatars/romanciers/` : douze romancières et romanciers européens du XIXᵉ siècle (six et six), portraits du domaine public tirés de Wikimedia Commons, recadrés en carré : George Sand, Charlotte Brontë, George Eliot, Jane Austen, Elizabeth Gaskell, Marie d'Agoult, Balzac, Victor Hugo, Flaubert, Dickens, Tolstoï, Dostoïevski.
- `avatars/glyphes/` : seize glyphes impersonnels en pixel 8 bits (256 × 256, sans visage), chacun évoquant une fonction : architecte, développeur, relecteur, testeur, designer, produit, orchestrateur, intendant, documentaliste, sécurité, données, opérations, rédacteur, analyste, support, livraison. Créés pour le dépôt, sans provenance externe.
- `avatars/artistes/` : douze artistes plastiques du XIXᵉ siècle (peintres, sculpteur, graveurs ; cinq femmes et sept hommes), autoportraits, portraits d'époque ou photographies anciennes du domaine public tirés de Wikimedia Commons, recadrés en carré : Berthe Morisot, Rosa Bonheur, Mary Cassatt, Paula Modersohn-Becker, Marie Bashkirtseff, Courbet, Van Gogh, Delacroix, Daumier, Gustave Doré, Rodin, Monet.

## Palettes

- `palettes/lanterne-8-bits.toml` : la nuit de la lanterne, indigo et or ; papier crème en clair.
- `palettes/la-mer.toml` : estampe bleu de Prusse, vermillon et écume, nettement distincte de la palette Estampe livrée avec Debussy.
- `palettes/clavier.toml`, `contraste.toml`, `estampe.toml`, `partition.toml`, `strip.toml` : les palettes que le cœur livrait avant d'être réduit à son seul skin, Orbite. Mêmes couleurs, en clair et en sombre.

Dans chacune, « humain » est éloigné de « échec », et le texte et les états gardent un contraste d'au moins 4,5:1 sur le fond et la surface, en clair comme en sombre. Les palettes se tirent depuis la Bibliothèque d'une instance en `nightly.12` ou plus récente, puis se choisissent dans Apparence.

## Styles

Tous les styles se posent sur la base `orbite`, le seul style que le cœur livre.

- `styles/lanterne-8-bits.toml` : le style pixel de Lanterne : trait d'un pixel, panneaux carrés, titres en capitales monospace, ombre dure de 4 px, trame de 8 px. Il va avec la palette du même nom, sans en dépendre.
- `styles/clavier.toml` : des objets que l'on tient : touches à lèvre, coins arrondis (Rubik).
- `styles/contraste.toml` : néo-brutaliste : ombres dures, grands titres en capitales (Archivo).
- `styles/estampe.toml` : l'affiche sérigraphiée : angles droits, ombre dure, papier grainé, titres en capitales condensées (Big Shoulders).
- `styles/partition.toml` : éditorial et calme : titres en empattement (Newsreader), aéré, à plat.
- `styles/strip.toml` : dense, presque carré, à plat.

Un style ne dit pas de CSS : certains traits du CSS d'origine n'ont pas de clé (épaisseur du trait de 2 px de `contraste`, trame de points de `contraste`, lèvre de 4 px des touches de `clavier`, graisse et espacement des étiquettes). Ils reviennent à la base `orbite` ou à l'approximation la plus proche.

## Skills et boards

- `skills/manage-card/` : un skill (`SKILL.md` et `references/`) sur la mécanique de la CLI `debussy card`.
- `skills/manage-board/` : un skill sur la configuration d'un board (états, équipe, apparence, types de carte, steward) avec `debussy board` : lire, valider (`board check`), puis éditer.
- `skills/manage-agent/` : un skill sur les agents avec `debussy agent` (`list`, `show`, `create`, `merge`) et le format de `agents/<mot>.toml`.
- `skills/fix-instance/` : un skill pour remettre une instance d'aplomb (agents illisibles, board invalide, skills manquants, changement non repris) : lire, diagnostiquer, réparer par le geste le plus étroit, vérifier ; le ledger est hors périmètre.
- `agents/instance-steward.toml` : l'intendant de l'instance (persona Satie, sans visage) : il porte `fix-instance` et répare par gestes étroits et vérifiés ; il n'a ni le ledger, ni les actes irréversibles.
- `boards/` : deux boards d'exemple, `tailles.toml` et `debussy-product.toml`. Ce dernier garde la forme ancienne du format : `debussy board check --file` l'accepte mais signale des champs à migrer.

Les autres skills que citent les agents s'affichent « manquants » au tirage tant que leur source n'est pas branchée. Elles sont publiques :

```sh
debussy library source add mattpocock/skills
debussy library source add pbakaus/impeccable
```

## Contributions

Fermées. La branche `main` est réservée à son propriétaire (`.github/CODEOWNERS`) : un agent porte une autorité d'exécution (`allowed_tools`), donc une modification venue de l'extérieur atteindrait toutes les instances qui le tirent.

## Licence et crédits

Les fichiers TOML et ce README sont sous licence MIT (voir `LICENSE`). Les images suivent leur propre licence ; `CREDITS.md` donne la provenance de chacune (œuvre, auteur, source, statut). Les portraits de Vivaldi et ceux de `avatars/romanciers/` et de `avatars/artistes/` ont une provenance vérifiée, et les glyphes de `avatars/glyphes/` n'en ont pas besoin (créés pour le dépôt) ; celle des autres avatars est signalée comme non vérifiée dans `CREDITS.md`.
