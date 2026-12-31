import assert from "node:assert/strict";
import test from "node:test";
import { assertPublishedVersionMatches, PublishedVersionConflict } from "../../src/lib/cms/published-version.ts";
test("requires a session to publish against its loaded version", () => {
  assert.doesNotThrow(() => assertPublishedVersionMatches("v1", "v1"));
  for (const expected of [undefined, null, "", "v0"]) {
    assert.throws(() => assertPublishedVersionMatches(expected, "v1"), PublishedVersionConflict);
  }
  assert.throws(() => assertPublishedVersionMatches("v1", null), PublishedVersionConflict);
});
