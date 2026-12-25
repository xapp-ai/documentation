const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const redirects = require("./index");
const { redirectHtml, checkRedirects } = redirects;

const routes = ["/", "/help/", "/help/live-chat/overview", "/help/videos/chat"];

test("redirectHtml sends the browser on at once and leaves a link for anything that does not follow it", () => {
  const html = redirectHtml("/help/#widgets-and-channels");
  assert.match(html, /<meta http-equiv="refresh" content="0; url=\/help\/#widgets-and-channels">/);
  assert.match(html, /<link rel="canonical" href="\/help\/">/);
  assert.match(html, /<meta name="robots" content="noindex">/);
  assert.match(html, /<a href="\/help\/#widgets-and-channels">/);
  // the script keeps the #heading in browsers that drop it on a meta refresh
  assert.match(html, /<script>location\.replace\("\/help\/#widgets-and-channels"\);<\/script>/);
});

test("redirectHtml escapes the target", () => {
  assert.ok(!redirectHtml('/a"><script>').includes('"><script>'));
  assert.ok(!redirectHtml("/a</script><b>").includes("</script><b>"));
});

test("checkRedirects accepts a removed page that points at a live one, whatever the trailing slash", () => {
  assert.deepStrictEqual(
    checkRedirects(
      [
        { from: "/help/channels", to: "/help/#widgets-and-channels" },
        { from: "/help/live-chat/opportunity-alerts/", to: "/help/live-chat/overview/" },
      ],
      routes
    ),
    []
  );
});

test("checkRedirects reports a target that is not a page, a source that still is one, and a repeat", () => {
  const problems = checkRedirects(
    [
      { from: "/help/ai", to: "/help/gone" },
      { from: "/help/videos/chat", to: "/help/" },
      { from: "/help/ai/", to: "/help/" },
      { from: "help/x", to: "/help/" },
    ],
    routes
  );
  assert.strictEqual(problems.length, 4);
  assert.match(problems[0], /\/help\/ai -> \/help\/gone: the target is not a page/);
  assert.match(problems[1], /\/help\/videos\/chat .*is still a page/);
  assert.match(problems[2], /\/help\/ai\/ .*listed twice/);
  assert.match(problems[3], /help\/x .*must start with \//);
});

test("postBuild writes one index.html per redirect", async () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "redirects-"));
  fs.mkdirSync(path.join(outDir, "help"), { recursive: true });
  fs.writeFileSync(path.join(outDir, "help", "index.html"), '<h2 id="widgets-and-channels">Widgets</h2>');
  const plugin = redirects({}, {
    redirects: [
      { from: "/help/channels", to: "/help/#widgets-and-channels" },
      // a folder the build did not make, and a trailing slash on the old URL
      { from: "/help/old/section/page/", to: "/help/live-chat/overview" },
    ],
  });
  await plugin.postBuild({ outDir, routesPaths: routes });
  const html = fs.readFileSync(path.join(outDir, "help", "channels", "index.html"), "utf8");
  assert.match(html, /url=\/help\/#widgets-and-channels/);
  assert.match(fs.readFileSync(path.join(outDir, "help", "old", "section", "page", "index.html"), "utf8"), /url=\/help\/live-chat\/overview/);
  fs.rmSync(outDir, { recursive: true });
});

test("postBuild fails the build on a redirect to nowhere, or to a heading the page does not have", async () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "redirects-"));
  fs.mkdirSync(path.join(outDir, "help"), { recursive: true });
  fs.writeFileSync(path.join(outDir, "help", "index.html"), '<h2 id="leads">Leads</h2>');
  await assert.rejects(redirects({}, { redirects: [{ from: "/help/ai", to: "/help/gone" }] }).postBuild({ outDir, routesPaths: routes }), /not a page/);
  await assert.rejects(
    redirects({}, { redirects: [{ from: "/help/ai", to: "/help/#widgets-and-channels" }] }).postBuild({ outDir, routesPaths: routes }),
    /no heading #widgets-and-channels/
  );
  assert.ok(!fs.existsSync(path.join(outDir, "help", "ai")));
  fs.rmSync(outDir, { recursive: true });
});
