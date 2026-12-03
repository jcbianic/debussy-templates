# debussy-templates

Agent templates, avatars, palettes and styles to pull into a [Debussy](https://github.com/jcbianic/debussy) instance. The repository holds data files and a few skills' small scripts (`skills/curtain/draw.mjs`, with its test): nothing to install, nothing to build.

## Plug in the repository and pull

From a Debussy instance:

```sh
# 1. plug the repository in as a source
debussy library source add jcbianic/debussy-templates

# 2. pull an agent
debussy instance agents pull --source jcbianic/debussy-templates

# 3. pull the offered avatars
debussy instance avatars pull
```

The console's **Bibliothèque** page does the same, without a command line.

Only the default branch counts: there is no branch per Debussy version.

## Format

- One file per template, with no index or side metadata.
- Agents: `agents/<word>.toml`.
- Avatars: `avatars/<word>.png`, a raster image of 2 MiB at most. Never SVG.
- Palettes: `palettes/<word>.toml`, a `name` and two tables `[light]` and `[dark]` giving each of the console's color tokens (hexadecimal, `rgb()` or `hsl()` only; `docked` opaque). No style, no CSS: composite tokens are the console's (ADR 0093, D6). An error reads `BAD_PALETTE`, with the key and the mode.
- Styles: `styles/<word>.toml`, a `name`, a `base` (one of the console's styles) and keys with typed, bounded values (fonts, radii, headings, density, elevation, glass, texture). No CSS: an unknown key or an out-of-bounds value reads `BAD_STYLE`, with the key (ADR 0093, D10).
- No `template` line in an agent.
- No `README` or `CREDITS` in `avatars/`: it would show up as an avatar. Credits are at the root, in `CREDITS.md`.

## Compatibility

The reference is Debussy's latest published tag, today `v0.2.0-nightly.15`. Styles can only be pulled with the first nightly that contains card 166 (#977): no tag contains it yet, `nightly.12` neither. A template cites a `debussy …` command only once it is published in this reference.

## Avatars

- `avatars/musiciens/`: portraits of composers.
- `avatars/romanciers/`: twelve 19th-century European novelists (six women and six men), public-domain portraits taken from Wikimedia Commons, cropped square: George Sand, Charlotte Brontë, George Eliot, Jane Austen, Elizabeth Gaskell, Marie d'Agoult, Balzac, Victor Hugo, Flaubert, Dickens, Tolstoï, Dostoïevski.
- `avatars/glyphes/`: sixteen impersonal 8-bit pixel glyphs (256 × 256, faceless), each evoking a function: architect, developer, reviewer, tester, designer, product, orchestrator, steward, librarian, security, data, operations, writer, analyst, support, delivery. Created for the repository, with no external provenance.
- `avatars/artistes/`: twelve 19th-century visual artists (painters, sculptor, engravers; five women and seven men), self-portraits, period portraits or early photographs in the public domain taken from Wikimedia Commons, cropped square: Berthe Morisot, Rosa Bonheur, Mary Cassatt, Paula Modersohn-Becker, Marie Bashkirtseff, Courbet, Van Gogh, Delacroix, Daumier, Gustave Doré, Rodin, Monet.

## Palettes

- `palettes/lanterne-8-bits.toml`: the lantern night, indigo and gold; cream paper in light mode.
- `palettes/la-mer.toml`: Prussian-blue print, vermilion and sea foam, clearly distinct from the Estampe palette shipped with Debussy.
- `palettes/clavier.toml`, `contraste.toml`, `estampe.toml`, `partition.toml`, `strip.toml`: the palettes the core shipped before being reduced to its single skin, Orbite. Same colors, in light and dark.

In each one, "human" is kept far from "failure", and text and states keep a contrast of at least 4.5:1 on the ground and the surface, in light and dark alike. Palettes are pulled from the Bibliothèque of an instance on `nightly.15` or newer, then chosen in Apparence.

## Styles

All styles sit on the `orbite` base, the only style the core ships.

- `styles/lanterne-8-bits.toml`: Lanterne's pixel style: one-pixel stroke, square panels, monospace capital headings, 4 px hard shadow, 8 px dither pattern. It goes with the palette of the same name, without depending on it.
- `styles/clavier.toml`: objects you hold: lipped keys, rounded corners (Rubik).
- `styles/contraste.toml`: neo-brutalist: hard shadows, large capital headings (Archivo).
- `styles/estampe.toml`: the screen-printed poster: right angles, hard shadow, grainy paper, condensed capital headings (Big Shoulders).
- `styles/partition.toml`: editorial and calm: serif headings (Newsreader), airy, flat.
- `styles/strip.toml`: dense, almost square, flat.

A style carries no CSS: some traits of the original CSS have no key (the 2 px stroke width of `contraste`, the dot pattern of `contraste`, the 4 px lip of `clavier`'s keys, label weight and spacing). They fall back to the `orbite` base or to the closest approximation.

## Skills and boards

- `skills/manage-card/`: a skill (`SKILL.md` and `references/`) on the mechanics of the `debussy card` CLI.
- `skills/manage-board/`: a skill on configuring a board (states, team, appearance, card types, steward) with `debussy board`: read, validate (`board check`), then edit; also how to adapt an existing workflow.
- `skills/manage-agent/`: a skill on agents with `debussy agent` (`list`, `show`, `create`, `merge`) and the format of `agents/<word>.toml`.
- `skills/fix-instance/`: a skill for putting an instance back in order (unreadable agents, invalid board, missing skills, change not picked up): read, diagnose, repair with the narrowest gesture, verify; the ledger is out of scope.
- `skills/remonter-a-debussy/`: a skill to carry a need to the Debussy product as a GitHub issue: the ladder (use, version, config, extension, product) with a proof per rung, an allow-list check, a draft the user reads at a gate before anything is published. `references/board-type.md` gives the `upstream` card type to add to the instance's own board; needs `v0.2.0-nightly.15` (`card request`).
- `skills/curtain/`: a skill to draw an instance's waiting screen (the curtain): at most three questions, then `curtain.svg`, the `[instance] curtain` line, and `debussy instance curtain` to check it; `draw.mjs` writes the scene.
- `agents/instance-steward.toml`: the instance's steward (Satie persona, faceless): it carries `fix-instance` and `remonter-a-debussy`, repairs with narrow, verified gestures, and is the handler of the `upstream` type; it has neither the ledger nor irreversible acts.
- `boards/`: two example boards, `tailles.toml` and `debussy-product.toml`. The latter keeps the old form of the format: `debussy board check --file` accepts it but reports fields to migrate.

The other skills the agents cite show as "missing" when pulling until their source is plugged in. They are public:

```sh
debussy library source add mattpocock/skills
debussy library source add pbakaus/impeccable
```

## Contributions

Closed. The `main` branch is reserved to its owner (`.github/CODEOWNERS`): an agent carries execution authority (`allowed_tools`), so a change from outside would reach every instance that pulls it.

## License and credits

The TOML files and this README are under the MIT license (see `LICENSE`). Images follow their own license; `CREDITS.md` gives the provenance of each (work, author, source, status). The Vivaldi portrait and those in `avatars/romanciers/` and `avatars/artistes/` have a verified provenance, and the glyphs in `avatars/glyphes/` need none (created for the repository); that of the other avatars is flagged as unverified in `CREDITS.md`.
