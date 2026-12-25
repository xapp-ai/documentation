const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

// The workflows check out the repo with actions/checkout. These pin the assumptions that make its
// major versions safe for us, so a workflow change that breaks one fails here rather than in CI:
// - v5+ runs on Node 24 and needs runner >= 2.327.1: we only use GitHub-hosted runners.
// - v6 persists the token in a separate file: nothing here pushes with the persisted credentials.
// - v7 refuses fork PR checkouts under pull_request_target / workflow_run: we use neither.
// - the deploy publishes what it checked out, and the build marker names it by GITHUB_SHA.
// They set Node up with actions/setup-node; the same for its majors (v4 -> v7):
// - v5 caches automatically from package.json's packageManager, and v6 narrows that to npm. Ours is
//   yarn, so the deploy's yarn cache comes only from naming `cache: yarn` explicitly.
// - v6.1 drops always-auth and v7 stops exporting a dummy NODE_AUTH_TOKEN: nothing here
//   authenticates to a registry (no registry-url, no NODE_AUTH_TOKEN, no npmAuthToken in .yarnrc.yml).
// Plain text, no YAML parser: install-guides.yml runs these tests without installing dependencies.

const dir = path.join(__dirname, "..", "..", ".github", "workflows");
const workflows = fs
  .readdirSync(dir)
  .filter((f) => /\.ya?ml$/.test(f))
  .map((f) => ({ name: f, text: fs.readFileSync(path.join(dir, f), "utf8") }));
const code = (text) => text.split("\n").filter((l) => !/^\s*#/.test(l)).join("\n");

test("every workflow is found", () => {
  assert.ok(workflows.some((w) => w.name === "deploy.yml"));
  assert.ok(workflows.length >= 5);
});

test("every job runs on a GitHub-hosted runner", () => {
  for (const w of workflows) {
    for (const [, runner] of code(w.text).matchAll(/runs-on:\s*(\S+)/g)) {
      assert.match(runner, /^(ubuntu|windows|macos)-/, `${w.name}: runs-on ${runner}`);
    }
  }
});

test("no workflow runs on pull_request_target or workflow_run", () => {
  for (const w of workflows) {
    assert.doesNotMatch(code(w.text), /\b(pull_request_target|workflow_run)\b/, w.name);
  }
});

test("no workflow pushes with git or asks for write access to contents", () => {
  for (const w of workflows) {
    const c = code(w.text);
    assert.doesNotMatch(c, /\bgit\s+push\b/, w.name);
    assert.doesNotMatch(c, /contents:\s*write/, w.name);
    assert.doesNotMatch(c, /persist-credentials/, w.name);
  }
});

test("every checkout takes the event's own commit", () => {
  for (const w of workflows) {
    const c = code(w.text);
    for (const m of c.matchAll(/uses:\s*actions\/checkout@\S+(?:\n([ \t]+)with:((?:\n\1[ \t]+.*)*))?/g)) {
      assert.doesNotMatch(m[2] || "", /\b(ref|repository):/, `${w.name} checks out another ref`);
    }
  }
});

test("the deploy builds what it checked out, and only main is published", () => {
  const c = code(workflows.find((w) => w.name === "deploy.yml").text);
  const checkout = c.indexOf("actions/checkout@");
  assert.ok(checkout > 0);
  assert.ok(checkout < c.indexOf("yarn build"), "checkout comes before the build");
  assert.match(c, /if: github\.event_name != 'pull_request' && github\.ref == 'refs\/heads\/main'\n\s+uses: actions\/upload-pages-artifact/);
});

const setupNodeSteps = (text) =>
  [...code(text).matchAll(/uses:\s*actions\/setup-node@\S+(?:\n([ \t]+)with:((?:\n\1[ \t]+.*)*))?/g)].map((m) => m[2] || "");

test("the deploy caches yarn by naming it, not by setup-node's package-manager detection", () => {
  const steps = setupNodeSteps(workflows.find((w) => w.name === "deploy.yml").text);
  assert.strictEqual(steps.length, 1);
  assert.match(steps[0], /\bcache:\s*yarn\b/);
  assert.doesNotMatch(steps[0], /package-manager-cache/);
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, "..", "..", "package.json"), "utf8"));
  assert.match(pkg.packageManager, /^yarn@/, "the cache is yarn because the package manager is");
});

test("no workflow or yarn config authenticates to a package registry", () => {
  for (const w of workflows) {
    const c = code(w.text);
    assert.doesNotMatch(c, /\b(NODE_AUTH_TOKEN|registry-url|always-auth)\b/, w.name);
  }
  const yarnrc = fs.readFileSync(path.join(dir, "..", "..", ".yarnrc.yml"), "utf8");
  assert.doesNotMatch(yarnrc, /npmAuthToken|NODE_AUTH_TOKEN/);
});
