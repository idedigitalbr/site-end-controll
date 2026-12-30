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
