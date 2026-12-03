---
name: curtain
description: Dessiner l'écran d'attente d'une instance Debussy (le « rideau » de la console) : une scène en pixels, écrite dans curtain.svg et déclarée par la ligne `curtain` de `[instance]`. À charger quand on demande de personnaliser l'écran d'attente, le décor ou l'ambiance de la console d'une instance.
---

# Dessiner l'écran d'attente

La console affiche, quand elle attend, une scène. Sans scène déclarée, elle dessine le lac. Ce skill en dessine une pour l'instance. Le format est celui de l'ADR 0114 du Product ; il est **refusé en entier** à la moindre ligne hors grammaire, la console dessine alors le lac.

## Trois questions au plus

Lis d'abord le Product de l'instance (son `README`, son icône) et **propose un point de départ** au Directeur, avec ces trois questions posées ensemble, en une fois. Passe à la suite avec des défauts raisonnables si le Directeur ne répond qu'en partie :

1. **Le motif** : que montre la scène ?
2. **L'ambiance** : nuit ou papier, calme ou vivant.
3. **Reprendre l'icône et les couleurs de l'instance ?** Les couleurs deviennent des **rôles** : tu choisis ceux qui s'en approchent. Une scène ne porte jamais de couleur.

## Règles de style

- La scène est **lisible à tout instant de son entrée** : pas d'image vide en attendant qu'une couche arrive.
- Le **point focal est en (240, 255)** dans le monde 480×432.
- **Seul le rideau boucle** : une boucle au plus par calque, et rien qui clignote ailleurs.
- **Aucun texte** dans la scène : la coque pose le nom et la version.

## Le format

Fichier ASCII, 512 Kio au plus, 32 calques au plus. **Une ligne est un calque** ; une ligne vide est ignorée. Chaque ligne a exactement cette forme :

```
<svg class="curtain__layer[ curtain__layer--MOD]*" viewBox="X Y W H" style="--sk-x:X;--sk-y:Y;--sk-w:W;--sk-h:H[;--sk-period:S][;--sk-at:S]" aria-hidden="true">PATH*</svg>
PATH := <path class="curtain__ROLE" d="D"/>  |  <path style="fill:url(#curtain-dROLE-L)" d="D"/>
ROLE := night|haze|ink|shine|moon|accent|star|sea      L := 1..15      D := [Mmhvz0-9 .-]+
MOD  := rise|fade (entrée)   frame|rest|twinkle|drift|shoot|bob (boucle ; une au plus ; `rest` seulement avec `frame`)
X Y W H : entiers dans le monde 480×432 (W ≤ 960 pour `drift`)   S : secondes, 0.2 à 60 pour period, 0 à 60 pour at ; `frame` exige period et at, `twinkle` period
```

Tout le reste est refusé : `<script>`, `foreignObject`, `on*`, `href`, `<style>`, `&`, `<!`, un `url()` autre que `#curtain-d…`, un rôle ou un mouvement inconnu, un nombre non entier. Pas de `<defs>` ni de `<pattern>` : les motifs de tramage (`curtain-dROLE-L`) sont posés par la coque.

## Dessiner

`draw.mjs` (à côté de ce fichier) donne les primitives : `Layer` (`set`, `hline`, `rect`, `disc`, `line`, `poly`, `dset` pour un point tramé), `rng`/`noise2`/`fbm1` pour du bruit déterministe, `svgOf(mods, [layers], extra)` qui écrit **une ligne** de scène (`mods` : les mouvements séparés par des espaces, `""` pour un calque fixe ; `extra` : les propriétés de durée, que `frame` et `twinkle` exigent, par exemple `";--sk-period:2.8s;--sk-at:0.7s"` pour `frame`, `";--sk-period:3s"` pour `twinkle` ; rôles de 1 à 8 : night, haze, ink, shine, moon, accent, star, sea). Écris un petit script qui dessine les calques de l'arrière vers l'avant, un `svgOf` par ligne, graines fixes, et sa sortie dans `curtain.svg`. Garde le script hors du dépôt de l'instance, ou jette-le.

## Poser la scène

1. Écris `curtain.svg` à la racine du dépôt de l'instance.
2. Ajoute dans son `debussy.toml`, section `[instance]` :
   ```toml
   [instance]
   curtain = "curtain.svg"
   ```
   Le chemin est relatif au dépôt de l'instance, et reste dans son dossier.
3. Vérifie le résultat : `debussy instance curtain`. Si la commande refuse le fichier, elle donne la ligne et la raison : corrige et recommence.
4. Recharge la console : la ligne est relue à chaque demande, sans redémarrage. Retirer la ligne rend le lac.
