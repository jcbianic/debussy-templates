# debussy-templates

Agent templates, avatars, palettes and styles to pull into a [Debussy](https://github.com/jcbianic/debussy) instance. The repository holds only data files: nothing to install, nothing to build.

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
- Agents: `agents/<word>.toml`, with no `[persona]` block: who plays an agent is the instance's choice (ADR 0096).
- Personas: `personas/<word>.toml`, a `name`, a `personality` and a `face` (an avatar of this repository, `avatars/…`). Pulled with `debussy instance personas pull`.
- Cast: `cast.toml`, one line `<agent word> = "<persona word>"` (the grammar of the instance's own `cast.toml`): the link the source offers between a template and its persona. The preview of an agent reads it to show the face; a template never writes the instance's own distribution, whoever plays an agent there is the instance's choice (ADR 0096).
- Avatars: `avatars/<word>.png`, a raster image of 2 MiB at most. Never SVG.
- Palettes: `palettes/<word>.toml`, a `name` and two tables `[light]` and `[dark]` giving each of the console's color tokens (hexadecimal, `rgb()` or `hsl()` only; `docked` opaque). No style, no CSS. A mode may also give, as colors, the composite tokens (`float`, `glow`, `key-edge`, `cast`, `hilite`, `texture`, `aura-a`, `aura-b`, `accent-fill`); `glow` is then the color of the glow, and a transparent color puts it out. The ones it does not give are composed by the console (ADR 0093, D6, amended by card 313). An error reads `BAD_PALETTE`, with the key and the mode.
- Styles: `styles/<word>.toml`, a `name`, a `base` (one of the console's styles) and keys with typed, bounded values: fonts (`font-ui`, `font-display`), radii (`radius`, `panel-radius`, `round` 0 to 99 px for the pills), headings (`title-size`, `title-weight`, `title-case`, `title-tracking` −0.05 to 0.1 em), labels (`label-tracking` 0 to 0.3 em, `font-label` `ui` or `mono`), `stroke` (1 to 3 px), `density`, `elevation` (`flat`, `soft`, `hard`, `print` = a 3 px hard shadow, `lip`), `glass`, `texture` (`none`, `grid`, `dots`, `grain`, `aura`, `aura-grid`) and `texture-size`. No CSS: an unknown key or an out-of-bounds value reads `BAD_STYLE`, with the key (ADR 0093, D10).
- No `template` line in an agent.
- No `README` or `CREDITS` in `avatars/`: it would show up as an avatar. Credits are at the root, in `CREDITS.md`.

## Compatibility

The reference is Debussy's latest published tag, today `v0.3.0-nightly.8`. Styles can only be pulled with the first nightly that contains card 166 (#977). The five keys `title-tracking`, `label-tracking`, `font-label`, `stroke`, `round`, the `dots` texture and the `print` elevation (card 313, T1), and the composite tokens in palettes (card 313, T1b), need the first nightly that contains them: the reference does. An instance on an older nightly reads these files as `BAD_STYLE` (unknown key or word) or `BAD_PALETTE` (unknown token): pin a newer nightly before pulling them. The `note` rule of `skill-on-card` (`[Pn]` marks) needs a nightly that contains card 289 (ADR 0113): `v0.2.0-nightly.17` has it, and so does the reference. The skill `publier-remise` and `boards/remise.toml` need `handoff = true` and `card artifact --show --version`, both accepted by the reference `v0.3.0-nightly.8`. A template cites a `debussy …` command only once it is published in this reference.

## Avatars

- `avatars/musiciens/`: portraits of composers.
- `avatars/romanciers/`: twelve 19th-century European novelists (six women and six men), public-domain portraits taken from Wikimedia Commons, cropped square: George Sand, Charlotte Brontë, George Eliot, Jane Austen, Elizabeth Gaskell, Marie d'Agoult, Balzac, Victor Hugo, Flaubert, Dickens, Tolstoï, Dostoïevski.
- `avatars/glyphes/`: sixteen impersonal 8-bit pixel glyphs (256 × 256, faceless), each evoking a function: architect, developer, reviewer, tester, designer, product, orchestrator, steward, librarian, security, data, operations, writer, analyst, support, delivery. Created for the repository, with no external provenance.
- `avatars/artistes/`: twelve 19th-century visual artists (painters, sculptor, engravers; five women and seven men), self-portraits, period portraits or early photographs in the public domain taken from Wikimedia Commons, cropped square: Berthe Morisot, Rosa Bonheur, Mary Cassatt, Paula Modersohn-Becker, Marie Bashkirtseff, Courbet, Van Gogh, Delacroix, Daumier, Gustave Doré, Rodin, Monet.

## Palettes

- `palettes/lanterne-8-bits.toml`: the lantern night, indigo and gold; cream paper in light mode.
- `palettes/la-mer.toml`: Prussian-blue print, vermilion and sea foam, clearly distinct from the Estampe palette shipped with Debussy.
- `palettes/clavier.toml`, `estampe.toml`, `partition.toml`, `strip.toml`: the palettes the core shipped before being reduced to its single skin, Orbite. Same colors, in light and dark, with the composite tokens (shadow, key edge, highlight, texture, auras) written as colors. The Contraste palette stays in the core (AAA) and is not offered here. Clavier's inset glow on what is active has no color form and is lost.

In each one, "human" is kept far from "failure", and text and states keep a contrast of at least 4.5:1 on the ground and the surface, in light and dark alike. Palettes are pulled from the Bibliothèque of an instance on `nightly.15` or newer (the four above need the nightly that carries card 313, T1b), then chosen in Apparence.

## Styles

All styles sit on the `orbite` base, the only style the core ships.

- `styles/lanterne-8-bits.toml`: Lanterne's pixel style: one-pixel stroke, square panels, monospace capital headings, 4 px hard shadow, 8 px dither pattern. It goes with the palette of the same name, without depending on it.
- `styles/clavier.toml`: objects you hold: lipped keys, rounded corners (Rubik).
- `styles/contraste.toml`: neo-brutalist: hard shadows, large capital headings (Archivo).
- `styles/estampe.toml`: the screen-printed poster: right angles, hard shadow, grainy paper, condensed capital headings (Big Shoulders).
- `styles/partition.toml`: editorial and calm: serif headings (Newsreader), airy, flat.
- `styles/strip.toml`: dense, almost square, flat.

A style carries no CSS, but the grammar now says every trait of the styles the core shipped: `stroke`, `round`, label and title tracking, label font, the `dots` texture (`contraste`, 2 px stroke) and the `print` elevation (`estampe`, 3 px). Each style writes its five newer keys in full rather than inheriting `orbite`'s values.

## Skills and boards

- `skills/manage-card/`: a skill on the mechanics of the `debussy card` CLI (wake-up, gates, journal, delegation); for deposits it points to `manage-artifact`.
- `skills/manage-artifact/`: a skill on producing, depositing and checking an artifact with `debussy card artifact`: where to read the board's instructions, the working folder, the deposit options, the check, and one reference per artifact type in `references/types/` (`framing`, `questions`, `dag`, `prototype`, `plan`, `architecture`, `triage`, `demo`, `pr`, server, `free:<word>`). The board's own instructions win over the references.
- `skills/manage-board/`: a skill on configuring a board (states, team, appearance, card types, steward) with `debussy board`: read, validate (`board check`), then edit; also how to adapt an existing workflow.
- `skills/manage-agent/`: a skill on agents with `debussy agent` (`list`, `show`, `create`, `merge`) and the format of `agents/<word>.toml`.
- `skills/fix-instance/`: a skill for putting an instance back in order (unreadable agents, invalid board, missing skills, change not picked up, a conflict in the draft): read, diagnose, repair with the narrowest gesture, verify; the ledger is out of scope.
- `skills/waiting-screen/`: a skill to draw the waiting screen of an instance's console (the *scene*, `[instance] curtain`): the line grammar, the eight color roles, the motions, how to follow the palette, how to check it; `references/scene-model.svg` is a valid scene to start from. Needs a Debussy version that carries the instance scene (card 317).
- `skills/remonter-a-debussy/`: a skill to carry a need to the Debussy product as a GitHub issue: the ladder (use, version, config, extension, product) with a proof per rung, an allow-list check, a draft the user reads at a gate before anything is published. `references/board-type.md` gives the `upstream` card type to add to the instance's own board; needs `v0.2.0-nightly.15` (`card request`).
- `skills/skill-on-card/`: a bridge for interactive skills on a card: default rules (a question becomes `questions`, a choice a `prototype`, a document a `note`, an evaluation a `report`) and one `maps/<skill>.toml` per skill (`impeccable` here) for its moments, files and forbidden commands. An instance can add or replace a map in `skill-maps/<skill>.toml`.
- `skills/publier-remise/`: a skill to hand validated work over between instances that share only a GitHub repository: the `remise` is published as one issue per receiver (files frozen at a commit, a marker as last line), a reviewer answers in a comment, the author reads it. `references/gabarit.md` holds the base template and the checks, `references/variantes/` the four variants (`livraison`, `specification`, `contrat`, `revue`). A handler gets it by configuration (`debussy agent edit --id <handler> --add-skill publier-remise`).
- `agents/instance-steward.toml`: the instance's steward (offered with the Satie persona, faceless): it carries `fix-instance`, `onboard-instance` and `remonter-a-debussy`, repairs with narrow, verified gestures, and is the handler of the `upstream` type; it has neither the ledger nor irreversible acts.
- `skills/onboard-instance/`: a skill to set an instance up: a read-only analysis of the Product's repository (shallow clone in `$TMPDIR`, 50 merged PRs at most), `references/signals.md` (signal → decision) and `references/proposal.md` (the five blocks: board, team, flow, sizes and human Go, links). The steward proposes, the Director pulls.
- `agents/lander.toml`: the landing agent of the `debussy-product` board: rebases the PR onto its target branch, resolves conflicts, merges in the mode the board says, moves the card to `delivered`, runs no test. No cast line.
- `boards/remise.toml`: an example board with three generic card types (`remettre`, `faire-relire`, `relire`) for `publier-remise`: a `remise` artifact with `handoff = true`, a `link`, a `retour` with `findings = true`, and a `[watch]`. The comment at its top says which link of a chain each type serves and the `board group` commands of the receiving side.
- `boards/`: `tailles.toml` and `debussy-product.toml`, the first two example boards. Both are written in the current form of the format (`steward`, `handler`), and name their agents by word (`card-handler`, `board-steward`, `task-steward`, `lander`, the four roles), so they pull on any instance that has pulled those agents.

The other skills the agents cite show as "missing" when pulling until their source is plugged in. They are public:

```sh
debussy library source add mattpocock/skills
debussy library source add pbakaus/impeccable
```

## Contributions

Closed. The `main` branch is reserved to its owner (`.github/CODEOWNERS`): an agent carries execution authority (`allowed_tools`), so a change from outside would reach every instance that pulls it.

## License and credits

The TOML files and this README are under the MIT license (see `LICENSE`). Images follow their own license; `CREDITS.md` gives the provenance of each (work, author, source, status). The Vivaldi portrait and those in `avatars/romanciers/` and `avatars/artistes/` have a verified provenance, and the glyphs in `avatars/glyphes/` need none (created for the repository); that of the other avatars is flagged as unverified in `CREDITS.md`.
