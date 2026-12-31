import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// Contract test for the hero slide hover fix: hero.css disables pointer
// events on the slider/photos and the content wrapper covers the hero, so
// edit mode must re-enable the active slide and the overlay must resolve
// non-interactive hero areas to that slide. Without both, hovering a hero
// slide shows no Mover/Trocar/Restaurar controls.
test("edit mode re-enables pointer events only on the active hero slide", async () => {
  const css = await readFile(
    new URL(
      "../../src/components/public/inline-editor/inline-editor.css",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(
    css,
    /html\[data-ec-ie-editing="true"\] #heroBgSlider,\s*html\[data-ec-ie-editing="true"\] \.hero-bg-photo\.active\[data-ec-image-key\] \{\s*pointer-events: auto !important;\s*\}/,
  );
});

test("overlay resolves non-interactive hero areas to the active slide", async () => {
  const tsx = await readFile(
    new URL(
      "../../src/components/public/inline-editor/inline-dom-overlays.tsx",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(tsx, /resolveHeroActiveImage/);
  assert.match(tsx, /img\.hero-bg-photo\.active\[data-ec-image-key\]/);
  // Text, links and buttons (carousel arrows, CTAs) must keep priority.
  assert.match(tsx, /"a, button, \.hero-benefits-bar,/);
});

test("image overlay does not block arrows or elements behind the photo", async () => {
  const css = await readFile(
    new URL(
      "../../src/components/public/inline-editor/inline-editor.css",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(css, /\.ec-ie-image-overlay \{[^}]*pointer-events: none;/);
  assert.match(css, /\.ec-ie-floating-pill \{\s*pointer-events: auto;/);
});

test("radar keeps all 12 solutions and staggers the inner ring", async () => {
  const solucoes = await readFile(
    new URL("../../src/js/solucoes.js", import.meta.url),
    "utf8",
  );
  const main = await readFile(
    new URL("../../src/js/main.js", import.meta.url),
    "utf8",
  );
  // The published route has "de"; without it Certificação was filtered out
  // of the radar (11/12, hole upper-left) and of the solutions menu.
  assert.match(solucoes, /\/11-solucao-certificacao-de-materia-prima\.html/);
  assert.match(main, /\/11-solucao-certificacao-de-materia-prima\.html/);
  assert.doesNotMatch(solucoes, /11-solucao-certificacao-materia-prima/);
  assert.doesNotMatch(main, /11-solucao-certificacao-materia-prima/);
  assert.match(solucoes, /-60 \+ \(stepIndex - RING_SIZE\) \* 60/);
});
