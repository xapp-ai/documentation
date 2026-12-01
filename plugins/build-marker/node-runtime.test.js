const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

// The Node version the site is built and tested on. Nothing runs Node in production: GitHub Pages
// serves the static build. These pin what a Node major bump (22 -> 26) could break for us:
// - .nvmrc picks the Node the deploy builds on; install-guides.yml names its own. They must agree,
//   or the tests pass on a Node the site is not built with.
// - Node 25+ no longer bundles corepack. The deploy gets the pinned Yarn from `corepack enable` run
//   on the runner's preinstalled Node, before setup-node; moved after it, the step fails on Node 26.
// - Node 25+ defines a global localStorage, so `typeof localStorage` no longer tells the browser
//   from the server-side render. Our code reaches storage through `window.` only.
// Plain text, no YAML parser: install-guides.yml runs these tests without installing dependencies.

const root = path.join(__dirname, "..", "..");
const read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");
const code = (text) => text.split("\n").filter((l) => !/^\s*#/.test(l)).join("\n");
const major = (v) => String(v).trim().replace(/^v/, "").split(".")[0];

test(".nvmrc pins an exact Node version", () => {
  assert.match(read(".nvmrc").trim(), /^\d+\.\d+\.\d+$/);
});

test("the deploy builds on the Node in .nvmrc", () => {
  assert.match(code(read(".github", "workflows", "deploy.yml")), /node-version-file:\s*\.nvmrc/);
});

test("install-guides.yml tests on the same Node major as the deploy builds on", () => {
  const versions = [...code(read(".github", "workflows", "install-guides.yml")).matchAll(/node-version:\s*["']?([\w.]+)/g)];
  assert.ok(versions.length > 0, "install-guides.yml names a node-version");
  for (const [, v] of versions) assert.strictEqual(major(v), major(read(".nvmrc")));
});

test("the deploy enables corepack before setup-node, and builds with yarn", () => {
  const c = code(read(".github", "workflows", "deploy.yml"));
  const corepack = c.indexOf("corepack enable");
  assert.ok(corepack > 0, "corepack enable runs");
  assert.ok(corepack < c.indexOf("actions/setup-node@"), "corepack enable comes before setup-node");
  assert.match(c, /run: yarn install --immutable/);
});

test("the site reaches web storage only through window, never a bare global", () => {
  const files = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
      const rel = path.join(dir, e.name);
      if (e.isDirectory()) walk(rel);
      else if (/\.(js|jsx|ts|tsx|mjs|cjs)$/.test(e.name) && !/\.test\.js$/.test(e.name)) files.push(rel);
    }
  };
  ["src", "plugins"].forEach(walk);
  files.push("docusaurus.config.js");
  assert.ok(files.length > 5);
  for (const f of files) {
    assert.doesNotMatch(read(f), /(?<![\w.])(localStorage|sessionStorage)\b/, `${f} uses a bare web storage global`);
  }
});
