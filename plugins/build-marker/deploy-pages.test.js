const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

// The deploy job only runs on main, so no PR build exercises actions/deploy-pages. These pin what
// our side of it relies on, whichever major version is used:
// - it finds the site by the default artifact name, uploaded by the build job of the same run.
// - it needs pages: write and id-token: write, and the github-pages environment.
// - v5.0.1 changed how reporting_interval is used (backoff up to 30 s): we pass no inputs at all.
// - upload-pages-artifact v4+ leaves every file or folder starting with a dot out of the artifact.
//   Only .nojekyll is one, and Pages runs no Jekyll on a site deployed from an artifact.
// - its success is not the last word: the live site must then serve this commit.
// Plain text, no YAML parser: install-guides.yml runs these tests without installing dependencies.

const file = path.join(__dirname, "..", "..", ".github", "workflows", "deploy.yml");
const code = fs
  .readFileSync(file, "utf8")
  .split("\n")
  .filter((l) => !/^\s*#/.test(l))
  .join("\n");
const split = code.indexOf("\n  deploy:\n");
const build = code.slice(0, split);
const deploy = code.slice(split);

test("the build job uploads one Pages artifact, under the default name", () => {
  assert.ok(split > 0, "deploy.yml has a deploy job");
  assert.strictEqual(code.match(/actions\/upload-pages-artifact@/g).length, 1);
  const upload = build.slice(build.indexOf("actions/upload-pages-artifact@"));
  assert.match(upload, /^\S+\n\s+with:\n\s+path: build\s*$/);
});

test("nothing the site serves is a hidden file, which the Pages artifact leaves out", () => {
  const hidden = fs
    .readdirSync(path.join(__dirname, "..", "..", "static"), { recursive: true })
    .filter((f) => path.basename(f).startsWith(".") && path.basename(f) !== ".DS_Store");
  // To publish one (.well-known, say), set include-hidden-files: true on upload-pages-artifact (v5+).
  assert.deepStrictEqual(hidden, [".nojekyll"]);
});

test("the deploy job publishes main only, after the build, with the access Pages needs", () => {
  assert.match(deploy, /\n    if: github\.event_name != 'pull_request' && github\.ref == 'refs\/heads\/main'\n/);
  assert.match(deploy, /\n    needs: build\n/);
  assert.match(deploy, /\n    permissions:\n      pages: write\n      id-token: write\n    environment:\n      name: github-pages\n/);
});

test("deploy-pages runs on its defaults and its page_url names the environment", () => {
  assert.match(deploy, /\n      - id: deployment\n        uses: actions\/deploy-pages@\S+\n      - /);
  assert.match(deploy, /url: \$\{\{ steps\.deployment\.outputs\.page_url \}\}/);
});

test("the live site is checked for this commit after the deploy", () => {
  const after = deploy.slice(deploy.indexOf("actions/deploy-pages@"));
  assert.match(after, /https:\/\/documentation\.xapp\.ai\/version\.json/);
  assert.match(after, /"\$live" = "\$GITHUB_SHA"/);
  assert.match(after, /exit 1/);
});
