import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { load } from "cheerio";
import { REMOVED_IMAGE_URL } from "@/lib/cms/inline-editor-types";
import { applyContentPatchesWithInlineAnnotations, editableFieldsForRoute, hydrateEditableFields, normalizePageContentPatches, getSolutionCardImageOverride } from "@/lib/cms/page-content";
import { hydrateDraftOverrides, extractDraftDiffs, serializeEditableFields } from "@/components/public/inline-editor/inline-editor-dom";
import { applyBackgroundOverrides, backgroundFields, normalizeBackgroundContent } from "@/lib/cms/background-content";
import { sitePages } from "@/lib/site-inventory";

test("image removal and re-addition survive draft, publication and rehydration on every CMS route", async () => {
  const replacement = "/media/550e8400-e29b-41d4-a716-446655440000.webp";
  for (const {routePath} of sitePages) {
    const html = await readFile(routePath === "/" ? "index.html" : routePath.slice(1), "utf8");
    const base = editableFieldsForRoute(html, routePath);
    const removed = base.map(field => {
      if (field.kind === "image") return {...field, value: REMOVED_IMAGE_URL, altText: ""};
      if (field.kind === "backgroundImage") return {...field, value: REMOVED_IMAGE_URL};
      if (field.kind === "cardList") return {...field, value: field.value.map(item => item.image ? {...item, image: {...item.image, src: REMOVED_IMAGE_URL, alt: ""}} : item)};
      if (field.kind === "homeSolutions") return {...field, value: field.value.map(item => ({...item, image: REMOVED_IMAGE_URL, imageAlt: ""}))};
      return field;
    });
    const drafts = hydrateDraftOverrides(base, extractDraftDiffs(base, removed));
    assert.deepEqual(serializeEditableFields(drafts.fields), serializeEditableFields(removed), routePath);
    const normalized = normalizePageContentPatches(serializeEditableFields(removed), base);
    const restored = hydrateEditableFields(html, normalized, routePath);
    const annotated = applyContentPatchesWithInlineAnnotations(html, normalized, routePath);
    const $ = load(annotated.markup);
    assert.equal($('img[data-ec-image-key][src="' + REMOVED_IMAGE_URL + '"]').length > 0, true, routePath);
    for (const field of restored) {
      if (field.kind === "image" || field.kind === "backgroundImage") assert.equal(field.value, REMOVED_IMAGE_URL);
      if (field.kind === "cardList") assert.ok(field.value.every(item => !item.image || item.image.src === REMOVED_IMAGE_URL));
      if (field.kind === "homeSolutions") assert.ok(field.value.every(item => item.image === REMOVED_IMAGE_URL));
    }
    const target = restored.find(field => field.kind === "image");
    assert.ok(target && target.kind === "image");
    const readded = normalizePageContentPatches([{key: target.key, kind: "image", value: replacement, altText: "Nova foto", objectPosition: "35% 65%"}], base);
    assert.equal(hydrateEditableFields(html, readded, routePath).find(field => field.key === target.key)?.value, replacement);
    assert.throws(() => normalizePageContentPatches([{key: target.key, kind: "image", value: "/assets/cms/untrusted.svg", altText: ""}], base));
    if (routePath.includes("-solucao-")) assert.equal(getSolutionCardImageOverride(normalized), REMOVED_IMAGE_URL);
  }
});

test("visible decorative backgrounds are mapped even when aria-hidden", async () => {
  for (const [path, selector] of [["index.html", ".solucoes-bg-image img"], ["1-solucao-engenharia-de-integridade-estrutural.html", ".ec-bento-sidebar-photo-wrap img"]]) {
    const html = await readFile(path, "utf8");
    const $ = load(applyContentPatchesWithInlineAnnotations(html, [], path === "index.html" ? "/" : "/" + path).markup);
    assert.ok($(selector).attr("data-ec-image-key"));
    assert.equal($(selector).closest('[aria-hidden="true"]').length, 1);
  }
});

test("global background removal preserves gradient and allows restoring original", async () => {
  const css = await readFile("src/css/header.css", "utf8");
  const removed = normalizeBackgroundContent({menu: REMOVED_IMAGE_URL});
  assert.equal(applyBackgroundOverrides(css, removed), css.replaceAll(backgroundFields[0].source, REMOVED_IMAGE_URL));
  assert.equal(applyBackgroundOverrides(css, normalizeBackgroundContent({menu: ""})), css);
});

test("the standalone institutional video poster is editable without replacing its video", async () => {
  const html = await readFile("sobre-nos.html", "utf8");
  const fields = editableFieldsForRoute(html, "/sobre-nos.html");
  const poster = fields.find(field => field.kind === "image" && field.attribute === "poster");
  assert.ok(poster && poster.kind === "image");
  const patch = normalizePageContentPatches([{key: poster.key, kind: "image", value: REMOVED_IMAGE_URL, altText: ""}], fields);
  const original = load(html)("#snInlineVideoPlayer");
  const $ = load(applyContentPatchesWithInlineAnnotations(html, patch, "/sobre-nos.html").markup);
  const rendered = $("#snInlineVideoPlayer");
  assert.equal(rendered.attr("poster"), REMOVED_IMAGE_URL);
  assert.equal(rendered.attr("src"), original.attr("src"));
  assert.equal(rendered.find("source").attr("src"), original.find("source").attr("src"));
  assert.equal(rendered.attr("data-ec-image-key"), poster.key);
});
