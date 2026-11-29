const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const buildMarker = require("./index");

test("postBuild writes version.json and every page gets the docs-build meta tag", async () => {
  const plugin = buildMarker();
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "build-marker-"));
  await plugin.postBuild({ outDir });
  const written = JSON.parse(fs.readFileSync(path.join(outDir, "version.json"), "utf8"));
  assert.deepStrictEqual(Object.keys(written), ["commit", "committedAt", "builtAt"]);
  const [meta] = plugin.injectHtmlTags().headTags;
  assert.strictEqual(meta.attributes.name, "docs-build");
  assert.ok(meta.attributes.content.startsWith(written.commit));
  fs.rmSync(outDir, { recursive: true });
});
