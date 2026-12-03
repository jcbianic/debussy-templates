---
name: waiting-screen
description: How to draw the waiting screen of a Debussy instance's console (what shows while the console cannot reach its server): the scene file, its line grammar, the eight color roles, the motions, how to follow the instance's palette, and how to check it. Load it when the Director asks for a loading screen, a waiting screen or a scene for the instance.
---

# Drawing the instance's waiting screen

"Loading screen", "splash" and "loader" are all the **waiting screen** (the *curtain*): what the console shows while its server is unreachable, behind a cartouche that names the instance and its Debussy. The instance gives it a **scene**: a data file, never HTML or CSS. The core reads it line by line and **refuses the whole file** on the first line that is not of the language: nothing is cleaned.

Needs a Debussy version that carries the instance scene (`[instance] curtain`). If your version does not have it, say so to the Director instead of writing a file nothing reads.

## 1. Read first

- The instance's `debussy.toml`: is `[instance] curtain` already set? If so, edit that file; do not start over.
- The instance's palette and style (Appearance): the Director's words ("calm", "night", "paper") and the palette's accent decide the roles below.
- Ask the Director only what you cannot read: the subject of the scene (a place, an object, a mood).

## 2. The file

A UTF-8 **ASCII** file of the repository, named by `curtain = "path/relative/to/the/repo.svg"` under `[instance]` in `debussy.toml`. It is read at each request: no restart. 512 KiB at most, **32 layers at most**, one layer per line, blank lines ignored.

```
<svg class="curtain__layer[ curtain__layer--MOD]*" viewBox="X Y W H" style="--sk-x:X;--sk-y:Y;--sk-w:W;--sk-h:H[;--sk-period:Ss][;--sk-at:Ss]" aria-hidden="true">PATH*</svg>
PATH := <path class="curtain__ROLE" d="D"/>  |  <path style="fill:url(#curtain-dROLE-L)" d="D"/>
```

- The **world** is 480 × 432 pixels. `X Y W H` are integers; the layer must sit inside the world (a `drift` layer may be up to 960 wide). The four `--sk-` values repeat the viewBox exactly.
- `D` only holds `M m h v z`, digits, spaces, `.` and `-`. Draw in **1 px horizontal runs**: `M<x> <y>.5h<length>` (the `.5` centers the 1 px stroke on its row). Everything is pixel art on whole pixels.
- `fill:url(#curtain-dROLE-L)` is a dither pattern of a role, level `L` 1 to 15 (the shell supplies the pattern: a scene brings no `<defs>`, `<pattern>` or `<symbol>`).
- **Roles** (the only colors): `night` (ground), `haze`, `ink`, `shine`, `moon`, `accent`, `star`, `sea`. No hex, no CSS.

### Motions (class modifiers)

| Modifier | Kind | What it needs |
|---|---|---|
| `rise`, `fade` | entry | one at most; only `fade` combines with a loop, and only with `frame` |
| `frame` | loop: this layer shows 1/4 of `--sk-period`, from `--sk-at` | `--sk-period` and `--sk-at`; add `rest` for the resting frame |
| `twinkle` | loop: blinks | `--sk-period` |
| `drift` | loop: slides sideways | none; a layer 960 wide |
| `shoot`, `bob` | loop: a shooting star, a one-pixel bob | none |

One loop per layer. `--sk-period` 0.2 to 60 s, `--sk-at` 0 to 60 s, written `3.1s`. A group of `frame` layers sharing a period and with `--sk-at` staggered makes a small animation (the water's reflection). Motion only plays when the Director chose "animated" and has not asked for reduced motion; the still scene must read well alone.

## 3. Follow the palette

A scene cannot carry colors, so "take the instance's colors" means **choosing the roles that come closest**:

- ground of the palette → `night`; its surface or lines → `haze`;
- its ink → `ink`; its accent → `accent`; the brightest element (moon, lamp, window) → `moon` or `star`;
- `sea` for any large water or sky field that should stand out from the ground.

The roles take their actual colors from the console's curtain palette (light and dark), so test the scene mentally in both modes: contrast comes from using `night` and `ink` apart.

## 4. Template

`references/scene-model.svg` is a valid, small scene (moon, stars, water reflection, 10 layers). Copy it, then change shapes and roles; keep its line shape. Draw the layers from back to front, one subject per layer.

## 5. Verify, then show

1. If your Debussy lists `debussy instance curtain` in `debussy instance --help`, run it: it says the file, its layers, its weight, or the refusal with the **line and the reason** (`BAD_CURTAIN`). Fix the line it names, run it again. If the command is absent, check the rules above by hand.
2. Open the console, stop the server (or pull the plug on its address) and look at the screen in light and dark. Check the still version too.
3. Commit the file in the instance's repository, with `debussy.toml`.

## Mistakes the core refuses

`<script>`, `<style>`, `<defs>`, `<g>`, `foreignObject`, `href`, `on…=`, `url()` other than the curtain's patterns, `&`, `<!`, non-integer coordinates, a role or motion that does not exist, two loops on one layer, `frame` without `--sk-period` and `--sk-at`, non-ASCII text, a layer outside the world.
