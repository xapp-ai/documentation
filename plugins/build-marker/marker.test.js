const test = require("node:test");
const assert = require("node:assert");
const { readMarker } = require("./marker");

// The build marker is how anyone (and the acceptance tester) proves the live site is the
// published build of a given commit: /version.json and a <meta name="docs-build"> on every page.

test("the marker names the commit, its date and when the site was built", () => {
  const git = (args) => ({ "rev-parse HEAD": "abc123\n", "log -1 --format=%cI abc123": "2026-11-28T12:00:00-05:00\n" })[args.join(" ")];
  const m = readMarker({ env: {}, git, now: () => new Date("2026-11-28T17:03:00Z") });
  assert.deepStrictEqual(m, { commit: "abc123", committedAt: "2026-11-28T17:00:00.000Z", builtAt: "2026-11-28T17:03:00.000Z" });
});

test("in GitHub Actions the commit comes from GITHUB_SHA", () => {
  const seen = [];
  const git = (args) => { seen.push(args.join(" ")); return "2026-11-28T17:00:00Z"; };
  const m = readMarker({ env: { GITHUB_SHA: "def456" }, git, now: () => new Date(0) });
  assert.strictEqual(m.commit, "def456");
  assert.deepStrictEqual(seen, ["log -1 --format=%cI def456"]);
});

test("without git the build still succeeds, and says the commit is unknown", () => {
  const git = () => { throw new Error("not a git repository"); };
  const m = readMarker({ env: {}, git, now: () => new Date("2026-11-28T00:00:00Z") });
  assert.deepStrictEqual(m, { commit: "unknown", committedAt: null, builtAt: "2026-11-28T00:00:00.000Z" });
});

test("an unreadable commit date leaves committedAt null rather than failing the build", () => {
  const git = (args) => (args[0] === "rev-parse" ? "abc123\n" : "not a date\n");
  const m = readMarker({ env: {}, git, now: () => new Date("2026-11-28T00:00:00Z") });
  assert.deepStrictEqual(m, { commit: "abc123", committedAt: null, builtAt: "2026-11-28T00:00:00.000Z" });
});
