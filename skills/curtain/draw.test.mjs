// node --test skills/curtain/ : une ligne écrite par draw.mjs passe la grammaire du format (ADR 0114).
import test from "node:test";
import assert from "node:assert/strict";
import { Layer, svgOf, ROLE } from "./draw.mjs";

const LINE = /^<svg class="curtain__layer( curtain__layer--(rise|fade|frame|rest|twinkle|drift|shoot|bob))*" viewBox="\d+ \d+ \d+ \d+" style="--sk-x:\d+;--sk-y:\d+;--sk-w:\d+;--sk-h:\d+(;--sk-period:[\d.]+s)?(;--sk-at:[\d.]+s)?" aria-hidden="true">(<path (class="curtain__(night|haze|ink|shine|moon|accent|star|sea)"|style="fill:url\(#curtain-d(night|haze|ink|shine|moon|accent|star|sea)-([1-9]|1[0-5])\)") d="[Mmhvz0-9 .-]+"\/>)*<\/svg>$/;

test("une scène dessinée est faite de lignes dans la grammaire", () => {
  const l = new Layer();
  l.disc(240, 255, 12, 5);
  l.hline(0, 479, 300, 8);
  for (let x = 100; x < 200; x++) l.dset(x, 120, 2, 0.4);
  const line = svgOf("rise", [l]);
  assert.match(line, LINE);
  assert.ok(!line.includes("\n"));
  assert.ok(!/<defs|<pattern|<text/.test(line));
});

test("un calque vide ne donne aucune ligne", () => {
  assert.equal(svgOf("rise", [new Layer()]), "");
});

test("les rôles sont ceux du format", () => {
  assert.deepEqual(ROLE.slice(1), ["night", "haze", "ink", "shine", "moon", "accent", "star", "sea"]);
});

test("un calque fixe (sans mouvement) ne porte aucun modificateur vide", () => {
  const l = new Layer();
  l.disc(240, 255, 12, 5);
  const line = svgOf("", [l]);
  assert.match(line, LINE);
  assert.ok(line.startsWith('<svg class="curtain__layer" '));
});
